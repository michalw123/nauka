/** Ostatnio pobrany kalendarz z Librusa, zapisany w telefonie (działa też bez internetu). */
import { CALENDAR } from '../data/calendar.js';
import { applyLibrus } from './librus-calendar.js';

const STORAGE_KEY = 'nauka-kalendarz';

/** Sprawdzony plik kalendarza (patrz parseCalendarFile) albo null. */
export function loadLibrusFile(storage) {
  return JSON.parse(storage.getItem(STORAGE_KEY) ?? 'null');
}

/** file: wynik parseCalendarFile albo null (brak pliku – apka działa na samym calendar.js). */
export function saveLibrusFile(storage, file) {
  storage.setItem(STORAGE_KEY, JSON.stringify(file));
}

/** Kalendarz dziecka z datami z Librusa i wpisy bez testu w apce: { calendar, notices } (patrz applyLibrus). */
export function childCalendar(storage, child, today = new Date()) {
  const entries = loadLibrusFile(storage)?.children?.[child] ?? [];
  return applyLibrus(CALENDAR[child] ?? [], entries, today);
}
