import { useRef, useState } from "react";
import type { Point } from "../types/annotation";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../store";
import { addAnnotation, selectAnnotation } from "../store/annotationSlice";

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

  const { activeTool, annotations, selectedId } = useSelector(
    (state: RootState) => state.annotations,
  );
  const dispatch = useDispatch();

  const getNormalizedCoords = (e: React.MouseEvent | MouseEvent): Point => {
    if (!containerRef.current) return { x: 0, y: 0 };
    const rect = containerRef.current.getBoundingClientRect();
    return {
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
    };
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
    if (newAnnotationData && annotationLabel.trim() !== "") {
      dispatch(
        addAnnotation({ ...newAnnotationData, label: annotationLabel.trim() }),
      );
      setAnnotationLabel("");
      setNewAnnotationData(null);
      setShowLabelInput(false);
    }
  };

  const handleCancelLabelInput = () => {
    setAnnotationLabel("");
    setNewAnnotationData(null);
    setShowLabelInput(false);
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
    },
    actions: {
      getNormalizedCoords,
      handleMouseDown,
      handleMouseUp,
      handleMouseMove,
      handleAddAnnotationWithLabel,
      handleCancelLabelInput,
      dispatch,
      selectAnnotation
    },
    setState: {
      setImageSize,
      setAnnotationLabel,
    },
  };
};

export default useAnnotations;
