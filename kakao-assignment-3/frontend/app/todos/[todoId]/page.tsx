import Link from "next/link";
import { notFound } from "next/navigation";

import { getTodo } from "@/app/actions";
import TodoForm from "@/components/TodoForm";
import type { TodoQuery } from "@/lib/types";

export const dynamic = "force-dynamic";

interface EditTodoPageProps {
  params: Promise<{ todoId: string }>;
  searchParams: Promise<{ returnTo?: string }>;
}

function safeReturnTo(value: string | undefined, date: string) {
  if (value?.startsWith("/todos")) {
    return value;
  }

  return `/todos?date=${date}`;
}

export default async function EditTodoPage({
  params,
  searchParams,
}: EditTodoPageProps) {
  const { todoId } = await params;
  const parsedId = Number(todoId);

  if (!Number.isInteger(parsedId) || parsedId < 1) {
    notFound();
  }

  let todo;

  try {
    todo = await getTodo(parsedId);
  } catch {
    notFound();
  }

  const queryParams = await searchParams;
  const returnTo = safeReturnTo(queryParams.returnTo, todo.date);
  const returnUrl = new URL(returnTo, "http://local");

  const listQuery: TodoQuery = {
    date: returnUrl.searchParams.get("date") ?? todo.date,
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

      <h1 className="mt-5 text-3xl font-bold text-violet-700">Todo 수정</h1>
      <p className="mt-2 mb-7 text-sm text-slate-500">
        Todo 내용이나 날짜를 변경한 뒤 저장해주세요.
      </p>

      <TodoForm mode="edit" listQuery={listQuery} todo={todo} />
    </main>
  );
}
