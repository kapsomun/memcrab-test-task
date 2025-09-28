import React from "react";

import { useTable } from "../hooks/useTable";

import type { Cell } from "../types";

const TableCell: React.FC<{
  cell: Cell;
  rowIndex: number;
  cellIndex: number;
  hoverSum: boolean;
  rowSum: number;
}> = ({ cell, rowIndex, cellIndex, hoverSum, rowSum }) => {
  const { incrementCell, setHoveredCell, nearestCells, X } = useTable();

  const percent = ((cell.amount / rowSum) * 100).toFixed(0);

  const handleClick = () => {
    incrementCell(rowIndex, cellIndex);

    setHoveredCell({ ...cell, amount: cell.amount + 1 }, X);
  };

  const isNearest = nearestCells.has(cell.id);

  return (
    <td
      className="cell"
      style={{
        background: hoverSum
          ? `rgba(0, 150, 255, ${+percent / 100})`
          : isNearest
          ? "rgba(0, 255, 100, 0.3)"
          : "transparent",
        transition: "background 0.2s",
      }}
      onClick={handleClick}
      onMouseEnter={() => setHoveredCell(cell, X)}  
      onMouseLeave={() => setHoveredCell(null, X)}
    >
      {hoverSum ? `${percent}%` : cell.amount}
    </td>
  );
};

export default React.memo(TableCell);
