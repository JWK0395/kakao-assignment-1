import TodoItem from "./TodoItem.jsx";

function TodoList({
  todos,
  completedCount,
  totalCount,
  onToggle,
  onEdit,
  onDelete,
}) {
  return (
    <section aria-labelledby="todo-list-title">
      <div className="mb-2 flex items-center justify-between gap-3">
        <h2
          id="todo-list-title"
          className="m-0 text-[17px] font-bold"
        >
          할 일 목록
        </h2>

        <p className="m-0 text-xs text-[#777283]">
          {totalCount}개 중 {completedCount}개 완료
        </p>
      </div>

      {todos.length > 0 ? (
        <ul className="m-0 grid list-none gap-2 p-0">
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={onToggle}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </ul>
      ) : (
        <p className="my-[18px] mb-1 text-center text-sm text-[#777283]">
          표시할 할 일이 없습니다.
        </p>
      )}
    </section>
  );
}

export default TodoList;