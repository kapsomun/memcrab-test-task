import type { Row } from "../types";

let idCounter = 1;

export const generateMatrix = (M: number, N: number): Row[] => {
  return Array.from({ length: M }, () =>
    Array.from({ length: N }, () => ({
      id: idCounter++,
      amount: Math.floor(100 + Math.random() * 900),
    }))
  );
};