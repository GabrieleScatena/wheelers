import React, { useRef, useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addAnnotation, selectAnnotation } from "../store/annotationSlice";
import type { Point } from "../types/annotation";
import type { RootState } from "../store";

export const AnnotationCanvas = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [imageSize, setImageSize] = useState({ width: 0, height: 0 });
  const [isDrawing, setIsDrawing] = useState(false);
  const [startPoint, setStartPoint] = useState<Point | null>(null);
  const [currentPoint, setCurrentPoint] = useState<Point | null>(null);

  const { activeTool, annotations, selectedId } = useSelector(
    (state: RootState) => state.annotations,
  );
  const dispatch = useDispatch();

  // Calcola le coordinate normalizzate dal click del mouse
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

    if (activeTool === "RECTANGLE") {
      if (Math.abs(startPoint.x - endPoint.x) > 0.01) {
        dispatch(
          addAnnotation({
            type: "RECTANGLE",
            points: [startPoint, endPoint],
          }),
        );
      }
    } else if (activeTool === "CIRCLE") {
      const radius = Math.sqrt(
        Math.pow(endPoint.x - startPoint.x, 2) +
          Math.pow(endPoint.y - startPoint.y, 2),
      );
      // Check for a minimum radius
      if (radius > 0.01) {
        dispatch(
          addAnnotation({
            type: "CIRCLE",
            points: [startPoint, endPoint], // startPoint is center, endPoint defines radius
          }),
        );
      }
    }

    setIsDrawing(false);
    setStartPoint(null);
    setCurrentPoint(null); // Reset currentPoint on mouse up
  };

  return (
    <div
      ref={containerRef}
      className="relative flex-1 bg-gray-200 overflow-hidden flex items-center justify-center cursor-crosshair"
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseMove={handleMouseMove}
    >
      {/* Placeholder img */}
      <img
        src="https://picsum.photos/800/600"
        alt="placeholder Img"
        className="max-w-full max-h-full shadow-lg pointer-events-none select-none"
        onLoad={(e) => {
          const img = e.currentTarget;
          setImageSize({ width: img.clientWidth, height: img.clientHeight });
        }}
      />

      {/* Layer SVG for annotations */}
      <svg
        className="absolute inset-0 w-full h-full pointer-events-none"
        viewBox="0 0 1 1"
        preserveAspectRatio="none"
      >
        {annotations.map((ann) => {
          if (ann.type === "RECTANGLE") {
            const x = Math.min(ann.points[0].x, ann.points[1].x);
            const y = Math.min(ann.points[0].y, ann.points[1].y);
            const w = Math.abs(ann.points[1].x - ann.points[0].x);
            const h = Math.abs(ann.points[1].y - ann.points[0].y);

            return (
              <rect
                key={ann.id}
                x={x}
                y={y}
                width={w}
                height={h}
                fill="rgba(59, 130, 246, 0.3)"
                stroke="#2563eb"
                strokeWidth="0.005"
                className="pointer-events-auto cursor-pointer"
                onClick={() => dispatch(selectAnnotation(ann.id))}
              />
            );
          }
          else if (ann.type === "CIRCLE") {
            const cx = ann.points[0].x;
            const cy = ann.points[0].y;
            const r = Math.sqrt(
              Math.pow(ann.points[1].x - ann.points[0].x, 2) +
                Math.pow(ann.points[1].y - ann.points[0].y, 2),
            );

            return (
              <circle
                key={ann.id}
                cx={cx}
                cy={cy}
                r={r}
                fill="rgba(246, 59, 130, 0.3)"
                stroke="#eb2563"
                strokeWidth="0.005"
                className="pointer-events-auto cursor-pointer"
                onClick={() => dispatch(selectAnnotation(ann.id))}
              />
            );
          }
        })}

        {/* Temporary drawing preview */}
        {isDrawing && startPoint && currentPoint && (
          <>
            {activeTool === "RECTANGLE" && (
              <rect
                x={Math.min(startPoint.x, currentPoint.x)}
                y={Math.min(startPoint.y, currentPoint.y)}
                width={Math.abs(currentPoint.x - startPoint.x)}
                height={Math.abs(currentPoint.y - startPoint.y)}
                fill="rgba(59, 130, 246, 0.1)" 
                stroke="#2563eb"
                strokeDasharray="0.01 0.005" 
                strokeWidth="0.003"
              />
            )}
            {activeTool === "CIRCLE" && (
              <circle
                cx={startPoint.x}
                cy={startPoint.y}
                r={Math.sqrt(
                  Math.pow(currentPoint.x - startPoint.x, 2) +
                    Math.pow(currentPoint.y - startPoint.y, 2),
                )}
                fill="rgba(246, 59, 130, 0.1)"
                strokeDasharray="0.01 0.005"
                strokeWidth="0.003"
              />
            )}
          </>
        )}
      </svg>
    </div>
  );
};
