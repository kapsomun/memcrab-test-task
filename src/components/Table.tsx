import React from "react";

import TableRow from "./TableRow";

import { useTable } from "../hooks/useTable";

import { percentile } from "../utils/percentile";


const Table: React.FC = () => {
  const { matrix, X } = useTable();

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
    <div className="table-container">
      <table className="data-table">
      <thead>
        <tr>
          <th></th>
          {matrix[0]?.map((_, colIndex) => (
            <th key={colIndex}>Cell Value N= {colIndex + 1}</th>
          ))}
          <th>Sum</th>
          <th>Remove Row</th>
        </tr>
      </thead>
      <tbody>
        {matrix.map((row, i) => (
          <TableRow key={i} row={row} rowIndex={i} X={X} />
        ))}

        <tr className="percentile-row">
          {cols > 0 && <td className="percentile sum-cell">60th percentile</td>}
          {columnPercentiles.map((val, j) => (
            <td key={j} className="percentile">
              {val.toFixed(1)}
            </td>
          ))}
          <td></td>
          <td className="hidden"></td>
        </tr>
      </tbody>
    </table>
    </div>
  );
};

export default Table;
