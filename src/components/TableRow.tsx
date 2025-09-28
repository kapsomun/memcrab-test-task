import React, { useState } from "react";

import TableCell from "./TableCell";

import { useTable } from "../hooks/useTable";

import type { Row } from "../types";

const TableRow: React.FC<{ row: Row; rowIndex: number; X: number }> = ({
  row,
  rowIndex,
}) => {
  const { removeRow } = useTable();
  const rowSum = row.reduce((sum, cell) => sum + cell.amount, 0);

  const [hover, setHover] = useState(false);

  return (
    <tr className="table-row">
      <td className="row-index">Cell Value M= {rowIndex + 1}</td>
      {row.map((cell, j) => (
        <TableCell
          key={cell.id}
          cell={cell}
          rowIndex={rowIndex}
          cellIndex={j}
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
      </td>
      <td className="remove-cell">
        <button className="remove-button" onClick={() => removeRow(rowIndex)}>
          ❌
        </button>
      </td>
    </tr>
  );
};

export default React.memo(TableRow);
