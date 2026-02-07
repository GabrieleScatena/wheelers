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
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white p-4 rounded-lg shadow-xl z-10">
      <input
        type="text"
        className="border p-2 rounded mr-2"
        placeholder={state.editingAnnotationId ? "Edit label" : "Enter label"}
        value={state.annotationLabel}
        onChange={(e) => setState.setAnnotationLabel(e.target.value)}
        onKeyPress={(e) => {
          if (e.key === "Enter") {
            actions.handleAddAnnotationWithLabel();
          }
        }}
      />
      <button
        className="bg-blue-500 text-white px-4 py-2 rounded"
        onClick={actions.handleAddAnnotationWithLabel}
      >
        {state.editingAnnotationId ? "Save" : "Add"}
      </button>
      <button
        className="bg-red-500 text-white px-4 py-2 rounded ml-2"
        onClick={actions.handleCancelLabelInput}
      >
        Cancel
      </button>
      {state.editingAnnotationId && (
        <button
          className="bg-gray-500 text-white px-4 py-2 rounded ml-2"
          onClick={actions.handleDeleteAnnotation}
        >
          Delete
        </button>
      )}
    </div>
  );
};

export default Note;
