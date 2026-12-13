/**
 * Monety za naukę. Od RULES.newRulesFrom: coinsPerQuestion za każde pytanie w rundzie z wynikiem od roundMinPercent,
 * najwyżej dayMaxCoins dziennie i weekMaxCoins tygodniowo. Dni wcześniejsze liczone po staremu (LEGACY_RULES),
 * więc zmiana zasad nikomu nie zabiera monet.
 */
import { weekKey } from './days.js';
import { LEGACY_RULES, RULES } from './reward-rules.js';
import { isInWindow, testsOf } from './test-awards.js';

function percentOf(correct, total) {
  return total === 0 ? 0 : Math.round((correct / total) * 100);
}

/** Czy nauka z tego przedmiotu daje monety: gdy dziś jest w oknie jakiegoś sprawdzianu, tylko z przedmiotów z takim sprawdzianem. */
export function isFocusSubject(calendar, subjectId, day, rules = RULES) {
  const open = testsOf(calendar).filter((test) => isInWindow(test, day, rules));
  return open.length === 0 || open.some((test) => test.subjectId === subjectId);
}

/** Dlaczego runda (nie) daje monet za naukę: { counts, percent, reason } – reason: 'accuracy' | 'focus' | null. */
export function judgeRound(entry, rules = RULES) {
  const percent = percentOf(entry.correct, entry.total);
  let reason = null;
  if (entry.focus === false) reason = 'focus';
  else if (percent < rules.roundMinPercent) reason = 'accuracy';
  return { counts: reason === null, percent, reason };
}

/** Stara zasada: runda liczy się od roundMinAnswers pytań. */
function countsLegacy(entry, rules) {
  return judgeRound(entry, rules).counts && entry.total >= LEGACY_RULES.roundMinAnswers;
}

function isLegacyDay(day, rules) {
  return day < rules.newRulesFrom;
}

/** Monety za jeden dzień po nowemu, przed limitem tygodnia (suma zaokrąglona w dół). */
function dayCoins(rounds, rules) {
  const questions = rounds.filter((entry) => judgeRound(entry, rules).counts).reduce((total, entry) => total + entry.total, 0);
  return Math.min(rules.dayMaxCoins, Math.floor(questions * rules.coinsPerQuestion));
}

function groupByDay(activity) {
  const days = new Map();
  for (const entry of activity) days.set(entry.day, [...(days.get(entry.day) ?? []), entry]);
  return [...days].map(([day, rounds]) => ({ day, rounds })).sort((a, b) => a.day.localeCompare(b.day));
}

/** Monety za naukę (od najstarszych): [{ day, coins, reason, kind: 'day' }]. */
export function learningEarnings(activity, rules = RULES) {
  const earnings = [];
  const weekCoins = new Map();
  const legacyDays = new Map();
  for (const { day, rounds } of groupByDay(activity)) {
    const week = weekKey(day);
    let coins;
    if (isLegacyDay(day, rules)) {
      const isCounted = rounds.some((entry) => countsLegacy(entry, rules));
      if (isCounted) legacyDays.set(week, (legacyDays.get(week) ?? 0) + 1);
      coins = isCounted && legacyDays.get(week) <= LEGACY_RULES.weekMaxDays ? LEGACY_RULES.dayCoins : 0;
    } else {
      coins = Math.min(dayCoins(rounds, rules), rules.weekMaxCoins - (weekCoins.get(week) ?? 0));
    }
    weekCoins.set(week, (weekCoins.get(week) ?? 0) + coins);
    if (coins > 0) earnings.push({ day, coins, reason: isLegacyDay(day, rules) ? 'Dzień nauki' : 'Nauka', kind: 'day' });
  }
  return earnings;
}

/** Podsumowanie dni (od najstarszych) dla rodzica: rundy, odpowiedzi, celność, czy dzień dał monety za naukę, najlepszy test. */
export function summarizeDays(activity, rules = RULES) {
  const paid = new Set(learningEarnings(activity, rules).map((entry) => entry.day));
  return groupByDay(activity).map(({ day, rounds }) => {
    const sum = (pick) => rounds.reduce((total, entry) => total + pick(entry), 0);
    const tests = rounds.filter((entry) => entry.kind === 'test' && entry.total >= rules.testMinAnswers);
    const correct = sum((entry) => entry.correct);
    const total = sum((entry) => entry.total);
    return {
      day,
      rounds: rounds.length,
      correct,
      total,
      fast: sum((entry) => entry.fast ?? 0),
      percent: percentOf(correct, total),
      isLearningDay: paid.has(day),
      bestTestPercent: tests.length === 0 ? null : Math.max(...tests.map((entry) => percentOf(entry.correct, entry.total))),
    };
  });
}
