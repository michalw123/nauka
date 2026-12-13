/**
 * Kopia skarbonki w prywatnym repozytorium GitHub (plik <dziecko>.json).
 * Wpisy (nauka, premie, nagrody) nigdy nie są usuwane, więc łączenie dwóch wersji
 * to suma wpisów; listę nagród bierzemy z nowszej wersji.
 */
import { loadRewards, saveRewards } from './rewards-store.js';
import { awardKey } from './test-awards.js';

const CONFIG_KEY = 'skarbonka-github';
const STATUS_PREFIX = 'skarbonka-sync-';
export const DEFAULT_REPO = 'michalw123/nauka-dane';
export const ROLE_PARENT = 'rodzic';
export const ROLE_CHILD = 'dziecko';
const LINK_PREFIX = '#polacz=';
export const CHANGE_EVENT = 'skarbonka:zmiana';

export function loadSyncConfig(storage) {
  return JSON.parse(storage.getItem(CONFIG_KEY) ?? 'null');
}

export function saveSyncConfig(storage, config) {
  storage.setItem(CONFIG_KEY, JSON.stringify(config));
}

/** Link, którym rodzic raz łączy telefon dziecka z GitHubem. */
export function childLink(pageUrl, token) {
  return `${pageUrl}${LINK_PREFIX}${encodeURIComponent(token)}`;
}

/** Jeśli stronę otwarto linkiem od rodzica, zapisuje token (jako telefon dziecka) i zwraca true. */
export function adoptLinkToken(storage, hash) {
  if (!hash?.startsWith(LINK_PREFIX)) return false;
  const token = decodeURIComponent(hash.slice(LINK_PREFIX.length));
  if (!token) return false;
  if (loadSyncConfig(storage)?.role !== ROLE_PARENT) saveSyncConfig(storage, { repo: DEFAULT_REPO, token, role: ROLE_CHILD });
  return true;
}

export function loadSyncStatus(storage, child) {
  return JSON.parse(storage.getItem(STATUS_PREFIX + child) ?? 'null');
}

function saveSyncStatus(storage, child, status) {
  storage.setItem(STATUS_PREFIX + child, JSON.stringify(status));
}

const KEYS = {
  activity: (entry) => `${entry.at}|${entry.kind}|${entry.correct}|${entry.total}`,
  bonuses: (entry) => `${entry.at}|${entry.coins}|${entry.reason}`,
  redeemed: (entry) => `${entry.at}|${entry.rewardId}`,
  requests: (entry) => `${entry.at}|${entry.rewardId}`,
  rejected: (entry) => entry.at,
  awards: awardKey,
};

function union(first = [], second = [], keyOf) {
  const byKey = new Map();
  for (const entry of [...first, ...second]) byKey.set(keyOf(entry), entry);
  return [...byKey.values()].sort((a, b) => a.at.localeCompare(b.at));
}

/** Raty za sprawdziany: przy dwóch wersjach tej samej raty zostaje wyższa kwota, żeby monety nigdy nie malały. */
function mergeAwards(first = [], second = []) {
  const byKey = new Map();
  for (const award of [...first, ...second]) {
    const key = KEYS.awards(award);
    if (!byKey.has(key) || award.coins > byKey.get(key).coins) byKey.set(key, award);
  }
  return [...byKey.values()].sort((a, b) => a.at.localeCompare(b.at));
}

/** Łączy dwie wersje skarbonki. */
export function mergeStates(local, remote) {
  if (!remote) return local;
  const newerSettings = (remote.settingsAt ?? '') > (local.settingsAt ?? '') ? remote : local;
  return {
    ...local,
    rewards: newerSettings.rewards ?? local.rewards,
    settingsAt: newerSettings.settingsAt ?? local.settingsAt ?? null,
    activity: union(local.activity, remote.activity, KEYS.activity),
    bonuses: union(local.bonuses, remote.bonuses, KEYS.bonuses),
    redeemed: union(local.redeemed, remote.redeemed, KEYS.redeemed),
    requests: union(local.requests, remote.requests, KEYS.requests),
    rejected: union(local.rejected, remote.rejected, KEYS.rejected),
    awards: mergeAwards(local.awards, remote.awards),
  };
}

/** Czy dwie wersje mają te same wpisy i ustawienia (listy tylko rosną, więc wystarczą długości). */
function sameContent(first, second) {
  return ['activity', 'bonuses', 'redeemed', 'requests', 'rejected', 'awards'].every((list) => (first[list] ?? []).length === (second[list] ?? []).length)
    && (first.settingsAt ?? null) === (second.settingsAt ?? null)
    && JSON.stringify(first.rewards) === JSON.stringify(second.rewards);
}

function toBase64(text) {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

function fromBase64(base64) {
  const binary = atob(base64.replace(/\s/g, ''));
  return new TextDecoder().decode(Uint8Array.from(binary, (char) => char.charCodeAt(0)));
}

function errorText(status) {
  if (status === 401) return 'Zły albo wygasły token GitHub.';
  if (status === 403) return 'Token nie ma prawa zapisu do repozytorium.';
  if (status === 404) return 'Nie widzę repozytorium nauka-dane – sprawdź, czy istnieje i czy token ma do niego dostęp.';
  return `GitHub odpowiedział błędem ${status}.`;
}

async function readRemote(config, child, fetchImpl) {
  const url = `https://api.github.com/repos/${config.repo}/contents/${child}.json`;
  const response = await fetchImpl(url, {
    cache: 'no-store',
    headers: { Authorization: `Bearer ${config.token}`, Accept: 'application/vnd.github+json' },
  });
  if (response.status === 404) {
    // Brak pliku to nie błąd, o ile samo repozytorium istnieje.
    const repo = await fetchImpl(`https://api.github.com/repos/${config.repo}`, {
      cache: 'no-store',
      headers: { Authorization: `Bearer ${config.token}`, Accept: 'application/vnd.github+json' },
    });
    if (!repo.ok) throw new Error(errorText(repo.status));
    return { state: null, sha: null };
  }
  if (!response.ok) throw new Error(errorText(response.status));
  const body = await response.json();
  return { state: JSON.parse(fromBase64(body.content)), sha: body.sha };
}

async function writeRemote(config, child, state, sha, fetchImpl) {
  const url = `https://api.github.com/repos/${config.repo}/contents/${child}.json`;
  const response = await fetchImpl(url, {
    method: 'PUT',
    headers: { Authorization: `Bearer ${config.token}`, Accept: 'application/vnd.github+json', 'Content-Type': 'application/json' },
    body: JSON.stringify({
      message: `Skarbonka: ${child}`,
      content: toBase64(`${JSON.stringify(state, null, 1)}\n`),
      ...(sha ? { sha } : {}),
    }),
  });
  return response;
}

const running = new Map();

/**
 * Pobiera wersję z GitHuba, łączy z telefonem i zapisuje wynik w obu miejscach.
 * Zwraca { ok, at, error? }. Bez konfiguracji zwraca { ok: false, error: null }.
 */
export function syncChild(storage, child, fetchImpl = globalThis.fetch?.bind(globalThis)) {
  const config = loadSyncConfig(storage);
  if (!config?.token || !config?.repo || !fetchImpl) return Promise.resolve({ ok: false, error: null });
  // Jedna synchronizacja naraz na dziecko; kolejne czekają na poprzednią.
  const previous = running.get(child) ?? Promise.resolve();
  const next = previous.catch(() => {}).then(() => runSync(storage, child, config, fetchImpl));
  running.set(child, next);
  return next;
}

async function runSync(storage, child, config, fetchImpl) {
  try {
    for (let attempt = 0; attempt < 3; attempt += 1) {
      const remote = await readRemote(config, child, fetchImpl);
      const merged = mergeStates(loadRewards(storage, child), remote.state);
      saveRewards(storage, child, merged);
      if (remote.state && sameContent(remote.state, merged)) {
        break; // GitHub ma już wszystko
      }
      const response = await writeRemote(config, child, merged, remote.sha, fetchImpl);
      if (response.ok) break;
      if (response.status !== 409 && response.status !== 422) throw new Error(errorText(response.status));
      if (attempt === 2) throw new Error('Nie udało się zapisać – spróbuj za chwilę.');
    }
    const status = { ok: true, at: new Date().toISOString() };
    saveSyncStatus(storage, child, status);
    globalThis.dispatchEvent?.(new Event(CHANGE_EVENT));
    return status;
  } catch (error) {
    const previous = loadSyncStatus(storage, child);
    const status = { ok: false, at: previous?.ok ? previous.at : previous?.at ?? null, error: error.message || 'Brak internetu.' };
    if (error instanceof TypeError) status.error = 'Brak internetu – zapiszę, gdy wróci.';
    saveSyncStatus(storage, child, status);
    globalThis.dispatchEvent?.(new Event(CHANGE_EVENT));
    return status;
  }
}
