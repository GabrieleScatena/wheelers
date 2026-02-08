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
    <div
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-4 rounded-lg shadow-xl z-50 flex flex-col gap-y-3 cursor-default"
      onMouseDown={(e) => e.stopPropagation()}
    >
      <textarea
        className="border p-2 rounded flex-grow"
        placeholder={
          state.editingAnnotationId
            ? "Edit label (Min 1 char)"
            : "Enter label (Min 1 char)"
        }
        value={state.annotationLabel}
        onChange={(e) => setState.setAnnotationLabel(e.target.value)}
        rows={4}
        data-cy="annotation-label-input"
      />

      <div className="flex justify-end gap-x-2">
        <button
          disabled={
            state.annotationLabel.length == 0 ||
            state.annotationLabel.trim().length == 0
          }
          className={`bg-blue-500 text-white px-4 py-2 rounded ${state.annotationLabel.length == 0 || state.annotationLabel.trim().length == 0 ? "opacity-40" : ""}`}
          onClick={actions.handleAddAnnotationWithLabel}
          data-cy="annotation-label-submit"
        >
          {state.editingAnnotationId ? "Save" : "Add"}
        </button>

        <button
          className="bg-red-500 text-white px-4 py-2 rounded"
          onClick={actions.handleCancelLabelInput}
          data-cy="annotation-label-undo"
        >
          Undo
        </button>

        {state.editingAnnotationId && (
          <button
            className="bg-gray-500 text-white px-4 py-2 rounded"
            onClick={actions.handleDeleteAnnotation}
            data-cy="annotation-label-delete"
          >
            Delete
          </button>
        )}
      </div>
    </div>
  );
};

export default Note;
