import RectangleShape from "../../UI/Group/RectangleShape";
import Note from "../../UI/Note/Note";
import {
  getRectangleProperties,
  getCircleDiameterPropertiesForOval,
} from "../../../utils/geometry";
import useAnnotations from "../../../hooks/useAnnotations";
import Group from "../../UI/Group/Group";
import CircleShape from "../../UI/Group/CircleShape";

const MAX_LABEL_LENGTH = 5;

export const AnnotationCanvas = () => {
  const { state, actions, setState } = useAnnotations();

  return (
    <div
      className={`flex-1 bg-gray-200 overflow-hidden flex items-center justify-center`}
    >
      <div
        ref={state.containerRef}
        className={`relative ${state.activeTool === "SELECT" ? "cursor-pointer" : "cursor-crosshair"}`}
        onMouseDown={actions.handleMouseDown}
        onMouseUp={actions.handleMouseUp}
        onMouseMove={actions.handleMouseMove}
      >
        {/* Placeholder img */}
        <img
          src="https://picsum.photos/800/600"
          alt="placeholder Img"
          className="max-w-full max-h-full shadow-lg pointer-events-none select-none"
          onLoad={(e) => {
            const img = e.currentTarget;
            setState.setImageSize({
              width: img.clientWidth,
              height: img.clientHeight,
            });
          }}
        />

        {/* Layer SVG for annotations */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 1 1"
          preserveAspectRatio="none"
        >
          {state.annotations.map((ann) => {
                                const isHovered =
                                  state.activeTool === "SELECT" &&
                                  state.hoveredAnnotationId === ann.id;
                                const strokeColor = ann.type === "RECTANGLE" ? "#2563eb" : "#eb2563";
                                const hoverStrokeColor =
                                  ann.type === "RECTANGLE" ? "#1d4ed8" : "#c21e56";
                      
                                if (ann.type === "RECTANGLE") {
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
                                } else if (ann.type === "CIRCLE") {
                                  const { cx, cy, r } = getCircleDiameterPropertiesForOval(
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
              {state.activeTool === "RECTANGLE" && (
                <RectangleShape
                  isDrawingPreview={true}
                  {...getRectangleProperties(
                    state.startPoint,
                    state.currentPoint,
                  )}
                />
              )}
              {state.activeTool === "CIRCLE" && (
                <CircleShape
                  isDrawingPreview={true}
                  {...getCircleDiameterPropertiesForOval(
                    state.startPoint,
                    state.currentPoint,
                  )}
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
