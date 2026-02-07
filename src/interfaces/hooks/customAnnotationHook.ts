import type { RefObject } from "react";
import type { Annotation, Point, Tool } from "../annotation";

export interface AnnotationState {
  containerRef: RefObject<HTMLDivElement | null>;
  annotations: Annotation[];
  isDrawing: boolean;
  currentPoint: Point | null;
  startPoint: Point | null;
  activeTool: Tool | null;
  showLabelInput: boolean;
  annotationLabel: string;
  hoveredAnnotationId: string | null;
  editingAnnotationId: string | null;
}

export interface AnnotationActions {
  getNormalizedCoords: (e: React.MouseEvent | MouseEvent) => Point;
  handleMouseDown: (e: React.MouseEvent) => void;
  handleMouseUp: (e: React.MouseEvent) => void;
  handleMouseMove: (e: React.MouseEvent) => void;
  handleAddAnnotationWithLabel: () => void;
  handleCancelLabelInput: () => void;
  handleDeleteAnnotation: () => void;
  handleMouseEnterAnnotation: (id: string) => void;
  handleMouseLeaveAnnotation: () => void;
  getAnnotationBoundingBox: (annotation: Annotation) => {
    x: number;
    y: number;
    width: number;
    height: number;
  };
  dispatch: (action: any) => void;
  selectAnnotation: (id: string) => void;
}

export interface AnnotationSetters {
  setImageSize: (size: { width: number; height: number }) => void;
  setShowLabelInput: (show: boolean) => void;
  setAnnotationLabel: (label: string) => void;
  setEditingAnnotationId: (id: string | null) => void;
}
