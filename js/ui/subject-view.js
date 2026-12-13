import { splitByTestDate, testDayLabel } from '../logic/upcoming.js';
import { el, show } from './dom.js';

/**
 * Ekran wyboru przedmiotu: na górze nadchodzące sprawdziany, pod spodem zwinięte „Już za nami”.
 * props: { subjects, onPick(subject), topBar?, title? } – topBar: pasek skarbonki.
 * Przedmiot z testDate ('RRRR-MM-DD') jest nadchodzący do dnia sprawdzianu włącznie.
 */
export function showSubjects(root, props) {
  const { subjects, onPick, topBar, title } = props;
  const { upcoming, past } = splitByTestDate(subjects);
  const card = (subject) => el('button', { class: 'topic-card subject-card', onClick: () => onPick(subject) }, [
    ...(upcoming.includes(subject) ? [el('span', { class: 'test-day', text: `📅 ${testDayLabel(subject.testDate)}` })] : []),
    el('span', { class: 'topic-icon', text: subject.icon }),
    el('span', { class: 'topic-label', text: subject.label }),
    el('span', { class: 'muted', text: subject.description }),
  ]);

  const comingSection = upcoming.length > 0
    ? el('section', { class: 'stack' }, upcoming.map(card))
    : el('p', { class: 'muted', text: 'Na razie nie ma zapowiedzianych sprawdzianów. 🎉' });
  const pastSection = past.length > 0
    ? [el('details', { class: 'fold past-tests', ...(upcoming.length === 0 ? { open: 'open' } : {}) }, [
      el('summary', { text: `Już za nami (${past.length})` }),
      el('section', { class: 'stack' }, past.map(card)),
    ])]
    : [];

  show(root, [
    ...(topBar ? [topBar] : []),
    el('header', { class: 'hero' }, [
      el('h1', { text: title ?? 'Trening przed sprawdzianem' }),
      el('p', { text: 'Poćwicz, a potem zrób test!' }),
    ]),
    el('h2', { text: 'Nadchodzące' }),
    comingSection,
    ...pastSection,
  ]);
}
