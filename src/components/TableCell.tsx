import React from "react";
import { useTable } from "../hooks/useTable";

import type { Cell } from "../types";

const TableCell: React.FC<{
  cell: Cell;
  rowIndex: number;
  cellIndex: number;
  X: number;
  hoverSum: boolean;
  rowSum: number;
}> = ({ cell, rowIndex, cellIndex, X, hoverSum, rowSum }) => {
  const { incrementCell, setHoveredCell, nearestCells } = useTable();

  const percent = ((cell.amount / rowSum) * 100).toFixed(0);
  const isNearest = nearestCells.has(cell.id);

  return (
    <td
      className={`cell ${isNearest ? "nearest" : ""}`}
      style={{
        background: hoverSum
          ? `rgba(0, 150, 255, ${+percent / 100})`
          : isNearest
          ? "rgba(255, 200, 0, 0.6)" // підсвітка
          : "transparent",
        cursor: "pointer",
      }}
      onClick={() => incrementCell(rowIndex, cellIndex)}
      onMouseEnter={() => setHoveredCell(cell, X)}
      onMouseLeave={() => setHoveredCell(null, X)}
    >
      {hoverSum ? `${percent}%` : cell.amount}
    </td>
  );
};

export default TableCell;
