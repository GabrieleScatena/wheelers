import { Toolbar } from "./components/pageComponents/home/Toolbar";
import { AnnotationCanvas } from "./components/pageComponents/home/AnnotationCanvas";

function App() {
  return (
    <div className="flex h-screen w-screen bg-white overflow-hidden">
      {/* Area Principale del Canvas */}
      <main className="flex-1 flex flex-col relative">
        <header className="p-4 border-b bg-white z-10">
          <h1 className="px-2 text-xl font-bold text-gray-800">
            Wheelers Annotator
          </h1>
        </header>

        <AnnotationCanvas />
      </main>

      {/* Area Toolbar a destra */}
      <Toolbar />
    </div>
  );
}

export default App;
