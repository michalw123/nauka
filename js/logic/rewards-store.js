import { addActivity, emptyState, walletOf } from './rewards.js';

const PRICE_NOTE = /\s*\((do )?ok\. \d+ zł\)$/;

function keyOf(child) {
  return `skarbonka-${child}`;
}

/** Wczytuje skarbonkę dziecka; uzupełnia brakujące pola domyślnymi. */
export function loadRewards(storage, child) {
  const saved = JSON.parse(storage.getItem(keyOf(child)) ?? 'null');
  const state = { ...emptyState(child), ...(saved ?? {}) };
  // Starsze zapisy miały w nazwach nagród kwoty w złotych – nie pokazujemy ich.
  return { ...state, rewards: state.rewards.map((reward) => ({ ...reward, name: reward.name.replace(PRICE_NOTE, '') })) };
}

export function saveRewards(storage, child, state) {
  storage.setItem(keyOf(child), JSON.stringify(state));
}

/**
 * Zapisuje ukończoną rundę i zwraca, ile monet przybyło oraz nowy stan skarbonki.
 * round: { kind: 'practice' | 'test', correct, total, label }
 */
export function recordRound(storage, child, round, at = new Date()) {
  const before = loadRewards(storage, child);
  const after = addActivity(before, { at, ...round });
  saveRewards(storage, child, after);
  const walletAfter = walletOf(after, at);
  return { gained: walletAfter.balance - walletOf(before, at).balance, wallet: walletAfter };
}
