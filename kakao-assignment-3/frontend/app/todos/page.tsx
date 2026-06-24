import Link from "next/link";
import { Suspense } from "react";

import { getTodos } from "@/app/actions";
import TodoFilterTabs from "@/components/TodoFilterTabs";
import TodoList from "@/components/TodoList";
import TodoSearch from "@/components/TodoSearch";
import WeekCalendar from "@/components/WeekCalendar";
import { parseDateKey, toDateKey } from "@/lib/date";
import { buildTodoListUrl, parseTodoFilter } from "@/lib/todo-url";
import type { TodoQuery } from "@/lib/types";

export const dynamic = "force-dynamic";

interface TodoPageProps {
  searchParams: Promise<{
    date?: string;
    filter?: string;
    search?: string;
  }>;
}

export default async function TodoPage({ searchParams }: TodoPageProps) {
  const params = await searchParams;
  const selectedDate = parseDateKey(params.date) ?? new Date();
  const selectedDateKey = toDateKey(selectedDate);
  const currentFilter = parseTodoFilter(params.filter);
  const search = params.search?.trim() ?? "";

  const listQuery: TodoQuery = {
    date: selectedDateKey,
    filter: currentFilter,
    search,
  };

  const [visibleTodos, allTodos] = await Promise.all([
    getTodos(listQuery),
    getTodos(),
  ]);

  const selectedDateTodos = allTodos.filter(
    (todo) => todo.date === selectedDateKey,
  );
  const completedCount = selectedDateTodos.filter(
    (todo) => todo.completed,
  ).length;

  const newTodoParams = new URLSearchParams();
  newTodoParams.set("returnTo", buildTodoListUrl(listQuery));
  newTodoParams.set("date", selectedDateKey);

  return (
    <main className="app-card">
      <header className="mb-6 text-center">
        <p className="text-xs font-bold tracking-[0.15em] text-violet-600 uppercase">
          Next.js + FastAPI
        </p>
        <h1 className="mt-2 text-4xl font-bold text-violet-700">Todo List</h1>
        <p className="mt-2 text-sm text-slate-500">
          기존 React 앱의 기능을 서버 기반 구조로 다시 만들었습니다.
        </p>
      </header>

      <WeekCalendar selectedDate={selectedDate} todos={allTodos} query={listQuery} />

      <div className="mt-5 flex justify-end">
        <Link className="primary-button" href={`/todos/new?${newTodoParams.toString()}`}>
          + 새 Todo
        </Link>
      </div>

      <div className="mt-4">
        <Suspense fallback={<div className="h-12 animate-pulse rounded-xl bg-slate-100" />}>
          <TodoSearch />
        </Suspense>
      </div>

      <div className="mt-3">
        <TodoFilterTabs currentFilter={currentFilter} query={listQuery} />
      </div>

      <div className="mt-6">
        <TodoList
          todos={visibleTodos}
          completedCount={completedCount}
          totalCount={selectedDateTodos.length}
          listQuery={listQuery}
        />
      </div>
    </main>
  );
}
