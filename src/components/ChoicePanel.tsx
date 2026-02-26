import React from "react";
import type { Choice } from "../data/types";

interface Props {
  choices: Choice[];
  onSelect: (choice: Choice) => void;
}

const ChoicePanel: React.FC<Props> = ({ choices, onSelect }) => {
  return (
    <div className="choice-panel">
      <div className="choice-label">— 請選擇 —</div>
      {choices.map((choice, index) => (
        <button
          key={index}
          className="choice-button"
          onClick={() => onSelect(choice)}
        >
          {choice.option_text}
        </button>
      ))}
    </div>
  );
};

export default ChoicePanel;
