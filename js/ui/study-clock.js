import { createActivityTimer } from '../logic/activity-timer.js';
import { el } from './dom.js';

const REFRESH_MS = 1000;
const INTERACTIONS = ['pointerdown', 'keydown', 'input']; // input: klawiatura w telefonie nie zawsze wysyła keydown

function clockText({ activeSeconds, isPaused }) {
  const pad = (number) => String(number).padStart(2, '0');
  const time = `${pad(Math.floor(activeSeconds / 60))}:${pad(activeSeconds % 60)}`;
  return isPaused ? `⏱ ${time} pauza` : `⏱ ${time}`;
}

/**
 * Zegar aktywnej nauki na czas rundy: { node, answer(isFast) → activeSeconds, stop() }.
 * stop() trzeba wywołać przy każdym wyjściu z rundy – zdejmuje nasłuch i odświeżanie.
 */
export function startStudyClock() {
  const timer = createActivityTimer({ isVisible: !document.hidden });
  const node = el('span', { class: 'study-clock' });
  const render = () => {
    const state = timer.read();
    node.textContent = clockText(state);
    node.classList.toggle('is-paused', state.isPaused);
  };
  const handleInteraction = () => { timer.interact(); render(); };
  const handleVisibility = () => { timer.setVisible(!document.hidden); render(); };

  for (const name of INTERACTIONS) document.addEventListener(name, handleInteraction, true);
  document.addEventListener('visibilitychange', handleVisibility);
  const interval = setInterval(render, REFRESH_MS);
  render();

  return {
    node,
    answer(isFast) {
      timer.answer(isFast);
      render();
      return timer.read().activeSeconds;
    },
    stop() {
      clearInterval(interval);
      for (const name of INTERACTIONS) document.removeEventListener(name, handleInteraction, true);
      document.removeEventListener('visibilitychange', handleVisibility);
    },
  };
}
