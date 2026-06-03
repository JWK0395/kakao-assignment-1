const STORAGE_KEY = "vanilla-todo-app-v1";
const DAY_NAMES = ["일", "월", "화", "수", "목", "금", "토"];

let todos = [];
let nextTodoId = 1;
let currentFilter = "all";
let selectedDate = startOfDay(new Date());
let weekStartDate = getMonday(selectedDate);

const todoForm = document.getElementById("todoForm");
const todoInput = document.getElementById("todoInput");
const errorMessage = document.getElementById("errorMessage");
const todoList = document.getElementById("todoList");
const emptyMessage = document.getElementById("emptyMessage");
const todoSummary = document.getElementById("todoSummary");
const weekView = document.getElementById("weekView");
const weekRangeText = document.getElementById("weekRangeText");
const selectedDateText = document.getElementById("selectedDateText");
const prevWeekButton = document.getElementById("prevWeekButton");
const nextWeekButton = document.getElementById("nextWeekButton");
const prevDayButton = document.getElementById("prevDayButton");
const nextDayButton = document.getElementById("nextDayButton");
const todayButton = document.getElementById("todayButton");
const filterButtons = document.querySelectorAll(".filter-button");

function startOfDay(date) {
  const copiedDate = new Date(date);
  copiedDate.setHours(0, 0, 0, 0);
  return copiedDate;
}

function addDays(date, amount) {
  const copiedDate = new Date(date);
  copiedDate.setDate(copiedDate.getDate() + amount);
  return startOfDay(copiedDate);
}

function getMonday(date) {
  const copiedDate = startOfDay(date);
  const day = copiedDate.getDay();
  const distanceFromMonday = day === 0 ? 6 : day - 1;

  return addDays(copiedDate, -distanceFromMonday);
}

function padNumber(number) {
  return String(number).padStart(2, "0");
}

function formatDateKey(date) {
  const year = date.getFullYear();
  const month = padNumber(date.getMonth() + 1);
  const day = padNumber(date.getDate());

  return `${year}-${month}-${day}`;
}

function formatKoreanDate(date) {
  return `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일 (${DAY_NAMES[date.getDay()]})`;
}

function isSameDate(firstDate, secondDate) {
  return formatDateKey(firstDate) === formatDateKey(secondDate);
}

function saveTodos() {
  const dataToSave = {
    todos,
    nextTodoId,
  };

  localStorage.setItem(STORAGE_KEY, JSON.stringify(dataToSave));
}

function loadTodos() {
  const savedData = localStorage.getItem(STORAGE_KEY);

  if (!savedData) {
    return;
  }

  try {
    const parsedData = JSON.parse(savedData);
    const loadedTodos = Array.isArray(parsedData.todos) ? parsedData.todos : [];

    todos = loadedTodos.filter(isValidTodo);

    const biggestId = todos.reduce((maxId, todo) => Math.max(maxId, todo.id), 0);
    nextTodoId = Math.max(Number(parsedData.nextTodoId) || 1, biggestId + 1);
  } catch (error) {
    localStorage.removeItem(STORAGE_KEY);
    showError("저장된 데이터를 읽지 못해 초기화했습니다.");
  }
}

function isValidTodo(todo) {
  return (
    todo &&
    Number.isInteger(todo.id) &&
    typeof todo.text === "string" &&
    typeof todo.completed === "boolean" &&
    typeof todo.date === "string"
  );
}

function showError(message) {
  errorMessage.textContent = message;
}

function clearError() {
  errorMessage.textContent = "";
}

function addTodo() {
  const text = todoInput.value.trim();

  if (!text) {
    showError("할 일을 입력해주세요.");
    todoInput.focus();
    return;
  }

  todos.push({
    id: nextTodoId,
    text,
    completed: false,
    date: formatDateKey(selectedDate),
  });

  nextTodoId += 1;
  todoInput.value = "";
  clearError();
  saveAndRender();
  todoInput.focus();
}

function toggleTodo(todoId) {
  todos = todos.map((todo) => {
    if (todo.id !== todoId) {
      return todo;
    }

    return {
      ...todo,
      completed: !todo.completed,
    };
  });

  saveAndRender();
}

function editTodo(todoId) {
  const targetTodo = todos.find((todo) => todo.id === todoId);

  if (!targetTodo) {
    return;
  }

  const changedText = prompt("수정할 내용을 입력해주세요.", targetTodo.text);

  if (changedText === null) {
    return;
  }

  const trimmedText = changedText.trim();

  if (!trimmedText) {
    showError("수정 내용은 비워둘 수 없습니다.");
    return;
  }

  targetTodo.text = trimmedText;
  clearError();
  saveAndRender();
}

function deleteTodo(todoId) {
  todos = todos.filter((todo) => todo.id !== todoId);
  clearError();
  saveAndRender();
}

function getTodosForSelectedDate() {
  const selectedDateKey = formatDateKey(selectedDate);

  return todos.filter((todo) => todo.date === selectedDateKey);
}

function getVisibleTodos() {
  return getTodosForSelectedDate().filter((todo) => {
    if (currentFilter === "active") {
      return !todo.completed;
    }

    if (currentFilter === "completed") {
      return todo.completed;
    }

    return true;
  });
}

function renderSelectedDate() {
  selectedDateText.textContent = formatKoreanDate(selectedDate);
}

function renderWeekView() {
  weekView.replaceChildren();

  const weekEndDate = addDays(weekStartDate, 6);

  weekRangeText.textContent =
    `${formatDateKey(weekStartDate)} ~ ${formatDateKey(weekEndDate)}`;

  for (let offset = 0; offset < 7; offset += 1) {
    const date = addDays(weekStartDate, offset);
    const dateKey = formatDateKey(date);
    const todoCount = todos.filter((todo) => todo.date === dateKey).length;
    const dayButton = document.createElement("button");

    dayButton.type = "button";
    dayButton.className = "week-day";

    dayButton.setAttribute(
      "aria-label",
      `${formatKoreanDate(date)}, 할 일 ${todoCount}개`
    );

    if (isSameDate(date, selectedDate)) {
      dayButton.classList.add("selected");
    }

    if (isSameDate(date, new Date())) {
      dayButton.classList.add("today");
    }

    dayButton.innerHTML = `
      <span class="week-day-name">${DAY_NAMES[date.getDay()]}</span>
      <strong class="week-day-number">${date.getDate()}</strong>
      <span class="week-day-count">${todoCount}개</span>
    `;

    dayButton.addEventListener("click", () => {
      selectDate(date);
    });

    weekView.appendChild(dayButton);
  }
}

function renderTodos() {
  const todosForSelectedDate = getTodosForSelectedDate();
  const visibleTodos = getVisibleTodos();

  const completedCount =
    todosForSelectedDate.filter((todo) => todo.completed).length;

  todoList.replaceChildren();

  todoSummary.textContent =
    `${todosForSelectedDate.length}개 중 ${completedCount}개 완료`;

  emptyMessage.hidden = visibleTodos.length > 0;

  visibleTodos.forEach((todo) => {
    const todoItem = document.createElement("li");
    const todoMain = document.createElement("label");
    const checkbox = document.createElement("input");
    const todoText = document.createElement("span");
    const todoActions = document.createElement("div");
    const editButton = document.createElement("button");
    const deleteButton = document.createElement("button");

    todoItem.className = "todo-item";
    todoMain.className = "todo-main";

    checkbox.className = "todo-checkbox";
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;
    checkbox.setAttribute("aria-label", `${todo.text} 완료 여부`);

    todoText.className = "todo-text";
    todoText.textContent = todo.text;

    todoActions.className = "todo-actions";

    editButton.className = "action-button";
    editButton.type = "button";
    editButton.textContent = "수정";

    deleteButton.className = "action-button delete";
    deleteButton.type = "button";
    deleteButton.textContent = "삭제";

    if (todo.completed) {
      todoText.classList.add("completed");
    }

    checkbox.addEventListener("change", () => toggleTodo(todo.id));
    editButton.addEventListener("click", () => editTodo(todo.id));
    deleteButton.addEventListener("click", () => deleteTodo(todo.id));

    todoMain.append(checkbox, todoText);
    todoActions.append(editButton, deleteButton);
    todoItem.append(todoMain, todoActions);
    todoList.appendChild(todoItem);
  });
}

function renderFilterButtons() {
  filterButtons.forEach((button) => {
    const isActive = button.dataset.filter === currentFilter;

    button.classList.toggle("active", isActive);
  });
}

function renderAll() {
  renderSelectedDate();
  renderWeekView();
  renderFilterButtons();
  renderTodos();
}

function saveAndRender() {
  saveTodos();
  renderAll();
}

function selectDate(date) {
  selectedDate = startOfDay(date);
  weekStartDate = getMonday(selectedDate);
  clearError();
  renderAll();
}

function changeDay(amount) {
  selectDate(addDays(selectedDate, amount));
}

function changeWeek(amount) {
  selectDate(addDays(selectedDate, amount * 7));
}

function changeFilter(filter) {
  currentFilter = filter;
  renderFilterButtons();
  renderTodos();
}

todoForm.addEventListener("submit", (event) => {
  event.preventDefault();
  addTodo();
});

prevDayButton.addEventListener("click", () => changeDay(-1));
nextDayButton.addEventListener("click", () => changeDay(1));

prevWeekButton.addEventListener("click", () => changeWeek(-1));
nextWeekButton.addEventListener("click", () => changeWeek(1));

todayButton.addEventListener("click", () => selectDate(new Date()));

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    changeFilter(button.dataset.filter);
  });
});

loadTodos();
renderAll();