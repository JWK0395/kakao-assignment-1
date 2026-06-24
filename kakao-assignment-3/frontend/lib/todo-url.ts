import type { TodoFilter, TodoQuery } from "@/lib/types";

export function parseTodoFilter(value?: string): TodoFilter {
  if (value === "active" || value === "completed") {
    return value;
  }

  return "all";
}

export function buildTodoListUrl(query: TodoQuery) {
  const params = new URLSearchParams();

  if (query.date) {
    params.set("date", query.date);
  }

  if (query.filter && query.filter !== "all") {
    params.set("filter", query.filter);
  }

  if (query.search) {
    params.set("search", query.search);
  }

  const queryString = params.toString();
  return queryString ? `/todos?${queryString}` : "/todos";
}
