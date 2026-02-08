import { useSelector, useDispatch } from "react-redux";
import { Toolbar } from "./components/pageComponents/home/Toolbar";
import { AnnotationCanvas } from "./components/pageComponents/home/AnnotationCanvas";
import type { RootState } from "./store";
import { setTool } from "./store/annotationSlice";
import useAnnotations from "./hooks/useAnnotations";
import type { Tool } from "./interfaces/annotation";

function App() {
  const activeTool = useSelector(
    (state: RootState) => state.annotations.activeTool,
  );
  const dispatch = useDispatch();
  const { actions } = useAnnotations();

  const handleToolChange = (tool: Tool) => {
    dispatch(setTool(tool));
  };

  return (
    <div className="flex h-screen w-screen bg-white overflow-hidden">
      {/* Area Principale del Canvas */}
      <main className="flex-1 flex flex-col relative">
        <header className="p-4 border-b bg-white z-10">
          <h1 className="px-2 text-xl font-bold text-gray-800">
            Wheelers Studios
          </h1>
        </header>

        <AnnotationCanvas />
      </main>

      {/* Area Toolbar a destra */}
      <Toolbar
        activeTool={activeTool}
        onSaveSession={actions.saveAnnotations}
        onToolChange={handleToolChange}
        onClearSession={actions.handleClearSession}
      />
    </div>
  );
}

export default App;
