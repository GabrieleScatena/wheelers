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
  };

  const handleMouseUp = (e: React.MouseEvent) => {
    if (!isDrawing || !startPoint) return;

    const endPoint = getNormalizedCoords(e);

    // Se i punti sono quasi identici, non creo l'annotazione
    if (Math.abs(startPoint.x - endPoint.x) > 0.01) {
      dispatch(
        addAnnotation({
          type: activeTool === "RECTANGLE" ? "RECTANGLE" : "CIRCLE",
          points: [startPoint, endPoint],
        }),
      );
    }

    setIsDrawing(false);
    setStartPoint(null);
  };

  return (
    <div
      ref={containerRef}
      className="relative flex-1 bg-gray-200 overflow-hidden flex items-center justify-center cursor-crosshair"
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
    >
      {/* Immagine di sfondo - Placeholder per ora */}
      <img
        src="https://picsum.photos/800/600"
        alt="Annotate me"
        className="max-w-full max-h-full shadow-lg pointer-events-none select-none"
        onLoad={(e) => {
          const img = e.currentTarget;
          setImageSize({ width: img.clientWidth, height: img.clientHeight });
        }}
      />

      {/* Layer SVG per le annotazioni */}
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
          // Ricordarsi di implementare il cerchio
          return null;
        })}
      </svg>
    </div>
  );
};
