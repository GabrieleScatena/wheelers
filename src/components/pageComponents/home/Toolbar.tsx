import { MousePointer2, Square, Circle } from "lucide-react";
import { useSelector, useDispatch } from "react-redux";
import { setTool } from "../../../store/annotationSlice";
import type { RootState } from "../../../store";
import type { Tool } from "../../../interfaces/annotation";

export const Toolbar = () => {
  const activeTool = useSelector(
    (state: RootState) => state.annotations.activeTool,
  );

  const dispatch = useDispatch();

  const tools: { id: Tool; icon: any; label: string }[] = [
    { id: "SELECT", icon: MousePointer2, label: "Selection" },
    { id: "RECTANGLE", icon: Square, label: "Rectangle" },
    { id: "CIRCLE", icon: Circle, label: "Circle" },
  ];

  return (
    <aside className="w-20 border-l border-gray-300 p-2 flex flex-col gap-4">
      {tools.map((tool) => (
        <button
          key={tool.id}
          onClick={() => dispatch(setTool(tool.id))}
          className={`flex justify-center p-2 cursor-pointer border border-gray-300 rounded-lg ${
            activeTool === tool.id
              ? "bg-blue-500 text-white"
              : "bg-white text-black"
          }`}
        >
          <tool.icon size={24} />
        </button>
      ))}
    </aside>
  );
};
