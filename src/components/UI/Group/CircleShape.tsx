import type { Annotation } from "../../../interfaces/annotation";
import type {
  AnnotationActions,
  AnnotationSetters,
  AnnotationState,
} from "../../../interfaces/hooks/customAnnotationHook";

interface ComponentModel {
  cx: number;
  cy: number;
  r: number;
  ann?: Annotation;
  colorHover?: string;
  colorDefault?: string;
  isHover?: boolean;
  state?: AnnotationState;
  actions?: AnnotationActions;
  setState?: AnnotationSetters;
  isDrawingPreview?: boolean;
}

const CircleShape = ({
  cx,
  cy,
  r,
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
      <circle
        cx={cx}
        cy={cy}
        r={r}
        fill="rgba(246, 59, 130, 0.1)"
        stroke="#eb2563"
        strokeDasharray="0.01 0.005"
        strokeWidth="0.003"
      />
    );
  }
  
  return (
    <circle
      cx={cx}
      cy={cy}
      r={r}
      fill="rgba(246, 59, 130, 0.3)"
      stroke={isHover ? colorHover : colorDefault}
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

export default CircleShape;
