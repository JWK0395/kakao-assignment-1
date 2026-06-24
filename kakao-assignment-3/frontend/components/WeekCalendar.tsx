import Link from "next/link";

import { addDays, formatKoreanDate, getDayName, getMonday, toDateKey } from "@/lib/date";
import { buildTodoListUrl } from "@/lib/todo-url";
import type { Todo, TodoQuery } from "@/lib/types";

interface WeekCalendarProps {
  selectedDate: Date;
  todos: Todo[];
  query: TodoQuery;
}

export default function WeekCalendar({
  selectedDate,
  todos,
  query,
}: WeekCalendarProps) {
  const weekStart = getMonday(selectedDate);
  const weekEnd = addDays(weekStart, 6);
  const selectedDateKey = toDateKey(selectedDate);
  const todayKey = toDateKey(new Date());

  function dateUrl(date: Date) {
    return buildTodoListUrl({ ...query, date: toDateKey(date) });
  }

  return (
    <section className="rounded-3xl bg-violet-50 p-4" aria-label="날짜 선택">
      <div className="flex items-center justify-between gap-3">
        <Link
          className="calendar-arrow"
          href={dateUrl(addDays(selectedDate, -7))}
          aria-label="이전 주"
        >
          ←
        </Link>

        <div className="text-center">
          <p className="text-xs text-slate-500">선택한 주</p>
          <p className="mt-1 text-sm font-bold text-violet-800">
            {toDateKey(weekStart)} ~ {toDateKey(weekEnd)}
          </p>
        </div>

        <Link
          className="calendar-arrow"
          href={dateUrl(addDays(selectedDate, 7))}
          aria-label="다음 주"
        >
          →
        </Link>
      </div>

      <div className="mt-4 grid grid-cols-7 gap-2">
        {Array.from({ length: 7 }, (_, index) => {
          const date = addDays(weekStart, index);
          const dateKey = toDateKey(date);
          const todoCount = todos.filter((todo) => todo.date === dateKey).length;
          const selected = dateKey === selectedDateKey;
          const today = dateKey === todayKey;

          return (
            <Link
              key={dateKey}
              href={dateUrl(date)}
              className={`calendar-day ${selected ? "calendar-day-selected" : ""} ${today ? "calendar-day-today" : ""}`}
              aria-current={selected ? "date" : undefined}
              aria-label={`${formatKoreanDate(date)}, 할 일 ${todoCount}개`}
            >
              <span className="text-[11px]">{getDayName(date)}</span>
              <strong className="text-lg">{date.getDate()}</strong>
              <span className="text-[11px] opacity-75">{todoCount}개</span>
            </Link>
          );
        })}
      </div>

      <div className="mt-4 grid grid-cols-[1fr_auto_1fr] items-center gap-2">
        <Link className="date-move-button justify-self-start" href={dateUrl(addDays(selectedDate, -1))}>
          이전 날짜
        </Link>

        <div className="text-center">
          <p className="text-[11px] text-slate-500">선택한 날짜</p>
          <p className="mt-1 text-sm font-bold text-violet-800">
            {formatKoreanDate(selectedDate)}
          </p>
        </div>

        <Link className="date-move-button justify-self-end" href={dateUrl(addDays(selectedDate, 1))}>
          다음 날짜
        </Link>
      </div>

      <div className="mt-3 text-center">
        <Link className="date-move-button inline-flex" href={dateUrl(new Date())}>
          오늘로 이동
        </Link>
      </div>
    </section>
  );
}
