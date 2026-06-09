export const DAY_NAMES = [
  "일",
  "월",
  "화",
  "수",
  "목",
  "금",
  "토",
];

export function startOfDay(date) {
  const copiedDate = new Date(date);

  copiedDate.setHours(0, 0, 0, 0);

  return copiedDate;
}

export function addDays(date, amount) {
  const copiedDate = new Date(date);

  copiedDate.setDate(copiedDate.getDate() + amount);

  return startOfDay(copiedDate);
}

export function getMonday(date) {
  const copiedDate = startOfDay(date);
  const day = copiedDate.getDay();

  const distanceFromMonday =
    day === 0
      ? 6
      : day - 1;

  return addDays(copiedDate, -distanceFromMonday);
}

function padNumber(number) {
  return String(number).padStart(2, "0");
}

export function formatDateKey(date) {
  const year = date.getFullYear();
  const month = padNumber(date.getMonth() + 1);
  const day = padNumber(date.getDate());

  return `${year}-${month}-${day}`;
}

export function formatKoreanDate(date) {
  return `${date.getFullYear()}년 ${
    date.getMonth() + 1
  }월 ${date.getDate()}일 (${
    DAY_NAMES[date.getDay()]
  })`;
}

export function isSameDate(firstDate, secondDate) {
  return formatDateKey(firstDate) === formatDateKey(secondDate);
}

export function parseStoredDate(value) {
  if (!value) {
    return null;
  }

  const parsedDate = new Date(`${value}T00:00:00`);

  if (Number.isNaN(parsedDate.getTime())) {
    return null;
  }

  return startOfDay(parsedDate);
}