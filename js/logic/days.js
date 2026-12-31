/** Dni jako 'RRRR-MM-DD' w czasie lokalnym. */

function pad(number) {
  return String(number).padStart(2, '0');
}

function toDate(day) {
  const [year, month, date] = day.split('-').map(Number);
  return new Date(year, month - 1, date);
}

/** Data lokalna jako 'RRRR-MM-DD'. */
export function dayKey(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** Dzień przesunięty o count dni (może być ujemne). */
export function addDays(day, count) {
  const date = toDate(day);
  date.setDate(date.getDate() + count);
  return dayKey(date);
}

/** Poniedziałek tygodnia, do którego należy dzień 'RRRR-MM-DD'. */
export function weekKey(day) {
  const sinceMonday = (toDate(day).getDay() + 6) % 7;
  return addDays(day, -sinceMonday);
}

/** Sobota albo niedziela. */
export function isWeekend(day) {
  return [0, 6].includes(toDate(day).getDay());
}
