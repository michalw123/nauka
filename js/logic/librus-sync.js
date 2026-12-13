/** Pobieranie kalendarz.json z nauka-dane – tylko odczyt, tym samym tokenem co skarbonka. */
import { dayKey } from './days.js';
import { parseCalendarFile } from './librus-calendar.js';
import { loadLibrusFile, saveLibrusFile } from './librus-store.js';
import { loadSyncConfig } from './rewards-sync.js';

const FILE_PATH = 'kalendarz.json';

async function readFile(response) {
  try {
    return parseCalendarFile(await response.json());
  } catch (error) {
    if (error instanceof SyntaxError) return null; // zepsuty JSON traktujemy jak brak pliku
    throw error;
  }
}

/** Dopisuje do wpisów seenOn: dzień, w którym ten telefon pierwszy raz zobaczył wpis (reguła spóźnionych materiałów). */
function withSeenOn(file, previous, today) {
  if (!file) return null;
  const seen = new Map(Object.values(previous?.children ?? {}).flat().map((entry) => [entry.id, entry.seenOn]));
  const children = Object.fromEntries(Object.entries(file.children)
    .map(([child, entries]) => [child, entries.map((entry) => ({ ...entry, seenOn: seen.get(entry.id) ?? dayKey(today) }))]));
  return { ...file, children };
}

/**
 * Pobiera kalendarz i zapisuje go w telefonie. Zwraca true, gdy coś się zmieniło.
 * Brak pliku albo plik w nieznanej wersji → apka wraca do samego calendar.js.
 * Bez tokenu, bez internetu albo przy błędzie GitHuba zostaje ostatnio pobrana wersja.
 */
export async function refreshLibrusFile(storage, fetchImpl = globalThis.fetch?.bind(globalThis), today = new Date()) {
  const config = loadSyncConfig(storage);
  if (!config?.token || !config?.repo || !fetchImpl) return false;
  let response;
  try {
    response = await fetchImpl(`https://api.github.com/repos/${config.repo}/contents/${FILE_PATH}`, {
      cache: 'no-store',
      headers: { Authorization: `Bearer ${config.token}`, Accept: 'application/vnd.github.raw+json' },
    });
  } catch (error) {
    if (error instanceof TypeError) return false; // brak internetu
    throw error;
  }
  if (response.status !== 404 && !response.ok) return false;
  const previous = loadLibrusFile(storage);
  const file = withSeenOn(response.status === 404 ? null : await readFile(response), previous, today);
  if (JSON.stringify(file) === JSON.stringify(previous)) return false;
  saveLibrusFile(storage, file);
  return true;
}
