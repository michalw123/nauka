import { CHILDREN, GENERAL_POOL, RULES, dayKey, historyOf, pendingOf, requestReward, weekKey } from '../logic/rewards.js';
import { calendarOf, loadRewards, loadWallet, saveRewards } from '../logic/rewards-store.js';
import { testDayLabel } from '../logic/upcoming.js';
import { CHANGE_EVENT, loadSyncConfig, loadSyncStatus, syncChild } from '../logic/rewards-sync.js';
import { el, show } from './dom.js';

const MAX_HISTORY = 40;
const DAY_FORMAT = new Intl.DateTimeFormat('pl-PL', { day: 'numeric', month: 'short' });
const TIME_FORMAT = new Intl.DateTimeFormat('pl-PL', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

export function formatDay(day) {
  const [year, month, date] = day.split('-').map(Number);
  return DAY_FORMAT.format(new Date(year, month - 1, date));
}

export function coinsText(coins) {
  const isFew = [2, 3, 4].includes(coins % 10) && ![12, 13, 14].includes(coins % 100);
  return `${coins} ${coins === 1 ? 'moneta' : isFew ? 'monety' : 'monet'}`;
}

/** Monety za naukę dziś i w tym tygodniu, np. „dziś 20/25 · tydzień 70” (przy dwóch sprawdzianach dziś do 50). */
export function todayText(wallet) {
  return `dziś ${wallet.todayCoins}/${wallet.dayMax}${wallet.todayCoins >= wallet.dayMax ? ' ✅' : ''} · tydzień ${wallet.weekCoins}`;
}

/** Krótka informacja, czy monety są zapisane w GitHubie. */
export function syncText(storage, child) {
  if (!loadSyncConfig(storage)?.token) return '⚠️ Monety są tylko na tym telefonie – poproś tatę o połączenie.';
  const status = loadSyncStatus(storage, child);
  if (!status) return '☁️ Łączę z GitHubem…';
  const when = status.at ? TIME_FORMAT.format(new Date(status.at)) : 'jeszcze nigdy';
  return status.ok ? `☁️ Zapisane (${when})` : `⚠️ ${status.error} Ostatni zapis: ${when}`;
}

/** Pasek skarbonki na ekranach startowych; sam się odświeża po synchronizacji. */
export function walletBar(storage, child, onOpen) {
  const bar = el('button', { class: 'wallet-bar', onClick: onOpen });
  const render = () => {
    const wallet = loadWallet(storage, child);
    bar.replaceChildren(
      el('span', { class: 'wallet-coins', text: `🪙 ${wallet.balance}` }),
      el('span', { class: 'wallet-detail', text: todayText(wallet) }),
      el('span', { class: 'wallet-open', text: 'Nagrody ›' }),
    );
  };
  const onChange = () => (bar.isConnected ? render() : window.removeEventListener(CHANGE_EVENT, onChange));
  window.addEventListener(CHANGE_EVENT, onChange);
  render();
  return bar;
}

const ROUND_NOTES = {
  accuracy: (round) => `Dział zaliczasz od ${RULES.topicMinPercent}%. ${round.fast > 0 ? 'Bez szybkich kliknięć wyszło' : 'Teraz było'} ${round.percent}% – spróbuj jeszcze raz, spokojnie.`,
  mistakes: () => `Powtórka błędów to świetny trening. Monety są za działy zrobione na ${RULES.topicMinPercent}% – teraz spróbuj działu albo mieszanki.`,
  focus: () => `Za ${RULES.windowDays} dni lub szybciej masz sprawdzian, więc teraz monety są za naukę do niego. Ta runda to dobra powtórka, ale bez monet.`,
};

/** Dlaczego udana runda nic nie dodała: limit dnia lub tygodnia jej puli albo dział już dziś zaliczony. */
function limitNote(wallet, round, today = new Date()) {
  const own = wallet.earnings.filter((entry) => entry.kind === 'day' && entry.pool === round.pool);
  const sumOf = (entries) => entries.reduce((total, entry) => total + entry.coins, 0);
  const todayCoins = sumOf(own.filter((entry) => entry.day === dayKey(today)));
  const weekCoins = sumOf(own.filter((entry) => weekKey(entry.day) === weekKey(dayKey(today))));
  const forWhat = round.pool === GENERAL_POOL ? 'za naukę' : 'za naukę do tego sprawdzianu';
  if (weekCoins >= RULES.weekMaxCoins) return `W tym tygodniu masz już wszystkie ${RULES.weekMaxCoins} monet ${forWhat}. Więcej dostaniesz za test na ${RULES.readyPercent}% przed sprawdzianem.`;
  if (todayCoins >= RULES.dayMaxCoins) return `Dzisiejsze ${RULES.dayMaxCoins} monet ${forWhat} już masz. Więcej dostaniesz za test na ${RULES.readyPercent}% przed sprawdzianem.`;
  if (wallet.totalLimit === 'week') return `W tym tygodniu masz już wszystkie ${RULES.weekTotalMaxCoins} monet za naukę. Więcej dostaniesz za test na ${RULES.readyPercent}% przed sprawdzianem.`;
  if (wallet.totalLimit === 'day') return `Dzisiejsze ${RULES.dayTotalMaxCoins} monet za naukę już masz. Więcej dostaniesz za test na ${RULES.readyPercent}% przed sprawdzianem.`;
  return 'Ten dział masz już dziś zaliczony. Wybierz inny – każdy nowy dział to kolejne monety.';
}

/** Ramka z monetami na ekranie wyniku rundy. */
export function roundRewardBox({ gained, wallet, round }) {
  const lines = [];
  if (gained > 0) lines.push(el('p', { class: 'reward-gained', text: `+${coinsText(gained)}! 🎉` }));
  if (round.fast > 0) lines.push(el('p', { text: `Za szybko kliknięte odpowiedzi: ${round.fast}. Takie się nie liczą – najpierw przeczytaj pytanie.` }));
  if (!round.counts) lines.push(el('p', { text: ROUND_NOTES[round.reason](round) }));
  else if (gained === 0) lines.push(el('p', { text: limitNote(wallet, round) }));
  lines.push(el('p', { class: 'muted', text: `W skarbonce: 🪙 ${wallet.balance}` }));
  return el('section', { class: 'reward-box' }, lines);
}

export function rulesList() {
  return el('ul', { class: 'rules' }, [
    el('li', { text: `🪙 Każdy dział przerobiony dziś na co najmniej ${RULES.topicMinPercent}% to kawałek dziennych ${RULES.dayMaxCoins} monet. Wszystkie działy albo mieszanka/test na ${RULES.topicMinPercent}% – całe ${RULES.dayMaxCoins}.` }),
    el('li', { text: `📚 Uczysz się do dwóch sprawdzianów? Każdy ma swoje ${RULES.dayMaxCoins} monet dziennie. Najwięcej za naukę: ${RULES.dayTotalMaxCoins} monet dziennie.` }),
    el('li', { text: `📝 Każdy sprawdzian i każda kartkówka z testem w apce: ${RULES.testSteps * RULES.testStepCoins} monet – po ${RULES.testStepCoins} za test na ${RULES.readyPercent}% w dwóch różnych dniach, w ostatnim tygodniu przed sprawdzianem.` }),
    el('li', { text: '📅 Gdy w najbliższym tygodniu jest sprawdzian, monety są tylko za naukę do niego.' }),
    el('li', { text: '🐢 Strzelanie nic nie daje: odpowiedzi kliknięte bez czytania się nie liczą.' }),
    el('li', { text: '🔒 Zdobyte monety zostają na zawsze.' }),
  ]);
}

/** Lista nadchodzących sprawdzianów z monetami do zdobycia. */
export function testsList(wallet) {
  return el('ul', { class: 'history' }, wallet.tests.map((test) => {
    const earned = test.steps.filter((_, step) => test.readyDays[step]).reduce((total, coins) => total + coins, 0);
    const done = test.readyDays.filter(Boolean).length;
    return el('li', {}, [
      el('span', { class: 'muted', text: testDayLabel(test.testDate).split(' · ')[0] }),
      el('span', { text: `${test.label} · ${done}/${test.steps.length}` }),
      el('span', { class: 'coins-plus', text: `${earned}/${test.share}` }),
    ]);
  }));
}

export function historyList(state) {
  const items = historyOf(state).slice(0, MAX_HISTORY);
  if (items.length === 0) return el('p', { class: 'muted', text: 'Jeszcze nic. Pierwsze monety po pierwszym dniu nauki!' });
  return el('ul', { class: 'history' }, items.map((item) => el('li', {}, [
    el('span', { class: 'muted', text: formatDay(item.day) }),
    el('span', { text: item.text }),
    el('span', { class: item.coins >= 0 ? 'coins-plus' : 'coins-minus', text: `${item.coins >= 0 ? '+' : ''}${item.coins}` }),
  ])));
}

function rewardCard(reward, wallet, isPending, onRequest) {
  const percent = Math.min(100, Math.max(0, Math.round((wallet.available / reward.price) * 100)));
  const isAffordable = wallet.available >= reward.price;
  let action;
  if (isPending) action = el('p', { class: 'pending', text: '⏳ Czeka na zgodę taty' });
  else if (isAffordable) action = el('button', { class: 'button button-primary', text: 'Chcę odebrać 🎁', onClick: () => onRequest(reward) });
  else action = el('p', { class: 'muted', text: `Brakuje ${reward.price - wallet.available}` });

  return el('li', { class: isAffordable || isPending ? 'reward-card is-ready' : 'reward-card' }, [
    el('div', { class: 'reward-head' }, [
      el('span', { class: 'reward-name', text: reward.name }),
      el('span', { class: 'reward-price', text: `🪙 ${reward.price}` }),
    ]),
    el('progress', { max: '100', value: String(isPending ? 100 : percent) }),
    action,
  ]);
}

/**
 * Ekran skarbonki dla dziecka: monety, nagrody, historia.
 * Dziecko prosi o nagrodę, a rodzic zatwierdza ją na swojej stronie.
 */
export function openRewards(root, storage, child, onBack) {
  const name = CHILDREN[child]?.name ?? '';
  let notice;

  function render() {
    const state = loadRewards(storage, child);
    const wallet = loadWallet(storage, child);
    const pendingIds = new Set(pendingOf(state).map((request) => request.rewardId));
    const handleRequest = (reward) => {
      try {
        saveRewards(storage, child, requestReward(loadRewards(storage, child), reward.id, new Date(), calendarOf(child, storage)));
        notice = `Prośba o „${reward.name}” poszła do taty!`;
      } catch (error) {
        notice = error.message;
      }
      render();
      sync();
    };
    const rewards = [...state.rewards].sort((a, b) => a.price - b.price);

    show(root, [
      ...(onBack ? [el('button', { class: 'link', text: '← Wróć', onClick: onBack })] : []),
      el('header', { class: 'hero' }, [
        el('h1', { text: `🐷 Skarbonka${name ? ` – ${name}` : ''}` }),
        el('p', { class: 'score', text: `🪙 ${wallet.balance}` }),
        ...(wallet.reserved > 0 ? [el('p', { class: 'muted', text: `w tym ${wallet.reserved} czeka na zgodę taty` })] : []),
        el('p', { text: `Za naukę: ${todayText(wallet)}` }),
      ]),
      ...(notice ? [el('p', { class: 'notice', text: notice })] : []),
      el('h2', { text: 'Nagrody' }),
      el('ul', { class: 'reward-list' }, rewards.map((reward) => rewardCard(reward, wallet, pendingIds.has(reward.id), handleRequest))),
      ...(wallet.tests.length > 0 ? [el('h2', { text: 'Monety za sprawdziany' }), testsList(wallet)] : []),
      el('h2', { text: 'Jak zdobywać monety' }),
      rulesList(),
      el('h2', { text: 'Historia' }),
      historyList(state),
      el('p', { class: 'muted sync-line', text: syncText(storage, child) }),
    ]);
  }

  function sync() {
    return syncChild(storage, child).then(render);
  }

  render();
  sync();
}
