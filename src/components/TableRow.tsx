import React, { useState } from "react";


import TableCell from "./TableCell";
import { useTable } from "../hooks/useTable";
import type { Row } from "../types";

const TableRow: React.FC<{ row: Row; rowIndex: number; X: number }> = ({ row, rowIndex, X }) => {
  const { removeRow } = useTable();
  const rowSum = row.reduce((sum, cell) => sum + cell.amount, 0);

  const [hover, setHover] = useState(false);

  return (
    <tr className="table-row">
      {row.map((cell, j) => (
        <TableCell
          key={cell.id}
          cell={cell}
          rowIndex={rowIndex}
          cellIndex={j}
          X={X}
          hoverSum={hover}
          rowSum={rowSum}
        />
      ))}

      <td
        className="sum-cell"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        {rowSum}
        <button className="remove-button" onClick={() => removeRow(rowIndex)}>❌</button>
      </td>
    </tr>
  );
};

export default TableRow;
