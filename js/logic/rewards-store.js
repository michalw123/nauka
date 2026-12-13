import { childCalendar } from './librus-store.js';
import { addActivity, dayKey, emptyState, isFocusSubject, judgeRound, settleAwards, walletOf } from './rewards.js';

const PRICE_NOTE = /\s*\((do )?ok\. \d+ zł\)$/;

function keyOf(child) {
  return `skarbonka-${child}`;
}

/** Kalendarz sprawdzianów dziecka (calendar.js z datami z ostatnio pobranego kalendarza Librusa). */
export function calendarOf(child, storage) {
  return childCalendar(storage, child).calendar;
}

/**
 * Wczytuje skarbonkę dziecka; uzupełnia brakujące pola domyślnymi.
 * Przy okazji przyznaje na stałe zdobyte już raty za sprawdziany (patrz settleAwards).
 */
export function loadRewards(storage, child, calendar = calendarOf(child, storage)) {
  const saved = JSON.parse(storage.getItem(keyOf(child)) ?? 'null');
  const merged = { ...emptyState(child), ...(saved ?? {}) };
  const state = settleAwards(merged, calendar);
  if (state !== merged) storage.setItem(keyOf(child), JSON.stringify(state));
  // Starsze zapisy miały w nazwach nagród kwoty w złotych – nie pokazujemy ich.
  return { ...state, rewards: state.rewards.map((reward) => ({ ...reward, name: reward.name.replace(PRICE_NOTE, '') })) };
}

export function saveRewards(storage, child, state) {
  storage.setItem(keyOf(child), JSON.stringify(state));
}

/** Stan skarbonki dziecka na dziś, z jego kalendarzem sprawdzianów. */
export function loadWallet(storage, child, today = new Date()) {
  return walletOf(loadRewards(storage, child), today, calendarOf(child, storage));
}

/**
 * Zapisuje ukończoną rundę. round: { kind: 'practice' | 'test', correct, total, label, subjectId, fast? }.
 * Zwraca { gained, wallet, round: { counts, percent, reason, fast } }.
 */
export function recordRound(storage, child, round, at = new Date(), calendar = calendarOf(child, storage)) {
  const before = loadRewards(storage, child, calendar);
  const entry = { fast: 0, ...round, focus: isFocusSubject(calendar, round.subjectId, dayKey(at)) };
  const after = settleAwards(addActivity(before, { at, ...entry }), calendar, at);
  saveRewards(storage, child, after);
  const wallet = walletOf(after, at, calendar);
  return {
    gained: wallet.balance - walletOf(before, at, calendar).balance,
    wallet,
    round: { ...judgeRound(entry), fast: entry.fast },
  };
}
