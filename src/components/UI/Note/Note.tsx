import type {
  AnnotationActions,
  AnnotationSetters,
  AnnotationState,
} from "../../../interfaces/hooks/customAnnotationHook";

interface ComponentModel {
  state: AnnotationState;
  setState: AnnotationSetters;
  actions: AnnotationActions;
}

const Note = ({ state, setState, actions }: ComponentModel) => {
  return (
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-4 rounded-lg shadow-xl z-10 flex flex-col gap-y-3">
      <textarea
        className="border p-2 rounded flex-grow resize-y" // Allow vertical native resize
        placeholder={state.editingAnnotationId ? "Edit label" : "Enter label"}
        value={state.annotationLabel}
        onChange={(e) => setState.setAnnotationLabel(e.target.value)}
        rows={4}
      />

      <div className="flex justify-end gap-x-2">
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded"
          onClick={actions.handleAddAnnotationWithLabel}
        >
          {state.editingAnnotationId ? "Save" : "Add"}
        </button>
        
        <button
          className="bg-red-500 text-white px-4 py-2 rounded"
          onClick={actions.handleCancelLabelInput}
        >
          Undo
        </button>

        {state.editingAnnotationId && (
          <button
            className="bg-gray-500 text-white px-4 py-2 rounded"
            onClick={actions.handleDeleteAnnotation}
          >
            Delete
          </button>
        )}
      </div>
    </div>
  );
};

export default Note;
