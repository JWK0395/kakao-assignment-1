import { useEffect, useState } from "react";
import CalendarPanel from "./components/CalendarPanel.jsx";
import TodoFilter from "./components/TodoFilter.jsx";
import TodoForm from "./components/TodoForm.jsx";
import TodoList from "./components/TodoList.jsx";
import {
  addDays,
  formatDateKey,
  getMonday,
  parseStoredDate,
  startOfDay,
} from "./utils/date.js";

const STORAGE_KEY = "react-todo-app-v1";
const VANILLA_STORAGE_KEY = "vanilla-todo-app-v1";
const SELECTED_DATE_STORAGE_KEY = "react-todo-selected-date-v1";
const WEEK_STORAGE_KEY = "react-todo-week-start-v1";

function isValidTodo(todo) {
  return (
    todo &&
    Number.isInteger(todo.id) &&
    typeof todo.text === "string" &&
    typeof todo.completed === "boolean" &&
    typeof todo.date === "string"
  );
}

function loadTodos() {
  const savedData =
    localStorage.getItem(STORAGE_KEY) ??
    localStorage.getItem(VANILLA_STORAGE_KEY);

  if (!savedData) {
    return [];
  }

  try {
    const parsedData = JSON.parse(savedData);
    const savedTodos = Array.isArray(parsedData)
      ? parsedData
      : parsedData.todos;

    return Array.isArray(savedTodos)
      ? savedTodos.filter(isValidTodo)
      : [];
  } catch {
    localStorage.removeItem(STORAGE_KEY);
    return [];
  }
}

function loadDate(storageKey, fallbackDate) {
  return parseStoredDate(localStorage.getItem(storageKey)) ?? fallbackDate;
}

function App() {
  const today = startOfDay(new Date());

  const [todos, setTodos] = useState(loadTodos);
  const [currentFilter, setCurrentFilter] = useState("all");

  const [selectedDate, setSelectedDate] = useState(() =>
    loadDate(SELECTED_DATE_STORAGE_KEY, today),
  );

  const [weekStartDate, setWeekStartDate] = useState(() =>
    loadDate(WEEK_STORAGE_KEY, getMonday(selectedDate)),
  );

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    localStorage.setItem(
      SELECTED_DATE_STORAGE_KEY,
      formatDateKey(selectedDate),
    );
  }, [selectedDate]);

  useEffect(() => {
    localStorage.setItem(
      WEEK_STORAGE_KEY,
      formatDateKey(weekStartDate),
    );
  }, [weekStartDate]);

  function addTodo(text) {
    setTodos((currentTodos) => {
      const biggestId = currentTodos.reduce(
        (maxId, todo) => Math.max(maxId, todo.id),
        0,
      );

      const newTodo = {
        id: biggestId + 1,
        text,
        completed: false,
        date: formatDateKey(selectedDate),
      };

      return [...currentTodos, newTodo];
    });
  }

  function toggleTodo(todoId) {
    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === todoId
          ? { ...todo, completed: !todo.completed }
          : todo,
      ),
    );
  }

  function editTodo(todoId, changedText) {
    setTodos((currentTodos) =>
      currentTodos.map((todo) =>
        todo.id === todoId
          ? { ...todo, text: changedText }
          : todo,
      ),
    );
  }

  function deleteTodo(todoId) {
    setTodos((currentTodos) =>
      currentTodos.filter((todo) => todo.id !== todoId),
    );
  }

  function selectDate(date) {
    const newDate = startOfDay(date);

    setSelectedDate(newDate);
    setWeekStartDate(getMonday(newDate));
  }

  function changeDay(amount) {
    selectDate(addDays(selectedDate, amount));
  }

  function changeWeek(amount) {
    selectDate(addDays(selectedDate, amount * 7));
  }

  const selectedDateKey = formatDateKey(selectedDate);

  const todosForSelectedDate = todos.filter(
    (todo) => todo.date === selectedDateKey,
  );

  const visibleTodos = todosForSelectedDate.filter((todo) => {
    if (currentFilter === "active") {
      return !todo.completed;
    }

    if (currentFilter === "completed") {
      return todo.completed;
    }

    return true;
  });

  const completedCount = todosForSelectedDate.filter(
    (todo) => todo.completed,
  ).length;

  return (
    <main className="mx-auto my-8 w-[min(calc(100%_-_32px),720px)] rounded-[22px] border border-[#e8e5ee] bg-white p-7 shadow-[0_18px_44px_rgba(49,32,86,0.12)]">
      <header className="mb-[22px] text-center">
        <p className="mb-1.5 text-xs font-bold tracking-[0.12em] text-[#672be0] uppercase">
          React
        </p>

        <h1 className="mb-2 text-[34px] font-bold text-[#672be0]">
          Todo List
        </h1>

        <p className="m-0 text-sm text-[#777283]">
          날짜별로 할 일을 기록하고 완료 상태를 관리해보세요.
        </p>
      </header>

      <CalendarPanel
        selectedDate={selectedDate}
        weekStartDate={weekStartDate}
        todos={todos}
        onSelectDate={selectDate}
        onChangeDay={changeDay}
        onChangeWeek={changeWeek}
        onMoveToday={() => selectDate(new Date())}
      />

      <TodoForm onAdd={addTodo} />

      <TodoFilter
        currentFilter={currentFilter}
        onChange={setCurrentFilter}
      />

      <TodoList
        todos={visibleTodos}
        completedCount={completedCount}
        totalCount={todosForSelectedDate.length}
        onToggle={toggleTodo}
        onEdit={editTodo}
        onDelete={deleteTodo}
      />
    </main>
  );
}

export default App;