import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import { v4 as uuidv4 } from "uuid";
import { Tool, type Annotation, type Point } from "../interfaces/annotation";

interface AnnotationState {
  annotations: Annotation[];
  activeTool: Tool;
  selectedId: string | null;
}

const initialState: AnnotationState = {
  annotations: [],
  activeTool: Tool.SELECT,
  selectedId: null,
};

export const annotationSlice = createSlice({
  name: "annotations",
  initialState,
  reducers: {
    // Set the active tool
    setTool: (state, action: PayloadAction<Tool>) => {
      state.activeTool = action.payload;
      state.selectedId = null; // Reset selezione al cambio tool
    },
    // Select an annotation
    selectAnnotation: (state, action: PayloadAction<string | null>) => {
      state.selectedId = action.payload;
    },
    // Add a new annotation
    addAnnotation: (
      state,
      action: PayloadAction<{
        type: Tool;
        points: Point[];
        label: string;
      }>,
    ) => {
      state.annotations.push({
        id: uuidv4(),
        type: action.payload.type,
        points: action.payload.points,
        label: action.payload.label,
      });
      state.activeTool = Tool.SELECT; // Fallback on "select" after drawing
    },
    // Update the label of an annotation
    updateAnnotationLabel: (
      state,
      action: PayloadAction<{ id: string; label: string }>,
    ) => {
      const ann = state.annotations.find((a) => a.id === action.payload.id);
      if (ann) ann.label = action.payload.label;
    },
    // Delete an annotation
    deleteAnnotation: (state, action: PayloadAction<string>) => {
      state.annotations = state.annotations.filter(
        (ann) => ann.id !== action.payload,
      );
      if (state.selectedId === action.payload) {
        state.selectedId = null;
      }
    },
    // Load annotations from localStorage
    loadSession: (state, action: PayloadAction<Annotation[]>) => {
      state.annotations = action.payload;
    },
    // Update an annotation
    updateAnnotation: (
      state,
      action: PayloadAction<Partial<Annotation> & { id: string }>,
    ) => {
      const index = state.annotations.findIndex(
        (ann) => ann.id === action.payload.id,
      );
      if (index !== -1) {
        state.annotations[index] = {
          ...state.annotations[index],
          ...action.payload,
        };
      }
    },
  },
});

export const {
  setTool,
  selectAnnotation,
  addAnnotation,
  updateAnnotationLabel,
  deleteAnnotation,
  loadSession,
  updateAnnotation,
} = annotationSlice.actions;
export default annotationSlice.reducer;
