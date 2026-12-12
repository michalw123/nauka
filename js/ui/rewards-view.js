import { CHILDREN, RULES, addBonus, historyOf, redeem, walletOf } from '../logic/rewards.js';
import { loadRewards, saveRewards } from '../logic/rewards-store.js';
import { CHANGE_EVENT, DEFAULT_REPO, loadSyncConfig, loadSyncStatus, saveSyncConfig, syncChild } from '../logic/rewards-sync.js';
import { el, show } from './dom.js';

const MAX_HISTORY = 40;
const DAY_FORMAT = new Intl.DateTimeFormat('pl-PL', { day: 'numeric', month: 'short' });

function formatDay(day) {
  const [year, month, date] = day.split('-').map(Number);
  return DAY_FORMAT.format(new Date(year, month - 1, date));
}

function coinsText(coins) {
  return `${coins} ${coins === 1 ? 'moneta' : [2, 3, 4].includes(coins % 10) && ![12, 13, 14].includes(coins % 100) ? 'monety' : 'monet'}`;
}

function todayText(wallet) {
  if (wallet.isLearningDay) return 'dziś zaliczone ✅';
  return `dziś jeszcze ${wallet.missingToday} dobrych odp.`;
}

const TIME_FORMAT = new Intl.DateTimeFormat('pl-PL', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });

/** Krótka informacja, czy monety są zapisane w GitHubie. */
function syncText(storage, child) {
  if (!loadSyncConfig(storage)?.token) return '⚠️ Monety tylko na tym telefonie – rodzic może włączyć zapis w GitHub';
  const status = loadSyncStatus(storage, child);
  if (!status) return '☁️ Łączę z GitHubem…';
  const when = status.at ? TIME_FORMAT.format(new Date(status.at)) : 'jeszcze nigdy';
  return status.ok ? `☁️ Zapisane w GitHub (${when})` : `⚠️ ${status.error} Ostatni zapis: ${when}`;
}

/** Pasek skarbonki na ekranach startowych; sam się odświeża po synchronizacji. */
export function walletBar(storage, child, onOpen) {
  const bar = el('button', { class: 'wallet-bar', onClick: onOpen });
  const render = () => {
    const wallet = walletOf(loadRewards(storage, child));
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

/** Ramka z monetami na ekranie wyniku rundy. */
export function roundRewardBox({ gained, wallet }) {
  const lines = [];
  if (gained > 0) lines.push(el('p', { class: 'reward-gained', text: `+${coinsText(gained)}! 🎉` }));
  if (!wallet.isLearningDay) {
    lines.push(el('p', { text: `Jeszcze ${wallet.missingToday} dobrych odpowiedzi i dostajesz ${RULES.dayCoins} monet za dzisiaj.` }));
  } else if (gained === 0) {
    lines.push(el('p', { text: 'Dzisiejsze monety za naukę już masz. Dobry test może dać jeszcze premię.' }));
  }
  lines.push(el('p', { class: 'muted', text: `W skarbonce: 🪙 ${wallet.balance}` }));
  return el('section', { class: 'reward-box' }, lines);
}

function rulesList() {
  return el('ul', { class: 'rules' }, [
    el('li', { text: `🪙 ${RULES.dayCoins} monet za dzień nauki (min. ${RULES.dayMinCorrect} dobrych odpowiedzi tego dnia)` }),
    el('li', { text: `📝 +${RULES.testGoodCoins} za test na ${RULES.testGoodPercent}% lub więcej, +${RULES.testGreatCoins} za ${RULES.testGreatPercent}% (liczy się najlepszy test dnia)` }),
    el('li', { text: `🔥 +${RULES.weekCoins} za ${RULES.weekGoalDays} dni nauki w jednym tygodniu` }),
  ]);
}

function historyList(state) {
  const items = historyOf(state).slice(0, MAX_HISTORY);
  if (items.length === 0) return el('p', { class: 'muted', text: 'Jeszcze nic. Pierwsze monety po pierwszym dniu nauki!' });
  return el('ul', { class: 'history' }, items.map((item) => el('li', {}, [
    el('span', { class: 'muted', text: formatDay(item.day) }),
    el('span', { text: item.text }),
    el('span', { class: item.coins >= 0 ? 'coins-plus' : 'coins-minus', text: `${item.coins >= 0 ? '+' : ''}${item.coins}` }),
  ])));
}

function pinInput(placeholder = 'PIN rodzica') {
  return el('input', { class: 'text-input pin-input', type: 'password', inputmode: 'numeric', autocomplete: 'off', placeholder });
}

function rewardCard(reward, balance, onRedeem) {
  const percent = Math.min(100, Math.round((balance / reward.price) * 100));
  const isAffordable = balance >= reward.price;
  const area = el('div', { class: 'redeem-area' });
  const message = el('p', { class: 'redeem-message' });

  const openPin = () => {
    const input = pinInput();
    const confirm = el('button', { class: 'button button-primary', text: 'Zatwierdź' });
    const submit = () => {
      const error = onRedeem(reward.id, input.value.trim());
      if (error) message.textContent = error;
    };
    confirm.addEventListener('click', submit);
    input.addEventListener('keydown', (event) => { if (event.key === 'Enter') submit(); });
    area.replaceChildren(el('p', { class: 'muted', text: 'Daj telefon tacie – on wpisuje PIN.' }), input, confirm, message);
    input.focus();
  };

  area.append(isAffordable
    ? el('button', { class: 'button button-primary', text: 'Odbieram! 🎁', onClick: openPin })
    : el('p', { class: 'muted', text: `Brakuje ${reward.price - balance}` }));

  return el('li', { class: isAffordable ? 'reward-card is-ready' : 'reward-card' }, [
    el('div', { class: 'reward-head' }, [
      el('span', { class: 'reward-name', text: reward.name }),
      el('span', { class: 'reward-price', text: `🪙 ${reward.price}` }),
    ]),
    el('progress', { max: '100', value: String(percent) }),
    area,
  ]);
}

/**
 * Ekran skarbonki dla dziecka i panel rodzica (za PIN-em).
 * onBack: powrót do aplikacji; bez niego nie ma przycisku powrotu.
 */
export function openRewards(root, storage, child, onBack) {
  const name = CHILDREN[child]?.name ?? '';
  let screen = 'kid';
  let kidNotice;
  const load = () => loadRewards(storage, child);
  const sync = () => syncChild(storage, child).then(() => {
    // Odśwież ekran dziecka, ale nie w trakcie wpisywania PIN-u.
    if (screen === 'kid' && !root.querySelector('.pin-input')) showKid(kidNotice);
  });
  const save = (state) => { saveRewards(storage, child, state); sync(); };
  const saveSettings = (changes) => save({ ...load(), ...changes, settingsAt: new Date().toISOString() });
  const back = () => (onBack ? [el('button', { class: 'link', text: '← Wróć', onClick: onBack })] : []);

  function showKid(notice) {
    screen = 'kid';
    kidNotice = notice;
    const state = load();
    const wallet = walletOf(state);
    const handleRedeem = (rewardId, pin) => {
      try {
        const next = redeem(state, rewardId, pin);
        save(next);
        const reward = state.rewards.find((item) => item.id === rewardId);
        showKid(`🎉 Odebrane: ${reward.name}. Brawo, zasłużone!`);
        return null;
      } catch (error) {
        return error.message;
      }
    };
    const rewards = [...state.rewards].sort((a, b) => a.price - b.price);

    show(root, [
      ...back(),
      el('header', { class: 'hero' }, [
        el('h1', { text: `🐷 Skarbonka${name ? ` – ${name}` : ''}` }),
        el('p', { class: 'score', text: `🪙 ${wallet.balance}` }),
        el('p', { text: `${todayText(wallet)} · w tym tygodniu ${wallet.weekDays}/${wallet.weekGoal} dni nauki` }),
      ]),
      ...(notice ? [el('p', { class: 'notice', text: notice })] : []),
      el('h2', { text: 'Nagrody' }),
      el('ul', { class: 'reward-list' }, rewards.map((reward) => rewardCard(reward, wallet.balance, handleRedeem))),
      el('h2', { text: 'Jak zdobywać monety' }),
      rulesList(),
      el('h2', { text: 'Historia' }),
      historyList(state),
      el('p', { class: 'muted sync-line', text: syncText(storage, child) }),
      el('footer', {}, [el('button', { class: 'link', text: 'Dla rodzica (PIN)', onClick: askParentPin })]),
    ]);
  }

  function askParentPin() {
    screen = 'pin';
    const state = load();
    const input = pinInput(state.pin ? 'PIN' : 'Nowy PIN (min. 4 cyfry)');
    const message = el('p', { class: 'redeem-message' });
    const submit = () => {
      const value = input.value.trim();
      if (!state.pin) {
        if (!/^\d{4,}$/.test(value)) { message.textContent = 'PIN to co najmniej 4 cyfry.'; return; }
        saveSettings({ pin: value });
        showParent('PIN ustawiony. Nie pokazuj go dzieciom 🙂');
        return;
      }
      if (value === state.pin) showParent();
      else message.textContent = 'Zły PIN.';
    };
    input.addEventListener('keydown', (event) => { if (event.key === 'Enter') submit(); });
    show(root, [
      el('button', { class: 'link', text: '← Wróć', onClick: () => showKid() }),
      el('h1', { text: 'Dla rodzica' }),
      el('p', { text: state.pin ? 'Wpisz PIN.' : 'Ustaw PIN. Będzie potrzebny do odbioru nagród i do tego panelu.' }),
      el('section', { class: 'stack' }, [input, el('button', { class: 'button button-primary', text: 'Dalej', onClick: submit }), message]),
    ]);
    input.focus();
  }

  function showParent(notice) {
    screen = 'parent';
    const state = load();
    const wallet = walletOf(state);

    const bonusCoins = el('input', { class: 'text-input', type: 'number', inputmode: 'numeric', placeholder: 'Monety, np. 20 albo -20' });
    const bonusReason = el('input', { class: 'text-input', type: 'text', placeholder: 'Za co? np. piątka z klasówki' });
    const giveBonus = () => {
      const coins = Number.parseInt(bonusCoins.value, 10);
      if (!Number.isFinite(coins) || coins === 0) return;
      save(addBonus(load(), coins, bonusReason.value.trim() || (coins > 0 ? 'premia' : 'kara')));
      showParent(`${coins > 0 ? 'Dodano' : 'Odjęto'} ${Math.abs(coins)} monet.`);
    };

    const rewardRows = state.rewards.map((reward) => {
      const nameInput = el('input', { class: 'text-input', type: 'text', value: reward.name });
      const priceInput = el('input', { class: 'text-input price-input', type: 'number', inputmode: 'numeric', value: String(reward.price) });
      return { reward, nameInput, priceInput };
    });
    const saveRewardsList = () => {
      const rewards = rewardRows
        .map(({ reward, nameInput, priceInput }) => ({ ...reward, name: nameInput.value.trim(), price: Number.parseInt(priceInput.value, 10) }))
        .filter((reward) => reward.name && reward.price > 0);
      saveSettings({ rewards });
      showParent('Nagrody zapisane.');
    };
    const removeReward = (id) => {
      saveSettings({ rewards: load().rewards.filter((reward) => reward.id !== id) });
      showParent('Nagroda usunięta.');
    };
    const addReward = () => {
      const rewards = [...load().rewards, { id: `r${Date.now()}`, name: '🎁 Nowa nagroda', price: 100 }];
      saveSettings({ rewards });
      showParent('Dodano nagrodę – zmień nazwę i cenę, potem „Zapisz nagrody”.');
    };

    const newPin = pinInput('Nowy PIN');
    const changePin = () => {
      const value = newPin.value.trim();
      if (!/^\d{4,}$/.test(value)) return;
      saveSettings({ pin: value });
      showParent('PIN zmieniony.');
    };

    const config = loadSyncConfig(storage);
    const repoInput = el('input', { class: 'text-input', type: 'text', value: config?.repo ?? DEFAULT_REPO, autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false' });
    const tokenInput = el('input', { class: 'text-input', type: 'password', autocomplete: 'off', placeholder: config?.token ? 'Token zapisany (wpisz nowy, by zmienić)' : 'Token GitHub (github_pat_…)' });
    const syncMessage = el('p', { class: 'muted', text: syncText(storage, child) });
    const connect = async () => {
      const token = tokenInput.value.trim() || config?.token;
      const repo = repoInput.value.trim();
      if (!token || !/^[\w.-]+\/[\w.-]+$/.test(repo)) { syncMessage.textContent = 'Wpisz repozytorium (np. michalw123/skarbonka-dane) i token.'; return; }
      saveSyncConfig(storage, { repo, token });
      syncMessage.textContent = 'Łączę…';
      const result = await syncChild(storage, child);
      if (screen === 'parent') showParent(result.ok ? '☁️ Połączone – monety są zapisane w GitHubie.' : undefined);
    };

    show(root, [
      el('button', { class: 'link', text: '← Skarbonka', onClick: () => showKid() }),
      el('h1', { text: `Panel rodzica${name ? ` – ${name}` : ''}` }),
      ...(notice ? [el('p', { class: 'notice', text: notice })] : []),
      el('p', { text: `Saldo: 🪙 ${wallet.balance}. Zarobione łącznie: ${wallet.earnings.reduce((total, entry) => total + entry.coins, 0)}.` }),

      el('h2', { text: 'Premia lub kara' }),
      el('section', { class: 'stack' }, [bonusCoins, bonusReason, el('button', { class: 'button', text: 'Zapisz', onClick: giveBonus })]),

      el('h2', { text: 'Nagrody i ceny' }),
      el('p', { class: 'muted', text: `Regularny miesiąc (5 dni nauki w tygodniu + testy) daje ok. 450–550 monet.` }),
      el('ul', { class: 'reward-edit' }, rewardRows.map(({ reward, nameInput, priceInput }) => el('li', {}, [
        nameInput,
        priceInput,
        el('button', { class: 'link', text: 'usuń', onClick: () => removeReward(reward.id) }),
      ]))),
      el('section', { class: 'stack' }, [
        el('button', { class: 'button button-primary', text: 'Zapisz nagrody', onClick: saveRewardsList }),
        el('button', { class: 'button', text: '+ Dodaj nagrodę', onClick: addReward }),
      ]),

      el('h2', { text: 'Zapis w GitHub' }),
      el('p', { class: 'muted', text: 'Monety zapisują się w prywatnym repozytorium. Na nowym telefonie wystarczy wpisać tu token, a wszystko wróci.' }),
      el('section', { class: 'stack' }, [
        repoInput,
        tokenInput,
        el('button', { class: 'button button-primary', text: config?.token ? 'Zapisz teraz' : 'Połącz z GitHub', onClick: connect }),
        syncMessage,
      ]),

      el('h2', { text: 'Zmień PIN' }),
      el('section', { class: 'stack' }, [newPin, el('button', { class: 'button', text: 'Zmień PIN', onClick: changePin })]),

      el('h2', { text: 'Zasady' }),
      rulesList(),
      el('h2', { text: 'Historia' }),
      historyList(state),
    ]);
  }

  showKid();
  sync();
}
