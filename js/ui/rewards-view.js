import { CHILDREN, RULES, historyOf, pendingOf, requestReward } from '../logic/rewards.js';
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

export function todayText(wallet) {
  if (wallet.isLearningDay) return 'dziś zaliczone ✅';
  return 'dziś jeszcze bez monet';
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
      el('span', { class: 'wallet-detail', text: `${todayText(wallet)} · tydzień ${wallet.weekDays}/${wallet.weekGoal} dni` }),
      el('span', { class: 'wallet-open', text: 'Nagrody ›' }),
    );
  };
  const onChange = () => (bar.isConnected ? render() : window.removeEventListener(CHANGE_EVENT, onChange));
  window.addEventListener(CHANGE_EVENT, onChange);
  render();
  return bar;
}

const ROUND_NOTES = {
  short: () => `Do monet liczy się runda z co najmniej ${RULES.roundMinAnswers} pytań.`,
  accuracy: (round) => `Do monet liczy się runda z wynikiem od ${RULES.roundMinPercent}%. ${round.fast > 0 ? 'Bez szybkich kliknięć wyszło' : 'Teraz było'} ${round.percent}% – spróbuj jeszcze raz, spokojnie.`,
  focus: () => 'Teraz monety są za naukę do nadchodzących sprawdzianów. Ta runda to dobra powtórka, ale bez monet.',
};

/** Ramka z monetami na ekranie wyniku rundy. */
export function roundRewardBox({ gained, wallet, round }) {
  const lines = [];
  if (gained > 0) lines.push(el('p', { class: 'reward-gained', text: `+${coinsText(gained)}! 🎉` }));
  if (round.fast > 0) lines.push(el('p', { text: `Za szybko kliknięte odpowiedzi: ${round.fast}. Takie się nie liczą – najpierw przeczytaj pytanie.` }));
  if (!round.counts) lines.push(el('p', { text: ROUND_NOTES[round.reason](round) }));
  else if (gained === 0) lines.push(el('p', { text: 'Dzisiejsze monety za naukę już masz. Więcej dostaniesz za test na 90% przed sprawdzianem.' }));
  lines.push(el('p', { class: 'muted', text: `W skarbonce: 🪙 ${wallet.balance}` }));
  return el('section', { class: 'reward-box' }, lines);
}

export function rulesList() {
  return el('ul', { class: 'rules' }, [
    el('li', { text: `🪙 ${RULES.dayCoins} monet za dzień nauki, najwyżej ${RULES.weekMaxDays} dni w tygodniu. Dzień się liczy, gdy zrobisz rundę z co najmniej ${RULES.roundMinAnswers} pytań na ${RULES.roundMinPercent}% lub więcej.` }),
    el('li', { text: `📝 ${RULES.weekTestPool} monet tygodniowo za sprawdziany, dzielone po równo na każdy z nich. Połowę dostajesz za test na ${RULES.readyPercent}%, drugą połowę za taki sam wynik innego dnia.` }),
    el('li', { text: '📅 Gdy zbliża się sprawdzian, monety są tylko za naukę do niego.' }),
    el('li', { text: '🐢 Strzelanie nic nie daje: odpowiedzi kliknięte bez czytania się nie liczą.' }),
  ]);
}

/** Lista nadchodzących sprawdzianów z monetami do zdobycia. */
export function testsList(wallet) {
  return el('ul', { class: 'history' }, wallet.tests.map((test) => {
    const earned = test.steps.slice(0, test.readyDays.length).reduce((total, coins) => total + coins, 0);
    return el('li', {}, [
      el('span', { class: 'muted', text: testDayLabel(test.testDate).split(' · ')[0] }),
      el('span', { text: `${test.label} · ${test.readyDays.length}/${test.steps.length}` }),
      el('span', { class: 'coins-plus', text: `${earned}/${test.share}` }),
    ]);
  }));
}

export function historyList(state, calendar = []) {
  const items = historyOf(state, calendar).slice(0, MAX_HISTORY);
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
        saveRewards(storage, child, requestReward(loadRewards(storage, child), reward.id, new Date(), calendarOf(child)));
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
        el('p', { text: `${todayText(wallet)} · w tym tygodniu ${wallet.weekDays}/${wallet.weekGoal} dni nauki` }),
      ]),
      ...(notice ? [el('p', { class: 'notice', text: notice })] : []),
      el('h2', { text: 'Nagrody' }),
      el('ul', { class: 'reward-list' }, rewards.map((reward) => rewardCard(reward, wallet, pendingIds.has(reward.id), handleRequest))),
      ...(wallet.tests.length > 0 ? [el('h2', { text: 'Monety za sprawdziany' }), testsList(wallet)] : []),
      el('h2', { text: 'Jak zdobywać monety' }),
      rulesList(),
      el('h2', { text: 'Historia' }),
      historyList(state, calendarOf(child)),
      el('p', { class: 'muted sync-line', text: syncText(storage, child) }),
    ]);
  }

  function sync() {
    return syncChild(storage, child).then(render);
  }

  render();
  sync();
}
