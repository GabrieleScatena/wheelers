import RectangleShape from "../../UI/Group/RectangleShape";
import Note from "../../UI/Note/Note";
import {
  getRectangleProperties,
  getCircleProperties,
} from "../../../utils/geometry";
import useAnnotations from "../../../hooks/useAnnotations";
import Group from "../../UI/Group/Group";
import CircleShape from "../../UI/Group/CircleShape";
import { Tool } from "../../../interfaces/annotation";

export const AnnotationCanvas = () => {
  const { state, actions, setState } = useAnnotations();

  return (
    <div
      className={`flex-1 bg-gray-200 overflow-hidden flex items-center justify-center`}
    >
      <div
        ref={state.containerRef}
        className={`relative ${state.activeTool === Tool.SELECT ? "cursor-pointer" : "cursor-crosshair"}`}
        onMouseDown={actions.handleMouseDown}
        onMouseUp={actions.handleMouseUp}
        onMouseMove={actions.handleMouseMove}
        data-cy="annotation-canvas"
      >
        {/* Placeholder img */}
        <img
          // src="https://picsum.photos/800/600"
          src="/image/Incidente.png"
          alt="placeholder Img"
          className="max-w-full max-h-full shadow-lg pointer-events-none select-none"
        />

        {/* Layer SVG for annotations */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 1 1"
          preserveAspectRatio="none"
        >
          {state.annotations.map((ann) => {
            const isHovered =
              state.activeTool === Tool.SELECT &&
              state.hoveredAnnotationId === ann.id;
            const strokeColor =
              ann.type === Tool.RECTANGLE ? "#2563eb" : "#eb2563";
            const hoverStrokeColor =
              ann.type === Tool.RECTANGLE ? "#1d4ed8" : "#c21e56";

            if (ann.type === Tool.RECTANGLE) {
              const {
                x,
                y,
                width: w,
                height: h,
              } = getRectangleProperties(ann.points[0], ann.points[1]);

              return (
                <Group
                  key={ann.id}
                  ann={ann}
                  mouseEnterAnnotation={() =>
                    actions.handleMouseEnterAnnotation(ann.id)
                  }
                  mouseLeaveAnnotation={actions.handleMouseLeaveAnnotation}
                >
                  <RectangleShape
                    x={x}
                    y={y}
                    width={w}
                    height={h}
                    ann={ann}
                    colorDefault={strokeColor}
                    colorHover={hoverStrokeColor}
                    isHover={isHovered}
                    state={state}
                    actions={actions}
                    setState={setState}
                  />
                </Group>
              );
            } else if (ann.type === Tool.CIRCLE) {
              const { cx, cy, r } = getCircleProperties(
                ann.points[0],
                ann.points[1],
              );

              return (
                <Group
                  key={ann.id}
                  ann={ann}
                  mouseEnterAnnotation={() =>
                    actions.handleMouseEnterAnnotation(ann.id)
                  }
                  mouseLeaveAnnotation={actions.handleMouseLeaveAnnotation}
                >
                  <CircleShape
                    ann={ann}
                    cx={cx}
                    cy={cy}
                    r={r}
                    colorDefault={strokeColor}
                    colorHover={hoverStrokeColor}
                    isHover={isHovered}
                    state={state}
                    actions={actions}
                    setState={setState}
                  />
                </Group>
              );
            }
          })}
          {/* Temporary drawing preview */}
          {state.isDrawing && state.startPoint && state.currentPoint && (
            <>
              {state.activeTool === Tool.RECTANGLE && (
                <RectangleShape
                  isDrawingPreview={true}
                  {...getRectangleProperties(
                    state.startPoint,
                    state.currentPoint,
                  )}
                />
              )}
              {state.activeTool === Tool.CIRCLE && (
                <CircleShape
                  isDrawingPreview={true}
                  {...getCircleProperties(state.startPoint, state.currentPoint)}
                />
              )}
            </>
          )}
        </svg>

        {state.showLabelInput && (
          <Note state={state} setState={setState} actions={actions} />
        )}
      </div>
    </div>
  );
};
