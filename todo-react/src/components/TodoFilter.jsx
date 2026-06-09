const FILTERS = [
  { value: "all", label: "전체" },
  { value: "active", label: "진행 중" },
  { value: "completed", label: "완료" },
];

function TodoFilter({ currentFilter, onChange }) {
  return (
    <nav
      className="my-[13px] mb-5 grid grid-cols-3 gap-[7px]"
      aria-label="Todo 상태 필터"
    >
      {FILTERS.map((filter) => {
        const isActive = filter.value === currentFilter;

        return (
          <button
            key={filter.value}
            className={`rounded-[10px] px-2 py-[9px] transition hover:-translate-y-px ${
              isActive
                ? "bg-[#672be0] text-white"
                : "bg-[#f1f0f4] text-[#777283]"
            }`}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(filter.value)}
          >
            {filter.label}
          </button>
        );
      })}
    </nav>
  );
}

export default TodoFilter;