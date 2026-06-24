import "server-only";

import type {
  Todo,
  TodoCreateInput,
  TodoQuery,
  TodoUpdateInput,
} from "@/lib/types";

export class BackendApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "BackendApiError";
    this.status = status;
  }
}

function getBackendUrl() {
  const backendUrl = process.env.BACKEND_URL;

  if (!backendUrl) {
    throw new Error("BACKEND_URL 환경변수가 설정되지 않았습니다.");
  }

  return backendUrl.replace(/\/$/, "");
}

async function getErrorMessage(response: Response) {
  const body = await response.text();

  if (!body) {
    return "백엔드 요청에 실패했습니다.";
  }

  try {
    const parsedBody = JSON.parse(body) as { detail?: unknown };

    if (typeof parsedBody.detail === "string") {
      return parsedBody.detail;
    }
  } catch {
    // JSON 형식이 아니면 아래에서 원문을 반환합니다.
  }

  return body;
}

async function readJson<T>(response: Response): Promise<T> {
  if (!response.ok) {
    throw new BackendApiError(await getErrorMessage(response), response.status);
  }

  return response.json() as Promise<T>;
}

export async function fetchTodos(query: TodoQuery = {}) {
  const url = new URL(`${getBackendUrl()}/todos`);

  if (query.date) {
    url.searchParams.set("date", query.date);
  }

  if (query.filter && query.filter !== "all") {
    url.searchParams.set("filter", query.filter);
  }

  if (query.search) {
    url.searchParams.set("search", query.search);
  }

  const response = await fetch(url, { cache: "no-store" });
  return readJson<Todo[]>(response);
}

export async function fetchTodo(todoId: number) {
  const response = await fetch(`${getBackendUrl()}/todos/${todoId}`, {
    cache: "no-store",
  });

  return readJson<Todo>(response);
}

export async function postTodo(input: TodoCreateInput) {
  const response = await fetch(`${getBackendUrl()}/todos`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });

  return readJson<Todo>(response);
}

export async function putTodo(todoId: number, input: TodoUpdateInput) {
  const response = await fetch(`${getBackendUrl()}/todos/${todoId}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });

  return readJson<Todo>(response);
}

export async function removeTodo(todoId: number) {
  const response = await fetch(`${getBackendUrl()}/todos/${todoId}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new BackendApiError(await getErrorMessage(response), response.status);
  }
}
