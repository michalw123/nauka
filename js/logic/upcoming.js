import { dayKey } from './rewards.js';

const WEEKDAYS = ['w niedzielę', 'w poniedziałek', 'we wtorek', 'w środę', 'w czwartek', 'w piątek', 'w sobotę'];
const DAY_MS = 24 * 60 * 60 * 1000;

function toDate(day) {
  const [year, month, date] = day.split('-').map(Number);
  return new Date(year, month - 1, date);
}

/**
 * Dzieli przedmioty na nadchodzące (sprawdzian dziś lub później, od najbliższego) i te już za nami.
 * Przedmiot bez testDate ('RRRR-MM-DD') trafia do „za nami”.
 */
export function splitByTestDate(subjects, today = new Date()) {
  const todayKey = dayKey(today);
  const upcoming = subjects
    .filter((subject) => subject.testDate && subject.testDate >= todayKey)
    .sort((a, b) => a.testDate.localeCompare(b.testDate));
  const past = subjects.filter((subject) => !upcoming.includes(subject));
  return { upcoming, past };
}

/** Kiedy jest sprawdzian, np. „jutro · 14.12” albo „w czwartek · 17.12”. */
export function testDayLabel(testDate, today = new Date()) {
  const date = toDate(testDate);
  const daysLeft = Math.round((date - toDate(dayKey(today))) / DAY_MS);
  const short = `${date.getDate()}.${String(date.getMonth() + 1).padStart(2, '0')}`;
  if (daysLeft === 0) return `dzisiaj · ${short}`;
  if (daysLeft === 1) return `jutro · ${short}`;
  if (daysLeft > 1 && daysLeft < 7) return `${WEEKDAYS[date.getDay()]} · ${short}`;
  return short;
}
