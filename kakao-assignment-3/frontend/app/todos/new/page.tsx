import Link from "next/link";

import TodoForm from "@/components/TodoForm";
import { parseDateKey, toDateKey } from "@/lib/date";
import type { TodoQuery } from "@/lib/types";

interface NewTodoPageProps {
  searchParams: Promise<{
    date?: string;
    returnTo?: string;
  }>;
}

function safeReturnTo(value: string | undefined, fallbackDate: string) {
  if (value?.startsWith("/todos")) {
    return value;
  }

  return `/todos?date=${fallbackDate}`;
}

export default async function NewTodoPage({ searchParams }: NewTodoPageProps) {
  const params = await searchParams;
  const selectedDate = toDateKey(parseDateKey(params.date) ?? new Date());
  const returnTo = safeReturnTo(params.returnTo, selectedDate);
  const returnUrl = new URL(returnTo, "http://local");

  const listQuery: TodoQuery = {
    date: returnUrl.searchParams.get("date") ?? selectedDate,
    filter:
      returnUrl.searchParams.get("filter") === "active" ||
      returnUrl.searchParams.get("filter") === "completed"
        ? (returnUrl.searchParams.get("filter") as "active" | "completed")
        : "all",
    search: returnUrl.searchParams.get("search") ?? "",
  };

  return (
    <main className="app-card max-w-2xl">
      <Link className="text-sm font-medium text-violet-700 hover:underline" href={returnTo}>
        ← 목록으로
      </Link>

      <h1 className="mt-5 text-3xl font-bold text-violet-700">새 Todo 추가</h1>
      <p className="mt-2 mb-7 text-sm text-slate-500">
        입력한 Todo는 FastAPI 서버와 SQLite 데이터베이스에 저장됩니다.
      </p>

      <TodoForm mode="create" listQuery={listQuery} />
    </main>
  );
}
