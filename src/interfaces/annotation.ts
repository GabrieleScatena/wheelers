export enum Tool {
  SELECT = "SELECT",
  RECTANGLE = "RECTANGLE",
  CIRCLE = "CIRCLE",
  MOVE = "MOVE",
}

export interface Point {
  x: number; // Range [0, 1]
  y: number; // Range [0, 1]
}

export interface Annotation {
  id: string;
  type: Tool;
  label: string;
  points: Point[]; // Rectangle: [start, end] | Circle: [center, radius]
}
