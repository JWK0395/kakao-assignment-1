const DAY_NAMES = ["일", "월", "화", "수", "목", "금", "토"];

function startOfDay(date: Date) {
  const copiedDate = new Date(date);
  copiedDate.setHours(0, 0, 0, 0);
  return copiedDate;
}

export function addDays(date: Date, amount: number) {
  const copiedDate = new Date(date);
  copiedDate.setDate(copiedDate.getDate() + amount);
  return startOfDay(copiedDate);
}

export function getMonday(date: Date) {
  const copiedDate = startOfDay(date);
  const day = copiedDate.getDay();
  const difference = day === 0 ? 6 : day - 1;
  return addDays(copiedDate, -difference);
}

export function toDateKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export function parseDateKey(value?: string) {
  if (!value || !/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return null;
  }

  const parsedDate = new Date(`${value}T00:00:00`);

  if (Number.isNaN(parsedDate.getTime()) || toDateKey(parsedDate) !== value) {
    return null;
  }

  return startOfDay(parsedDate);
}

export function formatKoreanDate(date: Date) {
  return `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일 (${DAY_NAMES[date.getDay()]})`;
}

export function getDayName(date: Date) {
  return DAY_NAMES[date.getDay()];
}
