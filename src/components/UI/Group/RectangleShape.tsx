import { Weight } from "lucide-react";
import type { Annotation } from "../../../interfaces/annotation";
import type {
  AnnotationActions,
  AnnotationSetters,
  AnnotationState,
} from "../../../interfaces/hooks/customAnnotationHook";

interface ComponentModel {
  x: number;
  y: number;
  width: number;
  height: number;
  ann?: Annotation;
  colorHover?: string;
  colorDefault?: string;
  isHover?: boolean;
  state?: AnnotationState;
  actions?: AnnotationActions;
  setState?: AnnotationSetters;
  isDrawingPreview?: boolean;
}

const RectangleShape = ({
  x,
  y,
  width,
  height,
  ann,
  colorHover,
  colorDefault,
  isHover,
  state,
  actions,
  setState,
  isDrawingPreview = false,
}: ComponentModel) => {
  if (isDrawingPreview) {
    return (
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        fill="rgba(59, 130, 246, 0.1)"
        stroke="#2563eb"
        strokeDasharray="0.01 0.005"
        strokeWidth="0.003"
      />
    );
  }

  return (
    <rect
      x={x}
      y={y}
      width={width}
      height={height}
      fill="rgba(59, 130, 246, 0.3)"
      stroke={isHover ? colorDefault : colorHover}
      strokeWidth="0.005"
      className="pointer-events-auto cursor-pointer"
      onClick={() => {
        actions!.dispatch(actions!.selectAnnotation(ann!.id));
        if (state!.activeTool === "SELECT") {
          setState!.setEditingAnnotationId(ann!.id);
          setState!.setAnnotationLabel(ann!.label);
          setState!.setShowLabelInput(true);
        }
      }}
    />
  );
};

export default RectangleShape;
