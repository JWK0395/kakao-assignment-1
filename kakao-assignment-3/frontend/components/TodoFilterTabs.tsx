import Link from "next/link";

import { buildTodoListUrl } from "@/lib/todo-url";
import type { TodoFilter, TodoQuery } from "@/lib/types";

const FILTERS: { value: TodoFilter; label: string }[] = [
  { value: "all", label: "전체" },
  { value: "active", label: "진행 중" },
  { value: "completed", label: "완료" },
];

interface TodoFilterTabsProps {
  currentFilter: TodoFilter;
  query: TodoQuery;
}

export default function TodoFilterTabs({
  currentFilter,
  query,
}: TodoFilterTabsProps) {
  return (
    <nav className="grid grid-cols-3 gap-2" aria-label="Todo 상태 필터">
      {FILTERS.map((filter) => {
        const active = currentFilter === filter.value;

        return (
          <Link
            key={filter.value}
            className={`filter-tab ${active ? "filter-tab-active" : ""}`}
            href={buildTodoListUrl({ ...query, filter: filter.value })}
            aria-current={active ? "page" : undefined}
          >
            {filter.label}
          </Link>
        );
      })}
    </nav>
  );
}
