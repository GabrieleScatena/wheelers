import type { Point } from "../interfaces/annotation";

/**
 * Calculates the properties (x, y, width, height) of a rectangle
 * given two corner points.
 * @param p1 The first corner point.
 * @param p2 The second corner point.
 * @returns An object containing the x, y, width, and height of the rectangle.
 */
export const getRectangleProperties = (p1: Point, p2: Point) => {
  const x = Math.min(p1.x, p2.x);
  const y = Math.min(p1.y, p2.y);
  const width = Math.abs(p2.x - p1.x);
  const height = Math.abs(p2.y - p1.y);
  return { x, y, width, height };
};

/**
 * Calculates the properties (cx, cy, r) of a circle, assuming p1 and p2 define the diameter.
 * This function is designed to return a single 'r' value which will result in an oval
 * when rendered with a <circle> element in an SVG with preserveAspectRatio="none".
 * @param p1 The first point defining the diameter.
 * @param p2 The second point defining the diameter.
 * @returns An object containing the center (cx, cy) and radius (r) of the circle.
 */
export const getCircleDiameterPropertiesForOval = (p1: Point, p2: Point) => {
  const cx = (p1.x + p2.x) / 2;
  const cy = (p1.y + p2.y) / 2;

  // Calculate the radius as half the Euclidean distance between the two points.
  // This will result in an oval when rendered with a <circle> element.
  const r = Math.sqrt(Math.pow(p2.x - p1.x, 2) + Math.pow(p2.y - p1.y, 2)) / 2;

  return { cx, cy, r };
};
