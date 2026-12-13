/**
 * Skarbonka: monety za naukę i nagrody do wymiany.
 * Wszystko liczone na nowo z zapisanej aktywności, więc zmiana zasad działa od razu.
 */

export const RULES = {
  dayMinCorrect: 15, // tyle dobrych odpowiedzi w ciągu dnia = dzień nauki
  dayCoins: 15,
  testMinAnswers: 20, // test liczy się tylko ukończony (min. 20 pytań)
  testGoodPercent: 70,
  testGoodCoins: 5,
  testGreatPercent: 90,
  testGreatCoins: 10,
  weekGoalDays: 5, // tyle dni nauki w tygodniu (pon–ndz) = bonus tygodniowy
  weekCoins: 25,
};

export const CHILDREN = {
  natan: { name: 'Natan' },
  oliwia: { name: 'Oliwia' },
};

const COMMON_REWARDS = [
  { id: 'sweets', name: '🍦 Lody albo słodycze', price: 60 },
  { id: 'pizza', name: '🍕 Pizza albo ja wybieram obiad', price: 150 },
  { id: 'outing', name: '🎬 Wyjście: kino albo basen', price: 300 },
];

const DEFAULT_REWARDS = {
  natan: [...COMMON_REWARDS, { id: 'fortnite', name: '🎮 Karnet Fortnite (ok. 50 zł)', price: 500 }],
  oliwia: [...COMMON_REWARDS, { id: 'cosmetics', name: '💄 Kosmetyki (do ok. 50 zł)', price: 500 }],
};

export function emptyState(child) {
  return {
    rewards: (DEFAULT_REWARDS[child] ?? COMMON_REWARDS).map((reward) => ({ ...reward })),
    activity: [],
    bonuses: [],
    redeemed: [],
    requests: [],
    rejected: [],
  };
}

function pad(number) {
  return String(number).padStart(2, '0');
}

/** Data lokalna jako 'RRRR-MM-DD'. */
export function dayKey(date) {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** Poniedziałek tygodnia, do którego należy dzień 'RRRR-MM-DD'. */
export function weekKey(day) {
  const [year, month, date] = day.split('-').map(Number);
  const local = new Date(year, month - 1, date);
  const sinceMonday = (local.getDay() + 6) % 7;
  local.setDate(local.getDate() - sinceMonday);
  return dayKey(local);
}

function percentOf(correct, total) {
  return total === 0 ? 0 : Math.round((correct / total) * 100);
}

/** Zapisuje ukończoną rundę: kind 'practice' albo 'test'. Zwraca nowy stan. */
export function addActivity(state, { at, kind, correct, total, label }) {
  const entry = { day: dayKey(at), at: at.toISOString(), kind, correct, total, label };
  return { ...state, activity: [...state.activity, entry] };
}

function testCoins(percent, rules) {
  if (percent >= rules.testGreatPercent) return rules.testGreatCoins;
  if (percent >= rules.testGoodPercent) return rules.testGoodCoins;
  return 0;
}

/** Podsumowanie dni (od najstarszych): rundy, odpowiedzi i najlepszy ukończony test. */
export function summarizeDays(activity, rules = RULES) {
  const days = new Map();
  for (const entry of activity) {
    const day = days.get(entry.day) ?? { day: entry.day, rounds: 0, correct: 0, total: 0, bestTestPercent: null };
    day.rounds += 1;
    day.correct += entry.correct;
    day.total += entry.total;
    if (entry.kind === 'test' && entry.total >= rules.testMinAnswers) {
      day.bestTestPercent = Math.max(day.bestTestPercent ?? 0, percentOf(entry.correct, entry.total));
    }
    days.set(entry.day, day);
  }
  return [...days.values()].sort((a, b) => a.day.localeCompare(b.day));
}

/** Lista zarobionych monet (od najstarszych): { day, coins, reason }. */
export function computeEarnings(activity, rules = RULES) {
  const earnings = [];
  const learningDaysInWeek = new Map();

  for (const day of summarizeDays(activity, rules)) {
    if (day.correct >= rules.dayMinCorrect) {
      earnings.push({ day: day.day, coins: rules.dayCoins, reason: 'Dzień nauki' });
      const week = weekKey(day.day);
      const count = (learningDaysInWeek.get(week) ?? 0) + 1;
      learningDaysInWeek.set(week, count);
      if (count === rules.weekGoalDays) {
        earnings.push({ day: day.day, coins: rules.weekCoins, reason: `${rules.weekGoalDays} dni nauki w tygodniu` });
      }
    }
    if (day.bestTestPercent !== null) {
      const coins = testCoins(day.bestTestPercent, rules);
      if (coins > 0) earnings.push({ day: day.day, coins, reason: `Test na ${day.bestTestPercent}%` });
    }
  }
  return earnings;
}

function sum(items, pick) {
  return items.reduce((total, item) => total + pick(item), 0);
}

/** Prośby o nagrodę, na które rodzic jeszcze nie odpowiedział. */
export function pendingOf(state) {
  const answered = new Set([...state.redeemed, ...state.rejected].map((item) => item.at));
  return state.requests.filter((request) => !answered.has(request.at));
}

/** Stan skarbonki na dziś: saldo, monety do wydania, postęp dnia i tygodnia. */
export function walletOf(state, today = new Date(), rules = RULES) {
  const earnings = computeEarnings(state.activity, rules);
  const balance = sum(earnings, (entry) => entry.coins)
    + sum(state.bonuses, (bonus) => bonus.coins)
    - sum(state.redeemed, (item) => item.price);
  const reserved = sum(pendingOf(state), (request) => request.price);

  const todayKey = dayKey(today);
  const todaySummary = summarizeDays(state.activity, rules).find((day) => day.day === todayKey);
  const correctToday = todaySummary?.correct ?? 0;
  const thisWeek = weekKey(todayKey);
  const weekDays = earnings.filter((entry) => entry.reason === 'Dzień nauki' && weekKey(entry.day) === thisWeek).length;

  return {
    balance,
    reserved,
    available: balance - reserved,
    earnings,
    correctToday,
    isLearningDay: correctToday >= rules.dayMinCorrect,
    missingToday: Math.max(0, rules.dayMinCorrect - correctToday),
    bestTestToday: todaySummary?.bestTestPercent ?? null,
    weekDays,
    weekGoal: rules.weekGoalDays,
  };
}

/** Dziecko prosi o nagrodę; monety czekają zarezerwowane na decyzję rodzica. */
export function requestReward(state, rewardId, at = new Date()) {
  const reward = state.rewards.find((item) => item.id === rewardId);
  if (!reward) throw new Error('Nie ma takiej nagrody.');
  if (walletOf(state, at).available < reward.price) throw new Error('Za mało monet.');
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
    ...computeEarnings(state.activity, rules).map((entry) => ({ day: entry.day, order: 0, coins: entry.coins, text: entry.reason })),
    ...state.bonuses.map((bonus) => ({ day: dayKey(new Date(bonus.at)), order: 1, coins: bonus.coins, text: `Od rodzica: ${bonus.reason}` })),
    ...state.redeemed.map((item) => ({ day: dayKey(new Date(item.approvedAt ?? item.at)), order: 2, coins: -item.price, text: `Nagroda: ${item.name}` })),
  ];
  return items.sort((a, b) => b.day.localeCompare(a.day) || b.order - a.order);
}
