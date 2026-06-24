"use client";

import axios from "axios";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

import { getClientErrorMessage } from "@/lib/client-error";
import { buildTodoListUrl } from "@/lib/todo-url";
import type { Todo, TodoQuery } from "@/lib/types";

interface TodoItemProps {
  todo: Todo;
  listQuery: TodoQuery;
}

function getApiUrl() {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;

  if (!apiUrl) {
    throw new Error("NEXT_PUBLIC_API_URL 환경변수가 설정되지 않았습니다.");
  }

  return apiUrl.replace(/\/$/, "");
}

export default function TodoItem({ todo, listQuery }: TodoItemProps) {
  const router = useRouter();
  const [working, setWorking] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function toggleTodo() {
    setWorking(true);
    setErrorMessage("");

    try {
      await axios.put(`${getApiUrl()}/todos/${todo.id}`, {
        completed: !todo.completed,
      });
      router.refresh();
    } catch (error) {
      setErrorMessage(getClientErrorMessage(error));
    } finally {
      setWorking(false);
    }
  }

  async function deleteTodo() {
    setWorking(true);
    setErrorMessage("");

    try {
      await axios.delete(`${getApiUrl()}/todos/${todo.id}`);
      router.refresh();
    } catch (error) {
      setErrorMessage(getClientErrorMessage(error));
    } finally {
      setWorking(false);
    }
  }

  const returnQuery = new URLSearchParams();
  const listUrl = buildTodoListUrl(listQuery);
  returnQuery.set("returnTo", listUrl);

  return (
    <li className="rounded-2xl border border-slate-200 bg-white p-4">
      <div className="flex items-center justify-between gap-3">
        <label className="flex min-w-0 flex-1 items-center gap-3">
          <input
            className="h-5 w-5 accent-violet-600"
            type="checkbox"
            checked={todo.completed}
            disabled={working}
            aria-label={`${todo.text} 완료 여부`}
            onChange={toggleTodo}
          />
          <span
            className={`break-words ${
              todo.completed ? "text-slate-400 line-through" : "text-slate-800"
            }`}
          >
            {todo.text}
          </span>
        </label>

        <div className="flex shrink-0 gap-2">
          <Link
            className="small-edit-button"
            href={`/todos/${todo.id}?${returnQuery.toString()}`}
          >
            수정
          </Link>
          <button
            className="small-delete-button"
            type="button"
            disabled={working}
            onClick={deleteTodo}
          >
            삭제
          </button>
        </div>
      </div>

      {errorMessage && (
        <p className="mt-2 text-xs text-rose-600" aria-live="polite">
          {errorMessage}
        </p>
      )}
    </li>
  );
}
