/**
 * Skarbonka: monety za naukę i nagrody do wymiany.
 * Wszystko liczone na nowo z zapisanej aktywności, więc zmiana zasad działa od razu.
 * Tydzień (pon–ndz) daje najwyżej dayCoins × weekMaxDays za regularność
 * oraz weekTestPool za gotowość do sprawdzianów z tego tygodnia.
 * Raz zdobyte monety nigdy nie maleją: raty za sprawdziany zapisują się w state.awards z kwotą z dnia zdobycia.
 */

export const RULES = {
  roundMinAnswers: 10, // runda liczy się do monet od tylu pytań…
  roundMinPercent: 70, // …i od takiej celności (strzelanie daje ok. 25%)
  fastAnswerMs: 1200, // szybsza odpowiedź to klik bez czytania – nie liczy się jako dobra
  dayCoins: 25,
  weekMaxDays: 5,
  weekTestPool: 125, // dzielone po równo na sprawdziany z danego tygodnia
  testMinAnswers: 20,
  readyPercent: 90, // taki wynik testu = „gotowy”
  readyDays: 2, // w tylu różnych dniach trzeba powtórzyć wynik, żeby dostać całą część puli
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

/** Sprawdziany dziecka, które w danym dniu są jeszcze przed nim. */
export function upcomingTests(calendar, day) {
  return calendar.filter((entry) => entry.testDate && entry.testDate >= day);
}

/** Czy nauka z tego przedmiotu liczy się do monet: gdy są nadchodzące sprawdziany, tylko z nich. */
export function isFocusSubject(calendar, subjectId, day) {
  const upcoming = upcomingTests(calendar, day);
  return upcoming.length === 0 || upcoming.some((entry) => entry.id === subjectId);
}

/**
 * Zapisuje ukończoną rundę. correct: dobre odpowiedzi bez tych „na szybko”; fast: ile było za szybkich;
 * focus: czy przedmiot liczył się w chwili nauki (patrz isFocusSubject). Zwraca nowy stan.
 */
export function addActivity(state, { at, kind, correct, total, label, subjectId = null, focus = true, fast = 0 }) {
  const entry = { day: dayKey(at), at: at.toISOString(), kind, correct, total, label, subjectId, focus, fast };
  return { ...state, activity: [...state.activity, entry] };
}

/** Dlaczego runda (nie) liczy się do monet: { counts, percent, reason } – reason: 'short' | 'accuracy' | 'focus' | null. */
export function judgeRound(entry, rules = RULES) {
  const percent = percentOf(entry.correct, entry.total);
  let reason = null;
  if (entry.focus === false) reason = 'focus';
  else if (entry.total < rules.roundMinAnswers) reason = 'short';
  else if (percent < rules.roundMinPercent) reason = 'accuracy';
  return { counts: reason === null, percent, reason };
}

function isReadyTest(entry, rules) {
  return entry.kind === 'test' && entry.total >= rules.testMinAnswers && percentOf(entry.correct, entry.total) >= rules.readyPercent;
}

/** Podsumowanie dni (od najstarszych): rundy, odpowiedzi, celność i czy dzień liczy się jako dzień nauki. */
export function summarizeDays(activity, rules = RULES) {
  const days = new Map();
  for (const entry of activity) {
    const day = days.get(entry.day) ?? { day: entry.day, rounds: 0, correct: 0, total: 0, fast: 0, isLearningDay: false, bestTestPercent: null };
    day.rounds += 1;
    day.correct += entry.correct;
    day.total += entry.total;
    day.fast += entry.fast ?? 0;
    if (judgeRound(entry, rules).counts) day.isLearningDay = true;
    if (entry.kind === 'test' && entry.total >= rules.testMinAnswers) {
      day.bestTestPercent = Math.max(day.bestTestPercent ?? 0, percentOf(entry.correct, entry.total));
    }
    days.set(entry.day, day);
  }
  return [...days.values()]
    .map((day) => ({ ...day, percent: percentOf(day.correct, day.total) }))
    .sort((a, b) => a.day.localeCompare(b.day));
}

function stepKey(subjectId, step) {
  return `${subjectId}|${step}`;
}

/**
 * Część puli tygodniowej za każdy sprawdzian z kalendarza i dni, w których dziecko było „gotowe”.
 * Raty już przyznane (state.awards) mają kwotę z chwili przyznania; pozostałe liczone są z bieżącego podziału puli.
 * Zwraca [{ id, label, testDate, share, steps: [coins…], readyDays: [day…] }].
 */
export function testShares(state, calendar, rules = RULES) {
  const tests = calendar.filter((entry) => entry.testDate);
  const awarded = new Map((state.awards ?? []).map((award) => [stepKey(award.subjectId, award.step), award.coins]));
  return tests.map((test) => {
    const sameWeek = tests.filter((other) => weekKey(other.testDate) === weekKey(test.testDate)).length;
    const split = Math.floor(rules.weekTestPool / sameWeek);
    const first = Math.ceil(split / rules.readyDays);
    const steps = Array.from({ length: rules.readyDays }, (_, index) => awarded.get(stepKey(test.id, index))
      ?? (index === 0 ? first : Math.floor((split - first) / (rules.readyDays - 1))));
    const readyDays = [...new Set(state.activity
      .filter((entry) => entry.subjectId === test.id && entry.day <= test.testDate && isReadyTest(entry, rules))
      .map((entry) => entry.day))].sort().slice(0, rules.readyDays);
    return { id: test.id, label: test.label, testDate: test.testDate, share: steps.reduce((total, coins) => total + coins, 0), steps, readyDays };
  });
}

/**
 * Przyznaje na stałe raty za gotowość, które dziecko już zdobyło, a nie ma ich jeszcze w state.awards.
 * Raz przyznana kwota nie zmienia się, nawet gdy do tygodnia dojdzie kolejny sprawdzian.
 * Zwraca ten sam obiekt, gdy nie ma nic nowego.
 */
export function settleAwards(state, calendar, at = new Date(), rules = RULES) {
  const known = new Set((state.awards ?? []).map((award) => stepKey(award.subjectId, award.step)));
  const fresh = testShares(state, calendar, rules).flatMap((test) => test.readyDays
    .map((day, step) => ({ at: at.toISOString(), day, subjectId: test.id, step, coins: test.steps[step], label: test.label }))
    .filter((award) => !known.has(stepKey(award.subjectId, award.step))));
  return fresh.length === 0 ? state : { ...state, awards: [...(state.awards ?? []), ...fresh] };
}

/** Lista zarobionych monet (od najstarszych): { day, coins, reason, kind } – kind: 'day' | 'test'. */
export function computeEarnings(state, rules = RULES) {
  const earnings = [];
  const daysInWeek = new Map();
  for (const day of summarizeDays(state.activity, rules).filter((item) => item.isLearningDay)) {
    const week = weekKey(day.day);
    const count = (daysInWeek.get(week) ?? 0) + 1;
    daysInWeek.set(week, count);
    if (count <= rules.weekMaxDays) earnings.push({ day: day.day, coins: rules.dayCoins, reason: 'Dzień nauki', kind: 'day' });
  }
  for (const award of state.awards ?? []) {
    earnings.push({ day: award.day, coins: award.coins, reason: `Gotowość ${award.step + 1}/${rules.readyDays}: ${award.label}`, kind: 'test' });
  }
  return earnings.sort((a, b) => a.day.localeCompare(b.day));
}

function sum(items, pick) {
  return items.reduce((total, item) => total + pick(item), 0);
}

/** Prośby o nagrodę, na które rodzic jeszcze nie odpowiedział. */
export function pendingOf(state) {
  const answered = new Set([...state.redeemed, ...state.rejected].map((item) => item.at));
  return state.requests.filter((request) => !answered.has(request.at));
}

/** Stan skarbonki na dziś: saldo, monety do wydania, postęp dnia i tygodnia, nadchodzące sprawdziany. */
export function walletOf(state, today = new Date(), calendar = [], rules = RULES) {
  const earnings = computeEarnings(state, rules);
  const balance = sum(earnings, (entry) => entry.coins)
    + sum(state.bonuses, (bonus) => bonus.coins)
    - sum(state.redeemed, (item) => item.price);
  const reserved = sum(pendingOf(state), (request) => request.price);

  const todayKey = dayKey(today);
  const thisWeek = weekKey(todayKey);
  const days = summarizeDays(state.activity, rules);
  const weekDays = days.filter((day) => day.isLearningDay && weekKey(day.day) === thisWeek).length;

  return {
    balance,
    reserved,
    available: balance - reserved,
    earnings,
    isLearningDay: days.some((day) => day.day === todayKey && day.isLearningDay),
    weekDays: Math.min(weekDays, rules.weekMaxDays),
    weekGoal: rules.weekMaxDays,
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
