import React, { useState, useEffect, useCallback } from "react";
import { generateMatrix } from "../utils/generateMatrix";
import type { Cell, Row } from "../types";
import { TableContext } from "./TableContext";

interface TableProviderProps {
  M: number;
  N: number;
  X: number;
  children: React.ReactNode;
}

export const TableProvider: React.FC<TableProviderProps> = ({
  M,
  N,
  X,
  children,
}) => {
  const [matrix, setMatrix] = useState<Row[]>(generateMatrix(M, N));
  const [hoveredCell, setHovered] = useState<Cell | null>(null);
  const [nearestCells, setNearestCells] = useState<Set<number>>(new Set());

  const updateNearestCells = useCallback(
    (cell: Cell | null, x: number) => {
      if (!cell) {
        setNearestCells(new Set());
        return;
      }

      const allCells = matrix.flat();
      const sorted = allCells
        .filter((c) => c.id !== cell.id)
        .map((c) => ({ id: c.id, diff: Math.abs(c.amount - cell.amount) }))
        .sort((a, b) => a.diff - b.diff)
        .slice(0, x)
        .map((c) => c.id);
      setNearestCells(new Set(sorted));
    },
    [matrix]
  );

  useEffect(() => {
    if (hoveredCell) {
      const updatedCell =
        matrix.flat().find((c) => c.id === hoveredCell.id) ?? null;
      updateNearestCells(updatedCell, X);
      setHovered(updatedCell);
    }
  }, [matrix, hoveredCell, updateNearestCells, X]);

  const createTable = () => setMatrix(generateMatrix(M, N));
  const addRow = () =>
  setMatrix(prev => {
    const cols = prev[0]?.length || N; 
    return [...prev, generateMatrix(1, cols)[0]];
  });
  const removeRow = (rowIndex: number) =>
    setMatrix((prev) => prev.filter((_, i) => i !== rowIndex));
  
  const incrementCell = (rowIndex: number, cellIndex: number) =>
    setMatrix((prev) =>
      prev.map((row, i) =>
        i === rowIndex
          ? row.map((cell, j) =>
              j === cellIndex ? { ...cell, amount: cell.amount + 1 } : cell
            )
          : row
      )
    );

  const handleSetHoveredCell = (cell: Cell | null, X: number) => {
    setHovered(cell);
    updateNearestCells(cell, X);
  };

  return (
    <TableContext.Provider
      value={{
        matrix,
        setMatrix,
        addRow,
        createTable,
        removeRow,
        incrementCell,
        hoveredCell,
        setHoveredCell: handleSetHoveredCell,
        nearestCells,
        M,
        N,
        X,
      }}
    >
      {children}
    </TableContext.Provider>
  );
};
