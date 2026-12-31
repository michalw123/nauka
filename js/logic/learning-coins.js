/**
 * Monety za naukę – za działy zaliczone dziś. Od RULES.newRulesFrom: ukończona runda z działu na topicMinPercent
 * daje dayMaxCoins / liczba działów przedmiotu; mieszanka albo test na topicMinPercent = wszystkie działy.
 * Pule: każdy przedmiot ze sprawdzianem w oknie ma własną pulę (dayMaxCoins dziennie, weekMaxCoins tygodniowo);
 * gdy dziś nie ma sprawdzianu w oknie – jedna pula ogólna. Wszystkie pule razem od totalCapFrom:
 * dayTotalMaxCoins / weekTotalMaxCoins. Dzień sprzed newRulesFrom dostaje więcej
 * z dwóch zasad (stare: LEGACY_RULES), więc zmiana zasad nikomu nie zabiera monet.
 * Wpis aktywności: { topic, topicCount, pool } – id działu albo 'mix' / 'test' / 'mistakes', liczba działów przedmiotu
 * i pula z chwili rundy (patrz poolOf; zapisana, żeby późniejsza zmiana kalendarza nie zmieniała zarobionych monet).
 */
import { ALL_TOPICS, MISTAKES } from './build-session.js';
import { weekKey } from './days.js';
import { LEGACY_RULES, RULES } from './reward-rules.js';
import { isInWindow, testsOf } from './test-awards.js';

const WHOLE_SUBJECT_TOPICS = ['mix', 'test'];
const OLD_ENTRY_TOPIC = '?'; // wpisy sprzed działów: jeden dział swojego przedmiotu
const ROUNDING_SLACK = 1e-9; // 3 × 25/3 ma dać 25, nie 24,999…

function percentOf(correct, total) {
  return total === 0 ? 0 : Math.round((correct / total) * 100);
}

export const GENERAL_POOL = 'general';

/** Przedmioty, które danego dnia mają sprawdzian w oknie. */
export function subjectsInWindow(calendar, day, rules = RULES) {
  return new Set(testsOf(calendar).filter((test) => isInWindow(test, day, rules)).map((test) => test.subjectId));
}

/**
 * Pula nauki dla rundy: przedmiot ze sprawdzianem w oknie → jego pula ('test:<id>'),
 * żadnego sprawdzianu w oknie → pula ogólna, inny przedmiot w czasie sprawdzianów → null (skupienie).
 */
export function poolOf(calendar, subjectId, day, rules = RULES) {
  const open = subjectsInWindow(calendar, day, rules);
  if (open.size === 0) return GENERAL_POOL;
  return open.has(subjectId) ? `test:${subjectId}` : null;
}

/** Czy nauka z tego przedmiotu daje monety: gdy dziś jest w oknie jakiegoś sprawdzianu, tylko z przedmiotów z takim sprawdzianem. */
export function isFocusSubject(calendar, subjectId, day, rules = RULES) {
  return poolOf(calendar, subjectId, day, rules) !== null;
}

/** Pula wpisu; starsze wpisy bez pool i każdy dzień sprzed newRulesFrom (wtedy pul nie było) – pula ogólna. */
function poolOfEntry(entry, rules) {
  if (entry.focus === false) return null;
  return entry.day < rules.newRulesFrom ? GENERAL_POOL : entry.pool ?? GENERAL_POOL;
}

/** Dział rundy do monet: test → 'test', „Wszystko po trochu” → 'mix', „Powtórz moje błędy” → 'mistakes', inaczej id działu. */
export function roundTopicOf(session) {
  if (session.mode === 'test') return 'test';
  return session.topic === ALL_TOPICS ? 'mix' : session.topic;
}

/** Czy runda zalicza dział: { counts, percent, reason } – reason: 'focus' | 'mistakes' | 'accuracy' | null. */
export function judgeRound(entry, rules = RULES) {
  const percent = percentOf(entry.correct, entry.total);
  let reason = null;
  if (entry.focus === false) reason = 'focus';
  else if (entry.topic === MISTAKES) reason = 'mistakes';
  else if (percent < rules.topicMinPercent) reason = 'accuracy';
  return { counts: reason === null, percent, reason };
}

/** Działy przedmiotu zaliczone w tych rundach: { isWhole, topics: Set }. */
function passedTopics(rounds, rules) {
  const passed = rounds.filter((entry) => judgeRound(entry, rules).counts);
  return {
    isWhole: passed.some((entry) => WHOLE_SUBJECT_TOPICS.includes(entry.topic)),
    topics: new Set(passed.map((entry) => entry.topic ?? OLD_ENTRY_TOPIC)),
  };
}

/** Działy przedmiotu zaliczone danego dnia (do znaczka „✅ dziś”): { isWhole, topics: Set }. */
export function topicsPassedOn(activity, subjectId, day, rules = RULES) {
  return passedTopics(activity.filter((entry) => entry.day === day && entry.subjectId === subjectId), rules);
}

/** Monety jednej puli za jeden dzień, przed limitem tygodnia: suma części przedmiotów, w dół dopiero na sumie. */
function dayCoins(rounds, rules) {
  let share = 0;
  for (const subjectId of new Set(rounds.map((entry) => entry.subjectId))) {
    const own = rounds.filter((entry) => entry.subjectId === subjectId);
    const topicCount = own.find((entry) => entry.topicCount)?.topicCount;
    const { isWhole, topics } = passedTopics(own, rules);
    if (isWhole) share += 1;
    else if (topicCount) share += Math.min(1, topics.size / topicCount);
  }
  return Math.min(rules.dayMaxCoins, Math.floor(share * rules.dayMaxCoins + ROUNDING_SLACK));
}

/** Stara zasada: dzień nauki, gdy jest runda od roundMinAnswers pytań na roundMinPercent. */
function isOldLearningDay(rounds) {
  return rounds.some((entry) => entry.focus !== false
    && entry.total >= LEGACY_RULES.roundMinAnswers && percentOf(entry.correct, entry.total) >= LEGACY_RULES.roundMinPercent);
}

function groupByDay(activity) {
  const days = new Map();
  for (const entry of activity) days.set(entry.day, [...(days.get(entry.day) ?? []), entry]);
  return [...days].map(([day, rounds]) => ({ day, rounds })).sort((a, b) => a.day.localeCompare(b.day));
}

/**
 * Przyrosty monet w pulach w kolejności rund dnia: [{ pool, coins }] (przed limitami tygodnia i łącznymi).
 * Dzień sprzed newRulesFrom: jedna pula ogólna, więcej z dwóch zasad (isOldPaid – stara zasada płaci ten dzień).
 * Liczy pulę od nowa po każdej rundzie – rund w dniu jest kilka–kilkanaście, więc O(n²) nie ma znaczenia.
 */
function dayClaims(rounds, isOldPaid, rules) {
  const ordered = [...rounds].sort((a, b) => a.at.localeCompare(b.at));
  const claims = [];
  const counted = new Map();
  ordered.forEach((entry, index) => {
    const pool = poolOfEntry(entry, rules);
    if (!pool) return;
    const coins = dayCoins(ordered.slice(0, index + 1).filter((item) => poolOfEntry(item, rules) === pool), rules);
    if (coins > (counted.get(pool) ?? 0)) claims.push({ pool, coins: coins - (counted.get(pool) ?? 0) });
    counted.set(pool, Math.max(coins, counted.get(pool) ?? 0));
  });
  const paidByNewRules = counted.get(GENERAL_POOL) ?? 0;
  if (isOldPaid && LEGACY_RULES.dayCoins > paidByNewRules) claims.push({ pool: GENERAL_POOL, coins: LEGACY_RULES.dayCoins - paidByNewRules });
  return claims;
}

/**
 * Monety za naukę (od najstarszych): [{ day, pool, coins, reason, kind: 'day' }] – osobno dla każdej puli.
 * Limity: każda pula dayMaxCoins / weekMaxCoins, wszystkie pule razem (od totalCapFrom) dayTotalMaxCoins / weekTotalMaxCoins –
 * przy limicie łącznym wygrywają działy zaliczone wcześniej tego dnia.
 */
export function learningEarnings(activity, rules = RULES) {
  const earnings = [];
  const paid = new Map(); // '<tydzień>|<pula>' i '<tydzień>' → monety już przyznane
  const add = (key, coins) => paid.set(key, (paid.get(key) ?? 0) + coins);
  const oldDays = new Map();
  for (const { day, rounds } of groupByDay(activity)) {
    const week = weekKey(day);
    const isOldDay = day < rules.newRulesFrom && isOldLearningDay(rounds);
    if (isOldDay) oldDays.set(week, (oldDays.get(week) ?? 0) + 1);
    const hasTotalCap = day >= rules.totalCapFrom;
    const byPool = new Map();
    let dayTotal = 0;
    for (const claim of dayClaims(rounds, isOldDay && oldDays.get(week) <= LEGACY_RULES.weekMaxDays, rules)) {
      const totalLeft = hasTotalCap ? Math.min(rules.dayTotalMaxCoins - dayTotal, rules.weekTotalMaxCoins - (paid.get(week) ?? 0)) : Infinity;
      const coins = Math.max(0, Math.min(claim.coins, rules.weekMaxCoins - (paid.get(`${week}|${claim.pool}`) ?? 0), totalLeft));
      add(`${week}|${claim.pool}`, coins);
      add(week, coins);
      dayTotal += coins;
      byPool.set(claim.pool, (byPool.get(claim.pool) ?? 0) + coins);
    }
    for (const [pool, coins] of byPool) {
      const label = rounds.find((entry) => poolOfEntry(entry, rules) === pool)?.label;
      if (coins > 0) earnings.push({ day, pool, coins, reason: pool === GENERAL_POOL ? 'Nauka' : `Nauka do sprawdzianu: ${label}`, kind: 'day' });
    }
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
