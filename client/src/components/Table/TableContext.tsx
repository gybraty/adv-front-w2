import { createContext, useContext, ReactNode } from "react";



export type SortDirection = "asc" | "desc" | null;

export interface SortConfig {
  key: string | null;
  direction: SortDirection;
}

export interface FilterConfig {
  [key: string]: string; 
}

export interface TableContextType<T = any> {
  data: T[];
  processedData: T[]; 
  sortConfig: SortConfig;
  filters: FilterConfig;
  setSort: (key: string) => void;
  setFilter: (key: string, value: string) => void;
}


// eslint-disable-next-line @typescript-eslint/no-explicit-any
const TableContext = createContext<TableContextType<any> | undefined>(undefined);

export function useTableContext<T = any>() {
  const context = useContext(TableContext);
  if (!context) {
    throw new Error("useTableContext must be used within a TableProvider");
  }
  return context as TableContextType<T>;
}

export const TableProvider = TableContext.Provider;
