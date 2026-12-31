import { dayKey } from '../logic/days.js';
import { gameTimeDays, gameTimeOf } from '../logic/game-time.js';
import { loadRewards } from '../logic/rewards-store.js';
import { CHANGE_EVENT } from '../logic/rewards-sync.js';
import { el } from './dom.js';
import { formatDay } from './rewards-view.js';

const TABLE_DAYS = 7;
const GRADE_FORMAT = new Intl.NumberFormat('pl-PL', { maximumFractionDigits: 1 });

function gradeText(averageGrade) {
  return averageGrade === null ? '–' : GRADE_FORMAT.format(averageGrade);
}

function nextStepText(time) {
  if (time.studyLeftToStart > 0) return `Jeszcze ${time.studyLeftToStart} min nauki i dostaniesz minuty grania.`;
  if (time.earnedMinutes >= time.capMinutes) return 'Masz dzisiejsze maksimum! 🎉';
  return `Jeszcze ${time.studyLeftToCap} min nauki na 5 lub 6 do maksimum (${time.capMinutes} min).`;
}

/** Kafelek dziecka „Dziś możesz grać”; sam się odświeża po synchronizacji. */
export function gameTimeCard(storage, child) {
  const card = el('section', { class: 'game-card' });
  const render = () => {
    const time = gameTimeOf(loadRewards(storage, child).activity, dayKey(new Date()));
    card.replaceChildren(
      el('p', { class: 'game-title' }, ['🎮 Dziś możesz grać: ', el('strong', { text: `${time.earnedMinutes} min` })]),
      el('p', { class: 'muted', text: `Uczyłeś się ${time.activeMinutes} min. Minuty są tylko na dziś.` }),
      el('progress', { max: String(time.capMinutes), value: String(time.earnedMinutes), 'aria-label': 'Minuty grania do dziennego limitu' }),
      el('p', { class: 'game-next', text: nextStepText(time) }),
    );
  };
  const handleChange = () => (card.isConnected ? render() : window.removeEventListener(CHANGE_EVENT, handleChange));
  window.addEventListener(CHANGE_EVENT, handleChange);
  render();
  return card;
}

/** Karta rodzica: dziś (nauka, średnia ocena, gra) i tabelka ostatnich dni. */
export function gameTimeSummary(activity, today = new Date()) {
  const days = gameTimeDays(activity, dayKey(today), TABLE_DAYS);
  const [now] = days;
  const head = el('tr', {}, ['Dzień', 'Nauka', 'Ocena', 'Gra'].map((text) => el('th', { text })));
  const rows = days.map((item) => el('tr', {}, [
    el('td', { text: formatDay(item.day) }),
    el('td', { text: `${item.activeMinutes} min` }),
    el('td', { text: gradeText(item.averageGrade) }),
    el('td', { text: `${item.earnedMinutes} min` }),
  ]));
  return el('section', { class: 'game-summary' }, [
    el('h3', { text: '🎮 Nauka i granie' }),
    el('p', { text: `Dziś: nauka ${now.activeMinutes} min · średnia ocena ${gradeText(now.averageGrade)} · gra ${now.earnedMinutes}/${now.capMinutes} min` }),
    el('div', { class: 'table-wrap' }, [el('table', {}, [el('thead', {}, [head]), el('tbody', {}, rows)])]),
  ]);
}
