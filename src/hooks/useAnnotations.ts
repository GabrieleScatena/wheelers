import { useRef, useState, useEffect } from "react";
import type { Annotation, Point } from "../interfaces/annotation";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../store";
import {
  addAnnotation,
  selectAnnotation,
  deleteAnnotation,
  updateAnnotationLabel,
  loadSession,
  updateAnnotation,
} from "../store/annotationSlice";
import { getRectangleProperties, getCircleProperties } from "../utils/geometry";

const ANNOTATIONS_STORAGE_KEY = "wheelers-session";

const useAnnotations = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [startPoint, setStartPoint] = useState<Point | null>(null);
  const [currentPoint, setCurrentPoint] = useState<Point | null>(null);
  const [showLabelInput, setShowLabelInput] = useState(false);
  const [newAnnotationData, setNewAnnotationData] = useState<{
    type: "RECTANGLE" | "CIRCLE";
    points: Point[];
  } | null>(null);

  const [annotationLabel, setAnnotationLabel] = useState("");
  const [hoveredAnnotationId, setHoveredAnnotationId] = useState<string | null>(
    null,
  );
  const [editingAnnotationId, setEditingAnnotationId] = useState<string | null>(
    null,
  );

  // State for dragging annotations
  const [isDraggingAnnotation, setIsDraggingAnnotation] = useState(false);
  const [draggedAnnotationId, setDraggedAnnotationId] = useState<string | null>(
    null,
  );
  const [dragStartPoint, setDragStartPoint] = useState<Point | null>(null);
  const [initialAnnotationPoints, setInitialAnnotationPoints] = useState<
    Point[] | null
  >(null);

  const { activeTool, annotations, selectedId } = useSelector(
    (state: RootState) => state.annotations,
  );
  const dispatch = useDispatch();

  // Load annotations from localStorage on initial render
  useEffect(() => {
    try {
      const savedAnnotations = localStorage.getItem(ANNOTATIONS_STORAGE_KEY);
      if (savedAnnotations) {
        const parsedAnnotations = JSON.parse(savedAnnotations);
        dispatch(loadSession(parsedAnnotations));
      }
    } catch (error) {
      console.error("Failed to load annotations from local storage:", error);
    }
  }, [dispatch]);

  // Save annotations to localStorage whenever they change, don't save the initial empty state on first render
  useEffect(() => {
    try {
      if (annotations.length > 0) {
        localStorage.setItem(
          ANNOTATIONS_STORAGE_KEY,
          JSON.stringify(annotations),
        );
      }
    } catch (error) {
      console.error("Failed to save annotations to local storage:", error);
    }
  }, [annotations]);

  // Helper function to get normalized coordinates
  const getNormalizedCoords = (e: React.MouseEvent | MouseEvent): Point => {
    if (!containerRef.current) return { x: 0, y: 0 };
    const rect = containerRef.current.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    };
  };

  // Helper function to get the bounding box of an annotation
  const getAnnotationBoundingBox = (ann: Annotation) => {
    if (ann.type === "RECTANGLE") {
      return getRectangleProperties(ann.points[0], ann.points[1]);
    } else if (ann.type === "CIRCLE") {
      const { cx, cy, r } = getCircleProperties(ann.points[0], ann.points[1]);
      return { x: cx - r, y: cy - r, width: 2 * r, height: 2 * r };
    }
    return { x: 0, y: 0, width: 0, height: 0 }; // Should not happen
  };

  // Handle mouse down event
  const handleMouseDown = (e: React.MouseEvent) => {
    const normalizedCoords = getNormalizedCoords(e);

    // SELECT mode
    if (activeTool === "SELECT") {
      // If we are in SELECT mode, just select the annotation that was clicked
      let clickedAnnotationId: string | null = null;
      for (const ann of annotations) {
        const bbox = getAnnotationBoundingBox(ann);
        // Check if normalizedCoords is within the bounding box
        if (
          normalizedCoords.x >= bbox.x &&
          normalizedCoords.x <= bbox.x + bbox.width &&
          normalizedCoords.y >= bbox.y &&
          normalizedCoords.y <= bbox.y + bbox.height
        ) {
          clickedAnnotationId = ann.id;
          break;
        }
      }
      dispatch(selectAnnotation(clickedAnnotationId));
      if (clickedAnnotationId) {
        setEditingAnnotationId(clickedAnnotationId);
        setAnnotationLabel(
          annotations.find((a) => a.id === clickedAnnotationId)?.label || "",
        );
        setShowLabelInput(true);
      } else {
        // If empty space is clicked, deselect the annotation but don't close the label input modal.
        // The modal should be closed by its own actions (save/cancel).
        // Only if no input is currently shown, clear the editing states.
        if (!showLabelInput) {
          setEditingAnnotationId(null);
          setAnnotationLabel("");
        }
      }
      return;
    }

    // MOVE mode
    if (activeTool === "MOVE") {
      let clickedAnnotation: Annotation | null = null;
      for (const ann of annotations) {
        const bbox = getAnnotationBoundingBox(ann);
        if (
          normalizedCoords.x >= bbox.x &&
          normalizedCoords.x <= bbox.x + bbox.width &&
          normalizedCoords.y >= bbox.y &&
          normalizedCoords.y <= bbox.y + bbox.height
        ) {
          clickedAnnotation = ann;
          break;
        }
      }

      // If an annotation was clicked, start dragging it
                  if (clickedAnnotation) {
                    setIsDraggingAnnotation(true);
                    setDraggedAnnotationId(clickedAnnotation.id);
                    setDragStartPoint(normalizedCoords);
                    setInitialAnnotationPoints(clickedAnnotation.points);
                    dispatch(selectAnnotation(clickedAnnotation.id)); // Select the dragged annotation
                    return; // Prevent drawing if dragging an annotation
                  }    }

    // If not SELECT or MOVE on an existing annotation, start drawing
    setIsDrawing(true);
    setStartPoint(normalizedCoords);
    setCurrentPoint(normalizedCoords); // Initialize currentPoint on mouse down
  };

  // Handle mouse move event
  const handleMouseMove = (e: React.MouseEvent) => {
    const normalizedCoords = getNormalizedCoords(e);
    if (
      isDraggingAnnotation &&
      draggedAnnotationId &&
      dragStartPoint &&
      initialAnnotationPoints
    ) {
      let dx = normalizedCoords.x - dragStartPoint.x;
      let dy = normalizedCoords.y - dragStartPoint.y;

      // Calculate the bounding box of the annotation's initial points
      const minInitialX = Math.min(...initialAnnotationPoints.map((p) => p.x));
      const maxInitialX = Math.max(...initialAnnotationPoints.map((p) => p.x));
      const minInitialY = Math.min(...initialAnnotationPoints.map((p) => p.y));
      const maxInitialY = Math.max(...initialAnnotationPoints.map((p) => p.y));

      // Deny to get out of the svg box
      if (minInitialX + dx < 0) {
        // If left edge goes past 0
        dx = -minInitialX;
      } else if (maxInitialX + dx > 1) {
        // If right edge goes past 1
        dx = 1 - maxInitialX;
      }

      if (minInitialY + dy < 0) {
        // If top edge goes past 0
        dy = -minInitialY;
      } else if (maxInitialY + dy > 1) {
        // If bottom edge goes past 1
        dy = 1 - maxInitialY;
      }

      const clampedNewPoints = initialAnnotationPoints.map((p) => ({
        x: p.x + dx,
        y: p.y + dy,
      }));
      dispatch(
        updateAnnotation({ id: draggedAnnotationId, points: clampedNewPoints }),
      );
      return;
    }

    // If not dragging, update the current point
    if (!isDrawing || !startPoint) return;
    setCurrentPoint(normalizedCoords);
  };

  // \
  const handleMouseUp = (e: React.MouseEvent) => {
    const endPoint = getNormalizedCoords(e);

    if (isDraggingAnnotation) {
      // Dragging finished, reset states
      setIsDraggingAnnotation(false);
      setDraggedAnnotationId(null);
      setDragStartPoint(null);
      setInitialAnnotationPoints(null);
      return;
    }

    if (!isDrawing || !startPoint) return;

    setIsDrawing(false);
    setStartPoint(null);
    setCurrentPoint(null); // Reset currentPoint on mouse up

    let newAnnData: { type: "RECTANGLE" | "CIRCLE"; points: Point[] } | null =
      null;

    if (activeTool === "RECTANGLE") {
      if (
        Math.abs(startPoint.x - endPoint.x) > 0.01 ||
        Math.abs(startPoint.y - endPoint.y) > 0.01
      ) {
        newAnnData = {
          type: "RECTANGLE",
          points: [startPoint, endPoint],
        };
      }
    } else if (activeTool === "CIRCLE") {
      const radius = Math.sqrt(
        Math.pow(endPoint.x - startPoint.x, 2) +
          Math.pow(endPoint.y - startPoint.y, 2),
      );
      if (radius > 0.01) {
        newAnnData = {
          type: "CIRCLE",
          points: [startPoint, endPoint],
        };
      }
    }

    // If a new annotation was created, show the label input
    if (newAnnData) {
      setNewAnnotationData(newAnnData);
      setShowLabelInput(true);
    }
  };

  // Handle adding annotation with label
  const handleAddAnnotationWithLabel = () => {
    if (annotationLabel.trim() === "") return;

    if (editingAnnotationId) {
      // Editing existing annotation
      dispatch(
        updateAnnotationLabel({
          id: editingAnnotationId,
          label: annotationLabel.trim(),
        }),
      );
    } else if (newAnnotationData) {
      // Adding new annotation
      dispatch(
        addAnnotation({ ...newAnnotationData, label: annotationLabel.trim() }),
      );
    }
    setAnnotationLabel("");
    setNewAnnotationData(null);
    setShowLabelInput(false);
    setEditingAnnotationId(null);
  };

  // Handle cancel label input
  const handleCancelLabelInput = () => {
    setAnnotationLabel("");
    setNewAnnotationData(null);
    setShowLabelInput(false);
    setEditingAnnotationId(null);
  };

  // Handle delete annotation
  const handleDeleteAnnotation = () => {
    if (editingAnnotationId) {
      dispatch(deleteAnnotation(editingAnnotationId));
      setAnnotationLabel("");
      setNewAnnotationData(null);
      setShowLabelInput(false);
      setEditingAnnotationId(null);
    }
  };

  // Handle mouse enter annotation
  const handleMouseEnterAnnotation = (id: string) => {
    if (activeTool === "SELECT") {
      setHoveredAnnotationId(id);
    }
  };

  // Handle mouse leave annotation
  const handleMouseLeaveAnnotation = () => {
    if (activeTool === "SELECT") {
      setHoveredAnnotationId(null);
    }
  };

  // Handle clear session
  const handleClearSession = () => {
    localStorage.removeItem(ANNOTATIONS_STORAGE_KEY);
    dispatch(loadSession([]));
  };

  return {
    state: {
      containerRef,
      annotations,
      isDrawing,
      currentPoint,
      startPoint,
      activeTool,
      showLabelInput,
      annotationLabel,
      hoveredAnnotationId,
      editingAnnotationId,
    },
    actions: {
      getNormalizedCoords,
      handleMouseDown,
      handleMouseUp,
      handleMouseMove,
      handleAddAnnotationWithLabel,
      handleCancelLabelInput,
      handleDeleteAnnotation,
      handleMouseEnterAnnotation,
      handleMouseLeaveAnnotation,
      getAnnotationBoundingBox,
      handleClearSession,
      dispatch,
      selectAnnotation,
    },
    setState: {
      setShowLabelInput,
      setAnnotationLabel,
      setEditingAnnotationId,
    },
  };
};

export default useAnnotations;
