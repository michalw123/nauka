/** Pobieranie kalendarz.json z nauka-dane – tylko odczyt, tym samym tokenem co skarbonka. */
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

/**
 * Pobiera kalendarz i zapisuje go w telefonie. Zwraca true, gdy coś się zmieniło.
 * Brak pliku albo plik w nieznanej wersji → apka wraca do samego calendar.js.
 * Bez tokenu, bez internetu albo przy błędzie GitHuba zostaje ostatnio pobrana wersja.
 */
export async function refreshLibrusFile(storage, fetchImpl = globalThis.fetch?.bind(globalThis)) {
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
  const file = response.status === 404 ? null : await readFile(response);
  if (JSON.stringify(file) === JSON.stringify(loadLibrusFile(storage))) return false;
  saveLibrusFile(storage, file);
  return true;
}
