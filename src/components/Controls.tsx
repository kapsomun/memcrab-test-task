import React from "react";
import { useTable } from "../hooks/useTable";


const Controls: React.FC = () => {
  const { createTable, addRow, matrix } = useTable();

  return (
    <div className="controls">
      <button onClick={createTable}><span style={{ color: "green" }}>➕</span>Create Table</button>
      {matrix.length > 0 && <button onClick={addRow}><span style={{ color: "green" }}>➕</span>Add Row</button>}
    </div>
  );
};

export default Controls;
