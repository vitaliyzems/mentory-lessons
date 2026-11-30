export interface Column<T> {
  id: string;
  title: string;
  render: (row: T) => React.ReactNode;
}

export interface TableProps<T> {
  rows: T[];
  getRowKey: (row: T) => string;
  columns: Column<T>[];
}
