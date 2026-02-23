import React from "react";

interface Props {
  variables: Record<string, number | boolean>;
}

const labelMap: Record<string, string> = {
  emotion: "情緒值",
  risk: "風險累積",
};

const VariableDebug: React.FC<Props> = ({ variables }) => {
  const entries = Object.entries(variables);
  if (entries.length === 0) return null;

  return (
    <div className="var-debug">
      {entries.map(([key, val]) => (
        <div key={key} style={{ marginBottom: "3px" }}>
          <span style={{ color: "#80CBC4" }}>{labelMap[key] || key}</span>
          <span style={{ color: "rgba(255,255,255,0.3)" }}> : </span>
          <span style={{ color: "#FFD54F", fontWeight: "bold" }}>{String(val)}</span>
        </div>
      ))}
    </div>
  );
};

export default VariableDebug;
