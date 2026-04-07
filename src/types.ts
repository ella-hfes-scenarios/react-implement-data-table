export interface ColumnDef<T> {
  /** Unique key matching a property of T */
  key: keyof T & string;
  /** Display header text */
  header: string;
  /** Whether this column is sortable (default: true) */
  sortable?: boolean;
  /** Optional custom render function for cell content */
  render?: (value: T[keyof T], row: T) => React.ReactNode;
}

export type SortDirection = 'asc' | 'desc' | 'none';

export interface SortState {
  column: string;
  direction: SortDirection;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export interface DataTableProps<T extends Record<string, any>> {
  /** Array of data rows */
  data: T[];
  /** Column definitions */
  columns: ColumnDef<T>[];
  /** Whether data is currently loading */
  loading?: boolean;
  /** Available page sizes */
  pageSizes?: number[];
  /** Default page size */
  defaultPageSize?: number;
}

export interface Employee {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  department: string;
  title: string;
  salary: number;
  startDate: string;
  location: string;
  status: string;
}
