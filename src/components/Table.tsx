import React from "react";

import { percentile } from "../utils/percentile";
import TableRow from "./TableRow";
import { useTable } from "../hooks/useTable";

const Table: React.FC<{ X: number }> = ({ X }) => {
  const { matrix } = useTable();

  const cols = matrix[0]?.length || 0;

  const columnPercentiles = Array.from({ length: cols }, (_, j) =>
    percentile(
      matrix.map((row) => row[j]?.amount ?? 0),
      60
    )
  );

  return matrix.length === 0 ? (
    <p>Please create a table.</p>
  ) : (
    <table className="data-table">
      <thead>
        <tr>
          {matrix[0]?.map((_, colIndex) => (
            <th key={colIndex}>Column {colIndex + 1}</th>
          ))}
          <th>Sum</th>
        </tr>
      </thead>
      <tbody>
        {matrix.map((row, i) => (
          <TableRow key={i} row={row} rowIndex={i} X={X} />
        ))}

        <tr className="percentile-row">
          {columnPercentiles.map((val, j) => (
            <td key={j} className="percentile">
              {val.toFixed(1)}
            </td>
          ))}
          {cols > 0 && <td className="percentile sum-cell">60%</td>}
        </tr>
      </tbody>
    </table>
  );
};

export default Table;
