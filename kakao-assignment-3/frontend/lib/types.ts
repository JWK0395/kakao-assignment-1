export type TodoFilter = "all" | "active" | "completed";

export interface Todo {
  id: number;
  text: string;
  completed: boolean;
  date: string;
}

export interface TodoCreateInput {
  text: string;
  date: string;
}

export interface TodoUpdateInput {
  text?: string;
  completed?: boolean;
  date?: string;
}

export interface TodoQuery {
  date?: string;
  filter?: TodoFilter;
  search?: string;
}
