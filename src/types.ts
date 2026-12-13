export interface Task {
  id: string;
  title: string;
}

export interface ColumnData {
  id: string;
  title: string;
  taskIds: string[]; // order of tasks inside this column
}

export interface BoardState {
  tasks: Record<string, Task>; // lookup table: id -> task
  columns: ColumnData[];
}
