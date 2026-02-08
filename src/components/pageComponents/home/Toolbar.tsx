import {
  MousePointer2,
  Square,
  Circle,
  Trash2,
  Move,
  Save,
  type LucideProps,
} from "lucide-react";
import { Tool } from "../../../interfaces/annotation";
import ToolbarButton from "../../UI/ToolbarButton/ToolbarButton";
import type { ForwardRefExoticComponent, RefAttributes } from "react";
import { useState } from "react";

interface ToolbarProps {
  activeTool: Tool;
  onToolChange: (tool: Tool) => void;
  onSaveSession: () => void;
  onClearSession: () => void;
}

export const Toolbar: React.FC<ToolbarProps> = ({
  activeTool,
  onSaveSession,
  onToolChange,
  onClearSession,
}) => {
  const [isSaving, setIsSaving] = useState(false);
  const [isClearing, setIsClearing] = useState(false);

  const handleSaveSession = () => {
    setIsSaving(true);
    onSaveSession();
    setTimeout(() => {
      setIsSaving(false);
    }, 2000); 
  };

  const handleClearSession = () => {
    setIsClearing(true);
    onClearSession();
    setTimeout(() => {
      setIsClearing(false);
    }, 2000); 
  };

  const tools: {
    id: Tool;
    icon: ForwardRefExoticComponent<
      Omit<LucideProps, "ref"> & RefAttributes<SVGSVGElement>
    >;
    label: string;
  }[] = [
    { id: Tool.SELECT, icon: MousePointer2, label: Tool.SELECT },
    { id: Tool.RECTANGLE, icon: Square, label: Tool.RECTANGLE },
    { id: Tool.CIRCLE, icon: Circle, label: Tool.CIRCLE },
    { id: Tool.MOVE, icon: Move, label: Tool.MOVE },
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
      <div className="flex flex-col gap-y-3 ">
        <ToolbarButton
          icon={Save}
          label={isSaving ? "Saving..." : "Save Session"}
          onClick={handleSaveSession}
          isDisabled={isSaving}
          dataCy="save-session-button"
        />
        <ToolbarButton
          icon={Trash2}
          label={isClearing ? "Clearing..." : "Clear Session"}
          onClick={handleClearSession}
          isDisabled={isClearing}
          isDanger={true}
          dataCy="clear-session-button"
        />
      </div>
    </aside>
  );
};
