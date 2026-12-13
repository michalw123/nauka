/**
 * Kalendarz z Librusa (plik kalendarz.json w nauka-dane, pisze go skrypt Hermesa; apka tylko czyta).
 * Format: E:\OBSY_MW\Projekty\Nauka\Kontrakt kalendarz.json.md.
 */
import { normalizeText } from './normalize-text.js';
import { dayKey } from './rewards.js';

export const CALENDAR_FILE_VERSION = 1;
// Tylko te rodzaje dzielą pulę monet i zawężają monety do nauki do nich (decyzja Michała, 13.12.2026).
const COIN_KINDS = ['sprawdzian', 'test'];
const DEADLINE_KIND = 'praca';
const DAY_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

function isValidEntry(entry) {
  return typeof entry?.id === 'string'
    && DAY_PATTERN.test(entry.date ?? '')
    && typeof entry.kind === 'string'
    && typeof entry.subject === 'string'
    && typeof entry.scope === 'string';
}

/**
 * Sprawdza zawartość kalendarz.json. Zwraca { updatedAt, children: { <dziecko>: [wpis…] } }
 * albo null, gdy to nie jest plik w znanej wersji. Wpisy w złym kształcie są pomijane.
 */
export function parseCalendarFile(data) {
  if (data?.version !== CALENDAR_FILE_VERSION || typeof data.children !== 'object' || data.children === null) return null;
  const children = Object.fromEntries(Object.entries(data.children)
    .filter(([, entries]) => Array.isArray(entries))
    .map(([child, entries]) => [child, entries.filter(isValidEntry)]));
  return { updatedAt: typeof data.updatedAt === 'string' ? data.updatedAt : null, children };
}

/** Czy wpis z Librusa dotyczy przedmiotu z apki: ten sam przedmiot i jedno ze słów kluczowych w zakresie. */
function matchesSubject(calendarEntry, librusEntry) {
  const rule = calendarEntry.librus;
  if (!rule) return false;
  // Librus bywa zapisany z podkreślnikiem zamiast spacji, np. „Powtórzenie do egzaminu_procenty”.
  const scope = normalizeText(librusEntry.scope.replace(/_/g, ' '));
  return normalizeText(rule.subject) === normalizeText(librusEntry.subject)
    && rule.keywords.some((keyword) => scope.includes(normalizeText(keyword)));
}

function noticeOf(entry, status, subject) {
  return {
    id: entry.id,
    date: entry.date,
    kindLabel: entry.kindLabel || entry.kind,
    subject: entry.subject,
    scope: entry.scope,
    status,
    ...(subject ? { subjectId: subject.id } : {}),
  };
}

/** Najpierw wpisy od dziś (od najbliższego), potem minione (od najnowszego). */
function byNearest(entries, todayKey) {
  const coming = entries.filter((entry) => entry.date >= todayKey).sort((a, b) => a.date.localeCompare(b.date));
  const past = entries.filter((entry) => entry.date < todayKey).sort((a, b) => b.date.localeCompare(a.date));
  return [...coming, ...past];
}

/**
 * Łączy kalendarz apki (calendar.js) z wpisami z Librusa.
 * Sprawdzian albo test dopasowany do przedmiotu ustawia jego testDate (najbliższy od dziś, inaczej ostatni miniony) –
 * data z Librusa ma pierwszeństwo. Pozostałe wpisy od dziś to notices: { id, date, kindLabel, subject, scope, status, subjectId? },
 * status: 'practice' (np. kartkówka, w apce jest test do poćwiczenia), 'missing' (brak testu), 'deadline' (termin pracy).
 */
export function applyLibrus(calendar, entries, today = new Date()) {
  const todayKey = dayKey(today);
  const testDates = new Map();
  const notices = [];
  for (const entry of byNearest(entries, todayKey)) {
    const subject = calendar.find((item) => matchesSubject(item, entry));
    const isCoinTest = subject && COIN_KINDS.includes(entry.kind) && !testDates.has(subject.id);
    if (isCoinTest) {
      testDates.set(subject.id, entry.date);
      continue;
    }
    if (entry.date < todayKey) continue;
    if (entry.kind === DEADLINE_KIND) notices.push(noticeOf(entry, 'deadline', subject));
    else notices.push(noticeOf(entry, subject ? 'practice' : 'missing', subject));
  }
  return {
    calendar: calendar.map((item) => (testDates.has(item.id) ? { ...item, testDate: testDates.get(item.id) } : item)),
    notices,
  };
}
