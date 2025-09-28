import { useContext } from "react";
import { TableContext } from "../context/TableContext"; 



export const useTable = () => {
  const ctx = useContext(TableContext);
  if (!ctx) throw new Error("useTable must be used within TableProvider");
  return ctx;
};