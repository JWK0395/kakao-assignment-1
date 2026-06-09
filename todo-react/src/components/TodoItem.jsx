import { useState } from "react";

function TodoItem({
  todo,
  onToggle,
  onEdit,
  onDelete,
}) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(todo.text);
  const [editError, setEditError] = useState("");

  function startEditing() {
    setEditedText(todo.text);
    setEditError("");
    setIsEditing(true);
  }

  function cancelEditing() {
    setEditedText(todo.text);
    setEditError("");
    setIsEditing(false);
  }

  function saveEditedTodo(event) {
    event.preventDefault();

    const trimmedText = editedText.trim();

    if (!trimmedText) {
      setEditError("수정 내용은 비워둘 수 없습니다.");
      return;
    }

    onEdit(todo.id, trimmedText);
    setEditError("");
    setIsEditing(false);
  }

  function handleEditKeyDown(event) {
    if (event.key === "Escape") {
      cancelEditing();
    }
  }

  return (
    <li className="rounded-xl border border-[#e8e5ee] p-[11px]">
      {isEditing ? (
        <form
          className="flex flex-col gap-2"
          onSubmit={saveEditedTodo}
        >
          <label
            className="sr-only"
            htmlFor={`editTodo-${todo.id}`}
          >
            할 일 수정
          </label>

          <div className="flex gap-2">
            <input
              id={`editTodo-${todo.id}`}
              className="min-w-0 flex-1 rounded-lg border border-[#e8e5ee] px-3 py-2 outline-none focus:border-[#672be0] focus:ring-3 focus:ring-[#672be0]/15"
              type="text"
              maxLength="80"
              value={editedText}
              autoFocus
              onChange={(event) => {
                setEditedText(event.target.value);

                if (editError) {
                  setEditError("");
                }
              }}
              onKeyDown={handleEditKeyDown}
            />

            <button
              className="rounded-lg bg-[#672be0] px-[9px] py-[7px] text-xs text-white transition hover:-translate-y-px hover:bg-[#4f1eb4]"
              type="submit"
            >
              저장
            </button>

            <button
              className="rounded-lg bg-[#f1f0f4] px-[9px] py-[7px] text-xs text-[#4f1eb4] transition hover:-translate-y-px"
              type="button"
              onClick={cancelEditing}
            >
              취소
            </button>
          </div>

          {editError && (
            <p
              className="m-0 text-xs text-[#c53d53]"
              aria-live="polite"
            >
              {editError}
            </p>
          )}
        </form>
      ) : (
        <div className="flex items-center justify-between gap-[10px]">
          <label className="flex min-w-0 items-center gap-[9px]">
            <input
              className="h-[17px] w-[17px] accent-[#672be0]"
              type="checkbox"
              checked={todo.completed}
              aria-label={`${todo.text} 완료 여부`}
              onChange={() => onToggle(todo.id)}
            />

            <span
              className={`[overflow-wrap:anywhere] ${
                todo.completed
                  ? "text-[#a39eaa] line-through"
                  : ""
              }`}
            >
              {todo.text}
            </span>
          </label>

          <div className="flex shrink-0 items-center gap-[5px]">
            <button
              className="rounded-lg bg-[#f1ecff] px-[9px] py-[7px] text-xs text-[#4f1eb4] transition hover:-translate-y-px"
              type="button"
              onClick={startEditing}
            >
              수정
            </button>

            <button
              className="rounded-lg bg-[#fff0f2] px-[9px] py-[7px] text-xs text-[#c53d53] transition hover:-translate-y-px"
              type="button"
              onClick={() => onDelete(todo.id)}
            >
              삭제
            </button>
          </div>
        </div>
      )}
    </li>
  );
}

export default TodoItem;