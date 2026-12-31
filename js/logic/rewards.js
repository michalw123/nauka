/**
 * Skarbonka: monety za naukę i nagrody do wymiany.
 * Wszystko liczone na nowo z zapisanej aktywności (zasady w reward-rules.js):
 * nauka – learning-coins.js, raty za sprawdziany – test-awards.js.
 * Raz zdobyte monety nigdy nie maleją: raty zapisują się w state.awards, a dni sprzed nowych zasad liczą się po staremu.
 */
import { dayKey, weekKey } from './days.js';
import { learningEarnings, subjectsInWindow } from './learning-coins.js';
import { RULES } from './reward-rules.js';
import { testShares } from './test-awards.js';

export { dayKey, weekKey } from './days.js';
export { GENERAL_POOL, isFocusSubject, judgeRound, poolOf, roundTopicOf, summarizeDays, topicsPassedOn } from './learning-coins.js';
export { RULES } from './reward-rules.js';
export { settleAwards, testShares } from './test-awards.js';

/** hasGameTime: zegar nauki, ocena rundy i minuty grania (game-time.js). */
export const CHILDREN = {
  natan: { name: 'Natan', hasGameTime: true },
  oliwia: { name: 'Oliwia' },
};

const COMMON_REWARDS = [
  { id: 'sweets', name: '🍦 Lody albo słodycze', price: 60 },
  { id: 'pizza', name: '🍕 Pizza albo ja wybieram obiad', price: 150 },
  { id: 'outing', name: '🎬 Wyjście: kino albo basen', price: 300 },
];

const DEFAULT_REWARDS = {
  natan: [...COMMON_REWARDS, { id: 'fortnite', name: '🎮 Karnet Fortnite', price: 500 }],
  oliwia: [...COMMON_REWARDS, { id: 'cosmetics', name: '💄 Kosmetyki', price: 500 }],
};

export function emptyState(child) {
  return {
    rewards: (DEFAULT_REWARDS[child] ?? COMMON_REWARDS).map((reward) => ({ ...reward })),
    activity: [],
    bonuses: [],
    redeemed: [],
    requests: [],
    rejected: [],
    awards: [],
  };
}

/**
 * Dziecko zrobiło rundę. correct: dobre bez „na szybko”; fast: ile za szybkich; focus: patrz isFocusSubject;
 * topic: id działu albo 'mix' / 'test' / 'mistakes'; topicCount: ile działów ma przedmiot; pool: patrz poolOf;
 * activeSeconds, grade i stage: czas aktywnej nauki, ocena i etap rundy ('pick' / 'write', brak w teście i „błędach”) – tylko u dziecka z hasGameTime. Zwraca nowy stan.
 */
export function addActivity(state, { at, kind, correct, total, label, subjectId = null, focus = true, fast = 0, topic, topicCount, pool, activeSeconds, grade, stage }) {
  const entry = { day: dayKey(at), at: at.toISOString(), kind, correct, total, label, subjectId, focus, fast, ...(topic ? { topic, topicCount } : {}), ...(pool ? { pool } : {}), ...(activeSeconds === undefined ? {} : { activeSeconds, grade }), ...(stage ? { stage } : {}) };
  return { ...state, activity: [...state.activity, entry] };
}

/** Lista zarobionych monet (od najstarszych): { day, coins, reason, kind } – kind: 'day' (nauka) | 'test' (rata). */
export function computeEarnings(state, rules = RULES) {
  const awards = (state.awards ?? []).map((award) => ({ day: award.day, coins: award.coins, reason: `Gotowość ${award.step + 1}/${rules.testSteps}: ${award.label}`, kind: 'test' }));
  return [...learningEarnings(state.activity, rules), ...awards].sort((a, b) => a.day.localeCompare(b.day));
}

function sum(items, pick) {
  return items.reduce((total, item) => total + pick(item), 0);
}

/** Prośby o nagrodę, na które rodzic jeszcze nie odpowiedział. */
export function pendingOf(state) {
  const answered = new Set([...state.redeemed, ...state.rejected].map((item) => item.at));
  return state.requests.filter((request) => !answered.has(request.at));
}

/** Który limit łączny nauki jest już wyczerpany: 'week', 'day' albo null (także przed totalCapFrom). */
function totalLimitOf({ todayKey, todayCoins, weekCoins }, rules) {
  if (todayKey < rules.totalCapFrom) return null;
  if (weekCoins >= rules.weekTotalMaxCoins) return 'week';
  return todayCoins >= rules.dayTotalMaxCoins ? 'day' : null;
}

/** Stan skarbonki na dziś: saldo, monety do wydania, monety za naukę dziś (z limitem wszystkich pul) i w tym tygodniu, nadchodzące sprawdziany. */
export function walletOf(state, today = new Date(), calendar = [], rules = RULES) {
  const earnings = computeEarnings(state, rules);
  const balance = sum(earnings, (entry) => entry.coins)
    + sum(state.bonuses, (bonus) => bonus.coins)
    - sum(state.redeemed, (item) => item.price);
  const reserved = sum(pendingOf(state), (request) => request.price);
  const todayKey = dayKey(today);
  const learning = earnings.filter((entry) => entry.kind === 'day');
  const poolsMax = rules.dayMaxCoins * Math.max(1, subjectsInWindow(calendar, todayKey, rules).size); // po 25 na każdą pulę otwartą dziś
  const todayCoins = sum(learning.filter((entry) => entry.day === todayKey), (entry) => entry.coins);
  const weekCoins = sum(learning.filter((entry) => weekKey(entry.day) === weekKey(todayKey)), (entry) => entry.coins);

  return {
    balance,
    reserved,
    available: balance - reserved,
    earnings,
    todayCoins,
    dayMax: todayKey >= rules.totalCapFrom ? Math.min(poolsMax, rules.dayTotalMaxCoins) : poolsMax,
    weekCoins,
    totalLimit: totalLimitOf({ todayKey, todayCoins, weekCoins }, rules),
    tests: testShares(state, calendar, rules).filter((test) => test.testDate >= todayKey),
  };
}

/** Dziecko prosi o nagrodę; monety czekają zarezerwowane na decyzję rodzica. */
export function requestReward(state, rewardId, at = new Date(), calendar = []) {
  const reward = state.rewards.find((item) => item.id === rewardId);
  if (!reward) throw new Error('Nie ma takiej nagrody.');
  if (walletOf(state, at, calendar).available < reward.price) throw new Error('Za mało monet.');
  const request = { at: at.toISOString(), rewardId, name: reward.name, price: reward.price };
  return { ...state, requests: [...state.requests, request] };
}

function findPending(state, requestAt) {
  const request = pendingOf(state).find((item) => item.at === requestAt);
  if (!request) throw new Error('Nie ma takiej prośby.');
  return request;
}

/** Rodzic zatwierdza prośbę: monety schodzą ze skarbonki. */
export function approveRequest(state, requestAt, at = new Date()) {
  const request = findPending(state, requestAt);
  return { ...state, redeemed: [...state.redeemed, { ...request, approvedAt: at.toISOString() }] };
}

/** Rodzic odrzuca prośbę: monety wracają do wydania. */
export function rejectRequest(state, requestAt) {
  const request = findPending(state, requestAt);
  return { ...state, rejected: [...state.rejected, { at: request.at }] };
}

/** Premia albo kara od rodzica (coins może być ujemne). */
export function addBonus(state, coins, reason, at = new Date()) {
  return { ...state, bonuses: [...state.bonuses, { at: at.toISOString(), coins, reason }] };
}

/** Historia do wyświetlenia (od najnowszych): { day, coins, text }. */
export function historyOf(state, rules = RULES) {
  const items = [
    ...computeEarnings(state, rules).map((entry) => ({ day: entry.day, order: 0, coins: entry.coins, text: entry.reason })),
    ...state.bonuses.map((bonus) => ({ day: dayKey(new Date(bonus.at)), order: 1, coins: bonus.coins, text: `Od rodzica: ${bonus.reason}` })),
    ...state.redeemed.map((item) => ({ day: dayKey(new Date(item.approvedAt ?? item.at)), order: 2, coins: -item.price, text: `Nagroda: ${item.name}` })),
  ];
  return items.sort((a, b) => b.day.localeCompare(a.day) || b.order - a.order);
}
