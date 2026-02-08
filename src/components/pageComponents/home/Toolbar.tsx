import { MousePointer2, Square, Circle, Trash2, Move } from "lucide-react";
import type { Tool } from "../../../interfaces/annotation";
import ToolbarButton from "../../UI/ToolbarButton/ToolbarButton";

interface ToolbarProps {
  activeTool: Tool;
  onToolChange: (tool: Tool) => void;
  onClearSession: () => void;
}

export const Toolbar: React.FC<ToolbarProps> = ({
  activeTool,
  onToolChange,
  onClearSession,
}) => {
  const tools: { id: Tool; icon: any; label: string }[] = [
    { id: "SELECT", icon: MousePointer2, label: "Selection" },
    { id: "RECTANGLE", icon: Square, label: "Rectangle" },
    { id: "CIRCLE", icon: Circle, label: "Circle" },
    { id: "MOVE", icon: Move, label: "Move" },
  ];

  return (
    <aside className="w-20 border-l border-gray-300 p-2 flex flex-col justify-between">
      <div className="flex flex-col gap-4">
        {tools.map((tool) => (
          <ToolbarButton
            key={tool.id}
            icon={tool.icon}
            label={tool.label}
            isActive={activeTool === tool.id}
            onClick={() => onToolChange(tool.id)}
            dataCy={`tool-button-${tool.id.toLowerCase()}`}
          />
        ))}
      </div>
      <div className="flex flex-col ">
        <ToolbarButton
          icon={Trash2}
          label="Clear Session"
          onClick={onClearSession}
          isDanger={true}
          dataCy="clear-session-button"
        />
      </div>
    </aside>
  );
};
