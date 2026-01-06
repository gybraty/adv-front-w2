import React, { ReactNode, useState, useMemo, useEffect } from "react";
import { ArrowUp, ArrowDown, ArrowUpDown, Filter } from "lucide-react";
import { TableProvider } from "./TableContext";
import type { SortConfig, FilterConfig, SortDirection } from "./TableContext";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}


export interface ColumnProps<T> {
  field?: keyof T | string;
  header: string;
  className?: string;
  sortable?: boolean;
  filter?: boolean;
  render?: (row: T) => ReactNode;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export function Column<T>(_props: ColumnProps<T>) {
  return null;
}

export interface TableProps<T> {
  data: T[];
  children: ReactNode;
  defaultSort?: { key: string; direction: SortDirection };
  className?: string;
}

export function Table<T extends { id: string | number; [key: string]: any }>({
  data,
  children,
  defaultSort,
  className,
}: TableProps<T>) {
  const [sortConfig, setSortConfig] = useState<SortConfig>(
    defaultSort ? { key: defaultSort.key, direction: defaultSort.direction } : { key: null, direction: null }
  );
  const [filters, setFilters] = useState<FilterConfig>({});
  const columns = useMemo(() => {
    return React.Children.toArray(children)
      .filter((child): child is React.ReactElement<ColumnProps<T>> => {
        return React.isValidElement(child) && (child.type as any) === Column; 
      })
      .map((child) => child.props);
  }, [children]);

  const processedData = useMemo(() => {
    let result = [...data];

    Object.keys(filters).forEach((key) => {
      const filterValue = filters[key].toLowerCase();
      if (filterValue) {
        result = result.filter((row) => {
          const cellValue = String(row[key] || "");
          return cellValue.toLowerCase().includes(filterValue);
        });
      }
    });

    if (sortConfig.key && sortConfig.direction) {
      result.sort((a, b) => {
        const aValue = a[sortConfig.key!] as any;
        const bValue = b[sortConfig.key!] as any;

        if (aValue < bValue) return sortConfig.direction === "asc" ? -1 : 1;
        if (aValue > bValue) return sortConfig.direction === "asc" ? 1 : -1;
        return 0;
      });
    }

    return result;
  }, [data, filters, sortConfig]);

  const handleSort = (key: string) => {
    setSortConfig((current) => {
      if (current.key === key) {
        if (current.direction === "asc") return { key, direction: "desc" };
        if (current.direction === "desc") return { key: null, direction: null };
        return { key: null, direction: null };
      }
      return { key, direction: "asc" };
    });
  };

  const handleFilterChange = (key: string, value: string) => {
    setFilters((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const contextValue = {
    data,
    processedData,
    sortConfig,
    filters,
    setSort: handleSort,
    setFilter: handleFilterChange,
  };

  return (
    <TableProvider value={contextValue}>
      <div className={cn("rounded-md border border-neutral-200 bg-white shadow-sm overflow-hidden", className)}>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-neutral-50 border-b border-neutral-200">
              <tr>
                {columns.map((col, idx) => (
                  <TableHeaderCell
                    key={idx}
                    column={col}
                    sortConfig={sortConfig}
                    onSort={handleSort}
                    filterValue={filters[col.field as string] || ""}
                    onFilterChange={handleFilterChange}
                  />
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100">
              {processedData.length > 0 ? (
                processedData.map((row) => (
                  <tr key={row.id} className="hover:bg-neutral-50/50 transition-colors">
                    {columns.map((col, idx) => (
                      <td key={idx} className={cn("p-4 align-middle", col.className)}>
                        {col.render ? col.render(row) : (row[col.field as string] as ReactNode)}
                      </td>
                    ))}
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={columns.length} className="p-8 text-center text-neutral-500">
                    No data found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </TableProvider>
  );
}

Table.Column = Column;

interface TableHeaderCellProps<T> {
  column: ColumnProps<T>;
  sortConfig: SortConfig;
  onSort: (key: string) => void;
  filterValue: string;
  onFilterChange: (key: string, value: string) => void;
}

function TableHeaderCell<T>({ column, sortConfig, onSort, filterValue, onFilterChange }: TableHeaderCellProps<T>) {
  const isSorted = sortConfig.key === column.field;
  const sortDirection = isSorted ? sortConfig.direction : null;

  return (
    <th
      className="p-4 font-medium text-neutral-600 align-top"
      aria-sort={isSorted ? (sortDirection === "asc" ? "ascending" : "descending") : "none"}
    >
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          {column.sortable && column.field ? (
            <button
              onClick={() => onSort(column.field as string)}
              className={cn(
                "flex items-center gap-1 hover:text-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-400 rounded px-1 -ml-1 transition-colors",
                isSorted && "text-neutral-900 font-semibold"
              )}
            >
              {column.header}
              {sortDirection === "asc" ? (
                <ArrowUp className="w-4 h-4" />
              ) : sortDirection === "desc" ? (
                <ArrowDown className="w-4 h-4" />
              ) : (
                <ArrowUpDown className="w-4 h-4 opacity-40" />
              )}
            </button>
          ) : (
            <span>{column.header}</span>
          )}
        </div>

        {column.filter && column.field && (
          <div className="relative">
            <Filter className="w-3 h-3 absolute left-2 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              placeholder={`Filter ${column.header}...`}
              value={filterValue}
              onChange={(e) => onFilterChange(column.field as string, e.target.value)}
              className="w-full pl-7 pr-2 py-1 text-xs border border-neutral-200 rounded shadow-sm focus:border-neutral-400 focus:ring-1 focus:ring-neutral-400 outline-none transition-all placeholder:text-neutral-400"
            />
          </div>
        )}
      </div>
    </th>
  );
}
