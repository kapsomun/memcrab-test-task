// src/context/TableProvider.tsx
import React, { useState } from "react";

import { generateMatrix } from "../utils/generateMatrix";
import type { Cell, Row } from "../types";
import { TableContext } from "./TableContext";


export const TableProvider: React.FC<{ M: number; N: number; children: React.ReactNode }> = ({ M, N, children }) => {
  const [matrix, setMatrix] = useState<Row[]>(generateMatrix(M, N));
  const [hoveredCell, setHovered] = useState<Cell | null>(null);
  const [nearestCells, setNearestCells] = useState<Set<number>>(new Set());

  const createTable = () => setMatrix(generateMatrix(M, N));
  const addRow = () => setMatrix((prev) => [...prev, generateMatrix(1, N)[0]]);
  const removeRow = (rowIndex: number) => setMatrix((prev) => prev.filter((_, i) => i !== rowIndex));
  const incrementCell = (rowIndex: number, cellIndex: number) =>
    setMatrix((prev) =>
      prev.map((row, i) =>
        i === rowIndex
          ? row.map((cell, j) => (j === cellIndex ? { ...cell, amount: cell.amount + 1 } : cell))
          : row
      )
    );

  const setHoveredCell = (cell: Cell | null, X: number) => {
    if (!cell) {
      setHovered(null);
      setNearestCells(new Set());
      return;
    }

    setHovered(cell);

    const allCells = matrix.flat();
    const sorted = allCells
      .filter((c) => c.id !== cell.id)
      .map((c) => ({ id: c.id, diff: Math.abs(c.amount - cell.amount) }))
      .sort((a, b) => a.diff - b.diff)
      .slice(0, X)
      .map((c) => c.id);

    setNearestCells(new Set(sorted));
  };

  return (
    <TableContext.Provider
      value={{ matrix, setMatrix, addRow, createTable, removeRow, incrementCell, hoveredCell, setHoveredCell, nearestCells }}
    >
      {children}
    </TableContext.Provider>
  );
};
