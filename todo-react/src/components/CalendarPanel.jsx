import {
  DAY_NAMES,
  addDays,
  formatDateKey,
  formatKoreanDate,
  isSameDate,
} from "../utils/date.js";

function CalendarPanel({
  selectedDate,
  weekStartDate,
  todos,
  onSelectDate,
  onChangeDay,
  onChangeWeek,
  onMoveToday,
}) {
  const weekEndDate = addDays(weekStartDate, 6);
  const today = new Date();

  return (
    <section
      className="mb-[18px] rounded-2xl bg-[#f1ecff] p-[14px]"
      aria-label="날짜 선택 영역"
    >
      <div className="flex items-center justify-between">
        <button
          className="h-[38px] w-[38px] rounded-[10px] bg-white text-[#672be0] transition hover:-translate-y-px"
          type="button"
          aria-label="이전 주"
          onClick={() => onChangeWeek(-1)}
        >
          ◀
        </button>

        <div className="grid gap-[3px] text-center">
          <span className="text-[11px] text-[#777283]">
            선택한 주
          </span>

          <strong className="text-sm text-[#4f1eb4]">
            {formatDateKey(weekStartDate)} ~{" "}
            {formatDateKey(weekEndDate)}
          </strong>
        </div>

        <button
          className="h-[38px] w-[38px] rounded-[10px] bg-white text-[#672be0] transition hover:-translate-y-px"
          type="button"
          aria-label="다음 주"
          onClick={() => onChangeWeek(1)}
        >
          ▶
        </button>
      </div>

      <div
        className="my-[14px] grid grid-cols-7 gap-[7px]"
        aria-label="주간 날짜 목록"
      >
        {Array.from({ length: 7 }, (_, offset) => {
          const date = addDays(weekStartDate, offset);
          const dateKey = formatDateKey(date);

          const todoCount = todos.filter(
            (todo) => todo.date === dateKey,
          ).length;

          const isSelected = isSameDate(date, selectedDate);
          const isToday = isSameDate(date, today);

          let dayButtonClass =
            "grid min-w-0 gap-1 rounded-xl border-2 px-1 py-[9px] text-center transition hover:bg-white";

          if (isSelected) {
            dayButtonClass += " bg-[#672be0] text-white";
          } else {
            dayButtonClass += " bg-white/70 text-[#24212c]";
          }

          if (isToday) {
            dayButtonClass += isSelected
              ? " border-[#4f1eb4]"
              : " border-[#672be0]";
          } else {
            dayButtonClass += " border-transparent";
          }

          return (
            <button
              key={dateKey}
              className={dayButtonClass}
              type="button"
              aria-label={`${formatKoreanDate(date)}, 할 일 ${todoCount}개`}
              aria-pressed={isSelected}
              onClick={() => onSelectDate(date)}
            >
              <span className="text-[11px]">
                {DAY_NAMES[date.getDay()]}
              </span>

              <strong className="text-[17px] font-bold">
                {date.getDate()}
              </strong>

              <span
                className={`text-[11px] ${
                  isSelected
                    ? "text-[#eee7ff]"
                    : "text-[#777283]"
                }`}
              >
                {todoCount}개
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex items-center justify-between gap-[10px]">
        <button
          className="rounded-[10px] bg-white px-[11px] py-[9px] text-xs text-[#4f1eb4] transition hover:-translate-y-px"
          type="button"
          onClick={() => onChangeDay(-1)}
        >
          이전 날짜
        </button>

        <div className="grid gap-[3px] text-center">
          <span className="text-[11px] text-[#777283]">
            선택한 날짜
          </span>

          <strong className="text-sm text-[#4f1eb4]">
            {formatKoreanDate(selectedDate)}
          </strong>
        </div>

        <button
          className="rounded-[10px] bg-white px-[11px] py-[9px] text-xs text-[#4f1eb4] transition hover:-translate-y-px"
          type="button"
          onClick={() => onChangeDay(1)}
        >
          다음 날짜
        </button>
      </div>

      <button
        className="mx-auto mt-[10px] block rounded-[10px] bg-white px-[11px] py-[9px] text-xs text-[#4f1eb4] transition hover:-translate-y-px"
        type="button"
        onClick={onMoveToday}
      >
        오늘로 이동
      </button>
    </section>
  );
}

export default CalendarPanel;