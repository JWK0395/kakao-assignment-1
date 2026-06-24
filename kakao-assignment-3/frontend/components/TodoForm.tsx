"use client";

import axios from "axios";
import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";

import { getClientErrorMessage } from "@/lib/client-error";
import { buildTodoListUrl } from "@/lib/todo-url";
import type { Todo, TodoQuery } from "@/lib/types";

interface TodoFormProps {
  mode: "create" | "edit";
  listQuery: TodoQuery;
  todo?: Todo;
}

function getApiUrl() {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL;

  if (!apiUrl) {
    throw new Error("NEXT_PUBLIC_API_URL 환경변수가 설정되지 않았습니다.");
  }

  return apiUrl.replace(/\/$/, "");
}

export default function TodoForm({ mode, listQuery, todo }: TodoFormProps) {
  const router = useRouter();
  const [text, setText] = useState(todo?.text ?? "");
  const [date, setDate] = useState(todo?.date ?? listQuery.date ?? "");
  const [errorMessage, setErrorMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedText = text.trim();

    if (!trimmedText) {
      setErrorMessage("할 일을 입력해주세요.");
      return;
    }

    if (!date) {
      setErrorMessage("날짜를 선택해주세요.");
      return;
    }

    setSubmitting(true);
    setErrorMessage("");

    try {
      if (mode === "create") {
        await axios.post(`${getApiUrl()}/todos`, {
          text: trimmedText,
          date,
        });
      } else if (todo) {
        await axios.put(`${getApiUrl()}/todos/${todo.id}`, {
          text: trimmedText,
          date,
        });
      }

      router.push(buildTodoListUrl({ ...listQuery, date }));
      router.refresh();
    } catch (error) {
      setErrorMessage(getClientErrorMessage(error));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="grid gap-5" noValidate onSubmit={handleSubmit}>
      <div className="grid gap-2">
        <label className="form-label" htmlFor="todo-text">
          할 일
        </label>
        <input
          id="todo-text"
          className="form-input"
          type="text"
          maxLength={80}
          autoComplete="off"
          placeholder="할 일을 입력하세요"
          value={text}
          onChange={(event) => {
            setText(event.target.value);
            setErrorMessage("");
          }}
        />
      </div>

      <div className="grid gap-2">
        <label className="form-label" htmlFor="todo-date">
          날짜
        </label>
        <input
          id="todo-date"
          className="form-input"
          type="date"
          value={date}
          onChange={(event) => setDate(event.target.value)}
        />
      </div>

      <p className="min-h-5 text-sm text-rose-600" aria-live="polite">
        {errorMessage}
      </p>

      <div className="flex gap-2">
        <button className="primary-button flex-1" type="submit" disabled={submitting}>
          {submitting
            ? "저장 중..."
            : mode === "create"
              ? "Todo 추가"
              : "수정 완료"}
        </button>

        <button
          className="secondary-button"
          type="button"
          disabled={submitting}
          onClick={() => router.push(buildTodoListUrl(listQuery))}
        >
          취소
        </button>
      </div>
    </form>
  );
}
