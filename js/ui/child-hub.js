import { withCalendar } from '../data/calendar.js';
import { childCalendar } from '../logic/librus-store.js';
import { refreshLibrusFile } from '../logic/librus-sync.js';
import { adoptLinkToken, syncChild } from '../logic/rewards-sync.js';
import { walletBar } from './rewards-view.js';
import { showSubjects } from './subject-view.js';

/**
 * Strona główna dziecka: przedmioty z kalendarzem (calendar.js + Librus), pasek skarbonki i synchronizacja.
 * Rysuje od razu z tego, co jest w telefonie, i jeszcze raz, gdy przyjdzie nowszy kalendarz z Librusa.
 */
export function openChildHub(root, storage, { child, title, subjects }) {
  if (adoptLinkToken(storage, window.location.hash)) history.replaceState(null, '', window.location.pathname);
  const render = () => {
    const { calendar, notices } = childCalendar(storage, child);
    showSubjects(root, {
      title,
      subjects: withCalendar(subjects, calendar),
      notices,
      onPick: (subject) => { window.location.href = `${subject.page}/`; },
      topBar: walletBar(storage, child, () => { window.location.href = `../skarbonka/?kto=${child}`; }),
    });
  };
  render();
  refreshLibrusFile(storage).then((isChanged) => { if (isChanged) render(); });
  syncChild(storage, child);
}
