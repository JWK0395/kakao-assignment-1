import { NextRequest, NextResponse } from "next/server";

import { BackendApiError, fetchTodos, postTodo } from "@/lib/backend-api";
import type { TodoFilter } from "@/lib/types";

function errorResponse(error: unknown) {
  if (error instanceof BackendApiError) {
    return NextResponse.json({ detail: error.message }, { status: error.status });
  }

  return NextResponse.json(
    { detail: "백엔드 서버에 연결할 수 없습니다." },
    { status: 502 },
  );
}

export async function GET(request: NextRequest) {
  try {
    const filterValue = request.nextUrl.searchParams.get("filter");
    const filter: TodoFilter =
      filterValue === "active" || filterValue === "completed"
        ? filterValue
        : "all";

    const todos = await fetchTodos({
      date: request.nextUrl.searchParams.get("date") ?? undefined,
      filter,
      search: request.nextUrl.searchParams.get("search") ?? undefined,
    });

    return NextResponse.json(todos);
  } catch (error) {
    return errorResponse(error);
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const todo = await postTodo(body);
    return NextResponse.json(todo, { status: 201 });
  } catch (error) {
    return errorResponse(error);
  }
}
