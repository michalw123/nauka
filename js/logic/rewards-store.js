import { childCalendar } from './librus-store.js';
import { RULES, addActivity, dayKey, emptyState, judgeRound, poolOf, settleAwards, topicsPassedOn, walletOf } from './rewards.js';
import { isInWindow } from './test-awards.js';

const PRICE_NOTE = /\s*\((do )?ok\. \d+ zł\)$/;

function keyOf(child) {
  return `skarbonka-${child}`;
}

/** Kalendarz sprawdzianów dziecka (calendar.js z datami z ostatnio pobranego kalendarza Librusa). */
export function calendarOf(child, storage) {
  return childCalendar(storage, child).calendar;
}

/** Wpisy sprzed działów nie mają topicCount – bierzemy liczbę działów przedmiotu z calendar.js. */
function withTopicCounts(state, calendar) {
  const counts = new Map(calendar.map((entry) => [entry.id, entry.topicCount]));
  const activity = state.activity.map((entry) => (entry.topicCount || !counts.get(entry.subjectId) ? entry : { ...entry, topicCount: counts.get(entry.subjectId) }));
  return { ...state, activity };
}

/**
 * Wczytuje skarbonkę dziecka; uzupełnia brakujące pola domyślnymi.
 * Przy okazji przyznaje na stałe zdobyte już raty za sprawdziany (patrz settleAwards).
 */
export function loadRewards(storage, child, calendar = calendarOf(child, storage)) {
  const saved = JSON.parse(storage.getItem(keyOf(child)) ?? 'null');
  const merged = withTopicCounts({ ...emptyState(child), ...(saved ?? {}) }, calendar);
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
 * Zapisuje ukończoną rundę. round: { kind: 'practice' | 'test', correct, total, label, subjectId, topic, topicCount, fast?, activeSeconds?, grade?, stage? }.
 * Przy rundzie zapisuje pulę nauki z tej chwili (poolOf). Zwraca { gained, wallet, round: { counts, percent, reason, fast, pool } }.
 */
export function recordRound(storage, child, round, at = new Date(), calendar = calendarOf(child, storage)) {
  const before = loadRewards(storage, child, calendar);
  const pool = poolOf(calendar, round.subjectId, dayKey(at));
  const entry = { fast: 0, ...round, focus: pool !== null, ...(pool ? { pool } : {}) };
  const after = settleAwards(addActivity(before, { at, ...entry }), calendar, at);
  saveRewards(storage, child, after);
  const wallet = walletOf(after, at, calendar);
  return {
    gained: wallet.balance - walletOf(before, at, calendar).balance,
    wallet,
    round: { ...judgeRound(entry), fast: entry.fast, pool },
  };
}

/**
 * Za co dziś są monety na ekranie przedmiotu: działy zaliczone dziś ({ isWhole, topics })
 * i raty sprawdzianu, jeśli dziś jest jego okno ({ done, steps, coins } albo null).
 */
export function subjectCoins(storage, child, subjectId, today = new Date()) {
  const calendar = calendarOf(child, storage);
  const state = loadRewards(storage, child, calendar);
  const day = dayKey(today);
  const test = walletOf(state, today, calendar).tests.find((item) => item.id === subjectId && isInWindow(item, day));
  return {
    passed: topicsPassedOn(state.activity, subjectId, day),
    test: test ? { done: test.readyDays.filter(Boolean).length, steps: test.steps.length, coins: RULES.testStepCoins } : null,
  };
}
