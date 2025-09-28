import { createContext } from "react";
import type { Cell, Row } from "../types";


type TableContextType = {
  matrix: Row[];
  setMatrix: React.Dispatch<React.SetStateAction<Row[]>>;
  addRow: () => void;
  createTable: () => void;
  removeRow: (rowIndex: number) => void;
  incrementCell: (rowIndex: number, cellIndex: number) => void;
  hoveredCell: Cell | null;
  setHoveredCell: (cell: Cell | null, X: number) => void;
  nearestCells: Set<number>;
  M: number;
  N: number;
  X: number;
};

export const TableContext = createContext<TableContextType | null>(null);