import useAnnotations from "../../../hooks/useAnnotations";
import Note from "../../UI/Note/Note";

const MAX_LABEL_LENGTH = 5;

export const AnnotationCanvas = () => {
  const { state, actions, setState } = useAnnotations();

  const truncateLabel = (label: string): string => {
    if (label.length > MAX_LABEL_LENGTH) {
      return label.substring(0, MAX_LABEL_LENGTH) + "...";
    }
    return label;
  };

  return (
    <div
      ref={state.containerRef}
      className={`relative flex-1 bg-gray-200 overflow-hidden flex items-center justify-center cursor-crosshair ${state.activeTool === "SELECT" ? "cursor-pointer" : "cursor-crosshair"} `}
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
            const x = Math.min(ann.points[0].x, ann.points[1].x);
            const y = Math.min(ann.points[0].y, ann.points[1].y);
            const w = Math.abs(ann.points[1].x - ann.points[0].x);
            const h = Math.abs(ann.points[1].y - ann.points[0].y);

            return (
              <g
                key={ann.id}
                onMouseEnter={() => actions.handleMouseEnterAnnotation(ann.id)}
                onMouseLeave={actions.handleMouseLeaveAnnotation}
              >
                <rect
                  x={x}
                  y={y}
                  width={w}
                  height={h}
                  fill="rgba(59, 130, 246, 0.3)"
                  stroke={isHovered ? hoverStrokeColor : strokeColor}
                  strokeWidth="0.005"
                  className="pointer-events-auto cursor-pointer"
                  onClick={() => {
                    actions.dispatch(actions.selectAnnotation(ann.id));
                    if (state.activeTool === "SELECT") {
                      setState.setEditingAnnotationId(ann.id);
                      setState.setAnnotationLabel(ann.label); // Pre-fill label for editing
                      setState.setShowLabelInput(true); // Show modal for editing
                    }
                  }}
                />
                {/* <text
                  x={x + w / 2}
                  y={y + h / 2}
                  dominantBaseline="middle"
                  textAnchor="middle"
                  fontSize="0.03"
                  fill="black"
                  className="pointer-events-none select-none"
                >
                  {truncateLabel(ann.label)}
                </text> */}
              </g>
            );
          } else if (ann.type === "CIRCLE") {
            const cx = ann.points[0].x;
            const cy = ann.points[0].y;
            const r = Math.sqrt(
              Math.pow(ann.points[1].x - ann.points[0].x, 2) +
                Math.pow(ann.points[1].y - ann.points[0].y, 2),
            );

            return (
              <g
                key={ann.id}
                onMouseEnter={() => actions.handleMouseEnterAnnotation(ann.id)}
                onMouseLeave={actions.handleMouseLeaveAnnotation}
              >
                <circle
                  cx={cx}
                  cy={cy}
                  r={r}
                  fill="rgba(246, 59, 130, 0.3)"
                  stroke={isHovered ? hoverStrokeColor : strokeColor}
                  strokeWidth="0.005"
                  className="pointer-events-auto cursor-pointer"
                  onClick={() => {
                    actions.dispatch(actions.selectAnnotation(ann.id));
                    if (state.activeTool === "SELECT") {
                      setState.setEditingAnnotationId(ann.id);
                      setState.setAnnotationLabel(ann.label);
                      setState.setShowLabelInput(true);
                    }
                  }}
                />
                {/* <text
                  x={cx}
                  y={cy}
                  dominantBaseline="middle"
                  textAnchor="middle"
                  fontSize="0.03"
                  fill="black"
                  className="pointer-events-none select-none"
                >
                  {truncateLabel(ann.label)}
                </text> */}
              </g>
            );
          }
        })}

        {/* Temporary drawing preview */}
        {state.isDrawing && state.startPoint && state.currentPoint && (
          <>
            {state.activeTool === "RECTANGLE" && (
              <rect
                x={Math.min(state.startPoint.x, state.currentPoint.x)}
                y={Math.min(state.startPoint.y, state.currentPoint.y)}
                width={Math.abs(state.currentPoint.x - state.startPoint.x)}
                height={Math.abs(state.currentPoint.y - state.startPoint.y)}
                fill="rgba(59, 130, 246, 0.1)"
                stroke="#2563eb"
                strokeDasharray="0.01 0.005"
                strokeWidth="0.003"
              />
            )}
            {state.activeTool === "CIRCLE" && (
              <circle
                cx={state.startPoint.x}
                cy={state.startPoint.y}
                r={Math.sqrt(
                  Math.pow(state.currentPoint.x - state.startPoint.x, 2) +
                    Math.pow(state.currentPoint.y - state.startPoint.y, 2),
                )}
                fill="rgba(246, 59, 130, 0.1)"
                strokeDasharray="0.01 0.005"
                strokeWidth="0.003"
              />
            )}
          </>
        )}
      </svg>

      {state.showLabelInput && (
        <Note state={state} setState={setState} actions={actions} />
      )}
    </div>
  );
};
