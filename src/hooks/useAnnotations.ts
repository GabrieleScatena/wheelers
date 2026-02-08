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
} from "../store/annotationSlice";

const ANNOTATIONS_STORAGE_KEY = "wheelers-session";

const useAnnotations = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [imageSize, setImageSize] = useState({ width: 0, height: 0 });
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
        localStorage.setItem(ANNOTATIONS_STORAGE_KEY, JSON.stringify(annotations));
      }
    } catch (error) {
      console.error("Failed to save annotations to local storage:", error);
    }
  }, [annotations]);
  
  const getNormalizedCoords = (e: React.MouseEvent | MouseEvent): Point => {
    if (!containerRef.current) return { x: 0, y: 0 };
    const rect = containerRef.current.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    };
  };

  const getAnnotationBoundingBox = (ann: Annotation) => {
    if (ann.type === "RECTANGLE") {
      const x1 = ann.points[0].x;
      const y1 = ann.points[0].y;
      const x2 = ann.points[1].x;
      const y2 = ann.points[1].y;
      const x = Math.min(x1, x2);
      const y = Math.min(y1, y2);
      const width = Math.abs(x1 - x2);
      const height = Math.abs(y1 - y2);
      return { x, y, width, height };
    } else if (ann.type === "CIRCLE") {
      const cx = ann.points[0].x;
      const cy = ann.points[0].y;
      const r = Math.sqrt(
        Math.pow(ann.points[1].x - ann.points[0].x, 2) +
          Math.pow(ann.points[1].y - ann.points[0].y, 2),
      );
      return { x: cx - r, y: cy - r, width: 2 * r, height: 2 * r };
    }
    return { x: 0, y: 0, width: 0, height: 0 }; // Should not happen
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (activeTool === "SELECT") return;

    setIsDrawing(true);
    setStartPoint(getNormalizedCoords(e));
    setCurrentPoint(getNormalizedCoords(e)); // Initialize currentPoint on mouse down
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDrawing || !startPoint) return;
    setCurrentPoint(getNormalizedCoords(e));
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    if (!isDrawing || !startPoint) return;

    const endPoint = getNormalizedCoords(e);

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

    if (newAnnData) {
      setNewAnnotationData(newAnnData);
      setShowLabelInput(true);
    }
  };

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

  const handleCancelLabelInput = () => {
    setAnnotationLabel("");
    setNewAnnotationData(null);
    setShowLabelInput(false);
    setEditingAnnotationId(null);
  };

  const handleDeleteAnnotation = () => {
    if (editingAnnotationId) {
      dispatch(deleteAnnotation(editingAnnotationId));
      setAnnotationLabel("");
      setNewAnnotationData(null);
      setShowLabelInput(false);
      setEditingAnnotationId(null);
    }
  };

  const handleMouseEnterAnnotation = (id: string) => {
    if (activeTool === "SELECT") {
      setHoveredAnnotationId(id);
    }
  };

  const handleMouseLeaveAnnotation = () => {
    if (activeTool === "SELECT") {
      setHoveredAnnotationId(null);
    }
  };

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
      setImageSize,
      setShowLabelInput,
      setAnnotationLabel,
      setEditingAnnotationId,
    },
  };
};

export default useAnnotations;
