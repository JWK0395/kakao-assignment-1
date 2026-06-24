import TodoItem from "@/components/TodoItem";
import type { Todo, TodoQuery } from "@/lib/types";

interface TodoListProps {
  todos: Todo[];
  completedCount: number;
  totalCount: number;
  listQuery: TodoQuery;
}

export default function TodoList({
  todos,
  completedCount,
  totalCount,
  listQuery,
}: TodoListProps) {
  return (
    <section aria-labelledby="todo-list-title">
      <div className="mb-3 flex items-center justify-between gap-3">
        <h2 id="todo-list-title" className="text-lg font-bold text-slate-900">
          할 일 목록
        </h2>
        <p className="text-xs text-slate-500">
          {totalCount}개 중 {completedCount}개 완료
        </p>
      </div>

      {todos.length > 0 ? (
        <ul className="grid gap-2">
          {todos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} listQuery={listQuery} />
          ))}
        </ul>
      ) : (
        <div className="rounded-2xl bg-slate-50 px-4 py-10 text-center">
          <p className="text-sm font-medium text-slate-600">
            표시할 할 일이 없습니다.
          </p>
          <p className="mt-1 text-xs text-slate-400">
            새 Todo를 추가하거나 검색 조건을 변경해보세요.
          </p>
        </div>
      )}
    </section>
  );
}
