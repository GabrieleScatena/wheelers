export type Tool = 'SELECT' | 'RECTANGLE' | 'CIRCLE' | 'MOVE';

export interface Point {
  x: number; // Range [0, 1]
  y: number; // Range [0, 1]
}

export interface Annotation {
  id: string;
  type: 'RECTANGLE' | 'CIRCLE';
  label: string;
  points: Point[]; // Rettangolo: [start, end] | Cerchio: [centro, raggio]
}