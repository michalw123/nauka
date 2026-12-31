import { refreshLibrusFile } from '../logic/librus-sync.js';
import { CHILDREN, RULES, addBonus, approveRequest, pendingOf, rejectRequest, summarizeDays } from '../logic/rewards.js';
import { loadRewards, loadWallet, saveRewards } from '../logic/rewards-store.js';
import { DEFAULT_REPO, ROLE_CHILD, ROLE_PARENT, childLink, loadSyncConfig, saveSyncConfig, syncChild } from '../logic/rewards-sync.js';
import { el, show } from './dom.js';
import { gameTimeSummary } from './game-time-view.js';
import { formatDay, historyList, rulesList, syncText, testsList, todayText } from './rewards-view.js';

const STATS_DAYS = 14;
const CHILD_IDS = Object.keys(CHILDREN);

function details(title, children) {
  return el('details', { class: 'fold' }, [el('summary', { text: title }), ...children]);
}

function statsTable(state) {
  const days = summarizeDays(state.activity).slice(-STATS_DAYS).reverse();
  if (days.length === 0) return el('p', { class: 'muted', text: 'Jeszcze nie było nauki.' });
  return el('ul', { class: 'history' }, days.map((day) => el('li', {}, [
    el('span', { class: 'muted', text: formatDay(day.day) }),
    el('span', { text: `${day.isLearningDay ? '✅' : '➖'} ${day.correct}/${day.total} dobrych (${day.percent}%)${day.fast > 0 ? ` · ${day.fast} za szybko` : ''}` }),
    el('span', { text: day.bestTestPercent === null ? '' : `test ${day.bestTestPercent}%` }),
  ])));
}

/**
 * Strona rodzica: monety i statystyki dzieci, prośby o nagrody, premie, lista nagród.
 * Działa tylko z tokenem GitHub; pagesUrl(child) zwraca adres strony dziecka.
 */
export function openFamilyPanel(root, storage, pagesUrl) {
  let notice;

  // Razem ze skarbonkami pobiera kalendarz z Librusa (daty sprawdzianów w skarbonkach dzieci).
  const syncAll = () => Promise.all([Promise.all(CHILD_IDS.map((child) => syncChild(storage, child))), refreshLibrusFile(storage)])
    .then(([results]) => results);

  function showSetup(message) {
    const tokenInput = el('input', { class: 'text-input', type: 'password', autocomplete: 'off', placeholder: 'Token GitHub (github_pat_…)' });
    const info = el('p', { class: 'redeem-message', text: message ?? '' });
    const connect = async () => {
      const token = tokenInput.value.trim();
      if (!token) { info.textContent = 'Wklej token.'; return; }
      info.textContent = 'Łączę…';
      saveSyncConfig(storage, { repo: DEFAULT_REPO, token, role: ROLE_PARENT });
      const results = await syncAll();
      const failed = results.find((result) => !result.ok);
      if (failed) {
        storage.removeItem('skarbonka-github');
        showSetup(failed.error);
        return;
      }
      notice = '☁️ Połączone z GitHubem. Teraz połącz telefony dzieci (linki niżej).';
      showPanel();
    };
    show(root, [
      el('h1', { text: 'Strona rodzica' }),
      el('p', { text: 'Wklej token GitHub z dostępem do prywatnego repozytorium nauka-dane. Robisz to raz na tym telefonie.' }),
      el('section', { class: 'stack' }, [tokenInput, el('button', { class: 'button button-primary', text: 'Połącz', onClick: connect }), info]),
    ]);
  }

  function childSection(child, config) {
    const state = loadRewards(storage, child);
    const wallet = loadWallet(storage, child);
    const change = (next, text) => {
      saveRewards(storage, child, next);
      notice = text;
      showPanel();
      syncChild(storage, child).then(refreshStatus);
    };

    const requests = pendingOf(state).map((request) => el('li', { class: 'reward-card is-ready' }, [
      el('div', { class: 'reward-head' }, [el('span', { text: `🎁 ${request.name}` }), el('span', { class: 'reward-price', text: `🪙 ${request.price}` })]),
      el('div', { class: 'row' }, [
        el('button', { class: 'button button-primary', text: 'Zatwierdź', onClick: () => change(approveRequest(loadRewards(storage, child), request.at), `Zatwierdzone: ${request.name}.`) }),
        el('button', { class: 'button', text: 'Odrzuć', onClick: () => change(rejectRequest(loadRewards(storage, child), request.at), 'Prośba odrzucona, monety wróciły.') }),
      ]),
    ]));

    const bonusCoins = el('input', { class: 'text-input', type: 'number', inputmode: 'numeric', placeholder: 'Monety, np. 20 albo -20' });
    const bonusReason = el('input', { class: 'text-input', type: 'text', placeholder: 'Za co? np. piątka z klasówki' });
    const giveBonus = () => {
      const coins = Number.parseInt(bonusCoins.value, 10);
      if (!Number.isFinite(coins) || coins === 0) return;
      const reason = bonusReason.value.trim() || (coins > 0 ? 'premia' : 'kara');
      change(addBonus(loadRewards(storage, child), coins, reason), `${CHILDREN[child].name}: ${coins > 0 ? '+' : ''}${coins} monet.`);
    };

    const rows = state.rewards.map((reward) => ({
      reward,
      nameInput: el('input', { class: 'text-input', type: 'text', value: reward.name }),
      priceInput: el('input', { class: 'text-input price-input', type: 'number', inputmode: 'numeric', value: String(reward.price) }),
    }));
    const setRewards = (rewards, text) => change({ ...loadRewards(storage, child), rewards, settingsAt: new Date().toISOString() }, text);
    const editedRewards = () => rows
      .map(({ reward, nameInput, priceInput }) => ({ ...reward, name: nameInput.value.trim(), price: Number.parseInt(priceInput.value, 10) }))
      .filter((reward) => reward.name && reward.price > 0);

    const link = childLink(pagesUrl(child), config.token);
    const linkInfo = el('p', { class: 'muted', text: 'Otwórz ten link raz na telefonie dziecka (np. wyślij sobie i otwórz u niego). Nie pokazuj go nikomu innemu.' });
    const copyLink = async () => {
      try {
        await navigator.clipboard.writeText(link);
        linkInfo.textContent = 'Skopiowane. Otwórz ten link raz na telefonie dziecka.';
      } catch {
        linkInfo.textContent = 'Nie udało się skopiować – przytrzymaj link poniżej i skopiuj ręcznie.';
      }
    };

    return el('section', { class: 'child-panel' }, [
      el('h2', { text: `${CHILDREN[child].name} · 🪙 ${wallet.balance}` }),
      el('p', { text: `Za naukę: ${todayText(wallet)}` }),
      ...(CHILDREN[child].hasGameTime ? [gameTimeSummary(state.activity)] : []),
      ...(requests.length > 0 ? [el('h3', { text: 'Prosi o nagrodę' }), el('ul', { class: 'reward-list' }, requests)] : []),
      ...(wallet.tests.length > 0 ? [details('Nadchodzące sprawdziany', [testsList(wallet)])] : []),
      details('Ostatnie dni nauki', [el('p', { class: 'muted', text: `✅ dzień dał monety za naukę, ➖ nie (żaden dział na ${RULES.topicMinPercent}%, nie ten przedmiot albo limit tygodnia).` }), statsTable(state)]),
      details('Premia lub kara', [el('section', { class: 'stack' }, [bonusCoins, bonusReason, el('button', { class: 'button', text: 'Zapisz', onClick: giveBonus })])]),
      details('Nagrody i ceny', [
        el('p', { class: 'muted', text: `Za naukę: najwyżej ${RULES.dayMaxCoins} dziennie i ${RULES.weekMaxCoins} tygodniowo na każdy sprawdzian w oknie ${RULES.windowDays} dni (bez sprawdzianów – jedna pula ogólna), razem najwyżej ${RULES.dayTotalMaxCoins} dziennie i ${RULES.weekTotalMaxCoins} tygodniowo. Każdy sprawdzian lub kartkówka z testem w apce dodatkowo ${RULES.testSteps * RULES.testStepCoins} (bez limitu).` }),
        el('ul', { class: 'reward-edit' }, rows.map(({ reward, nameInput, priceInput }) => el('li', {}, [
          nameInput,
          priceInput,
          el('button', { class: 'link', text: 'usuń', onClick: () => setRewards(editedRewards().filter((item) => item.id !== reward.id), 'Nagroda usunięta.') }),
        ]))),
        el('section', { class: 'stack' }, [
          el('button', { class: 'button button-primary', text: 'Zapisz nagrody', onClick: () => setRewards(editedRewards(), 'Nagrody zapisane.') }),
          el('button', { class: 'button', text: '+ Dodaj nagrodę', onClick: () => setRewards([...editedRewards(), { id: `r${Date.now()}`, name: '🎁 Nowa nagroda', price: 100 }], 'Dodano nagrodę – zmień nazwę i cenę, potem „Zapisz nagrody”.') }),
        ]),
      ]),
      details('Historia monet', [historyList(state)]),
      details('Połącz telefon dziecka', [
        el('section', { class: 'stack' }, [
          el('button', { class: 'button', text: 'Kopiuj link', onClick: copyLink }),
          el('input', { class: 'text-input link-input', type: 'text', readonly: 'readonly', value: link }),
          linkInfo,
        ]),
      ]),
      el('p', { class: 'muted sync-line', 'data-child': child, text: syncText(storage, child) }),
    ]);
  }

  function refreshStatus() {
    for (const line of root.querySelectorAll('.sync-line')) line.textContent = syncText(storage, line.dataset.child);
  }

  function showPanel() {
    const config = loadSyncConfig(storage);
    const refresh = async () => {
      notice = undefined;
      await syncAll();
      showPanel();
    };
    show(root, [
      el('h1', { text: 'Strona rodzica' }),
      ...(notice ? [el('p', { class: 'notice', text: notice })] : []),
      el('button', { class: 'button', text: '🔄 Odśwież', onClick: refresh }),
      ...CHILD_IDS.map((child) => childSection(child, config)),
      details('Zasady monet', [rulesList()]),
      details('Zmień token', [el('button', { class: 'button', text: 'Wpisz nowy token', onClick: () => showSetup() })]),
    ]);
  }

  const config = loadSyncConfig(storage);
  if (config?.role === ROLE_CHILD) {
    show(root, [el('h1', { text: 'Strona rodzica' }), el('p', { text: 'To jest telefon dziecka. Stronę rodzica otwórz na swoim telefonie.' })]);
    return;
  }
  if (!config?.token) {
    showSetup();
    return;
  }
  showPanel();
  syncAll().then((results) => {
    // Odśwież ekran po pobraniu, chyba że rodzic już coś wpisuje.
    const active = document.activeElement;
    if (!(active instanceof HTMLInputElement) && results.length > 0 && !root.querySelector('details[open]')) showPanel();
    else refreshStatus();
  });
}
