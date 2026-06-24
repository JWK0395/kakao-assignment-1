import { NextRequest, NextResponse } from "next/server";

import {
  BackendApiError,
  fetchTodo,
  putTodo,
  removeTodo,
} from "@/lib/backend-api";

interface RouteContext {
  params: Promise<{ todoId: string }>;
}

function errorResponse(error: unknown) {
  if (error instanceof BackendApiError) {
    return NextResponse.json({ detail: error.message }, { status: error.status });
  }

  return NextResponse.json(
    { detail: "백엔드 서버에 연결할 수 없습니다." },
    { status: 502 },
  );
}

function parseTodoId(value: string) {
  const todoId = Number(value);

  if (!Number.isInteger(todoId) || todoId < 1) {
    throw new BackendApiError("올바르지 않은 Todo 번호입니다.", 400);
  }

  return todoId;
}

export async function GET(_request: NextRequest, context: RouteContext) {
  try {
    const { todoId } = await context.params;
    const todo = await fetchTodo(parseTodoId(todoId));
    return NextResponse.json(todo);
  } catch (error) {
    return errorResponse(error);
  }
}

export async function PUT(request: NextRequest, context: RouteContext) {
  try {
    const { todoId } = await context.params;
    const body = await request.json();
    const todo = await putTodo(parseTodoId(todoId), body);
    return NextResponse.json(todo);
  } catch (error) {
    return errorResponse(error);
  }
}

export async function DELETE(_request: NextRequest, context: RouteContext) {
  try {
    const { todoId } = await context.params;
    await removeTodo(parseTodoId(todoId));
    return new NextResponse(null, { status: 204 });
  } catch (error) {
    return errorResponse(error);
  }
}
