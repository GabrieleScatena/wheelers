import React from "react";

interface ToolbarButtonProps {
  icon: React.ElementType;
  label: string;
  isActive?: boolean;
  onClick: () => void;
  dataCy: string;
  isDanger?: boolean; // For clear button styling
  isDisabled?: boolean;
}

const ToolbarButton: React.FC<ToolbarButtonProps> = ({
  icon: Icon,
  label,
  isActive,
  onClick,
  dataCy,
  isDanger,
  isDisabled,
}) => {
  return (
    <button
      data-cy={dataCy}
      onClick={onClick}
      disabled={isDisabled}
      className={`flex justify-center p-2 cursor-pointer border border-gray-300 rounded-lg ${
        isActive
          ? "bg-blue-500 text-white"
          : isDanger
            ? "bg-red-500 text-white"
            : "bg-white text-black"
      } ${isDisabled ? "opacity-50 cursor-not-allowed" : ""}`}
      aria-label={label}
      title={label}
    >
      <Icon size={24} />
    </button>
  );
};

export default ToolbarButton;
