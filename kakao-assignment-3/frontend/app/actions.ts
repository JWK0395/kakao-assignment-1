"use server";

import { revalidatePath } from "next/cache";

import {
  fetchTodo,
  fetchTodos,
  postTodo,
  putTodo,
  removeTodo,
} from "@/lib/backend-api";
import type { TodoCreateInput, TodoQuery, TodoUpdateInput } from "@/lib/types";

export async function getTodos(query: TodoQuery = {}) {
  return fetchTodos(query);
}

export async function getTodo(todoId: number) {
  return fetchTodo(todoId);
}

export async function createTodo(input: TodoCreateInput) {
  const todo = await postTodo(input);
  revalidatePath("/todos");
  return todo;
}

export async function updateTodo(todoId: number, input: TodoUpdateInput) {
  const todo = await putTodo(todoId, input);
  revalidatePath("/todos");
  return todo;
}

export async function deleteTodo(todoId: number) {
  await removeTodo(todoId);
  revalidatePath("/todos");
}
