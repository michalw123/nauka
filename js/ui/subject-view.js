import { splitByTestDate, testDayLabel } from '../logic/upcoming.js';
import { el, show } from './dom.js';

const NOTICE_TEXT = {
  practice: 'Poćwicz w teście w apce',
  missing: 'Brak testu – poproś tatę',
  deadline: 'Termin',
};

/**
 * Ekran wyboru przedmiotu: na górze nadchodzące sprawdziany, pod spodem zwinięte „Już za nami”.
 * props: { subjects, onPick(subject), notices?, topBar?, title? } – topBar: pasek skarbonki;
 * notices: wpisy z Librusa bez własnego testu (patrz applyLibrus), wplecione w nadchodzące według daty.
 * Przedmiot z testDate ('RRRR-MM-DD') jest nadchodzący do dnia sprawdzianu włącznie.
 */
export function showSubjects(root, props) {
  const { subjects, onPick, notices = [], topBar, title } = props;
  const { upcoming, past } = splitByTestDate(subjects);
  const card = (subject) => el('button', { class: 'topic-card subject-card', onClick: () => onPick(subject) }, [
    ...(upcoming.includes(subject) ? [el('span', { class: 'test-day', text: `📅 ${testDayLabel(subject.testDate)}` })] : []),
    el('span', { class: 'topic-icon', text: subject.icon }),
    el('span', { class: 'topic-label', text: subject.label }),
    el('span', { class: 'muted', text: subject.description }),
  ]);
  const noticeCard = (notice) => {
    const subject = subjects.find((item) => item.id === notice.subjectId);
    const content = [
      el('span', { class: 'test-day', text: `📅 ${testDayLabel(notice.date)} · ${notice.kindLabel}` }),
      el('span', { class: 'topic-label', text: notice.subject }),
      ...(notice.scope ? [el('span', { class: 'muted', text: notice.scope })] : []),
      el('span', { class: 'notice-status', text: subject ? `${NOTICE_TEXT[notice.status]}: ${subject.label}` : NOTICE_TEXT[notice.status] }),
    ];
    return subject
      ? el('button', { class: 'topic-card subject-card', onClick: () => onPick(subject) }, content)
      : el('div', { class: 'topic-card subject-card notice-card' }, content);
  };
  const coming = [
    ...upcoming.map((subject) => ({ date: subject.testDate, node: card(subject) })),
    ...notices.map((notice) => ({ date: notice.date, node: noticeCard(notice) })),
  ].sort((a, b) => a.date.localeCompare(b.date));

  const comingSection = coming.length > 0
    ? el('section', { class: 'stack' }, coming.map((item) => item.node))
    : el('p', { class: 'muted', text: 'Na razie nie ma zapowiedzianych sprawdzianów. 🎉' });
  const pastSection = past.length > 0
    ? [el('details', { class: 'fold past-tests', ...(coming.length === 0 ? { open: 'open' } : {}) }, [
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
