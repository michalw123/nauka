import { el, show } from './dom.js';

/**
 * Ekran wyboru przedmiotu.
 * props: { subjects, onPick(subject), topBar? } – topBar: pasek skarbonki
 */
export function showSubjects(root, props) {
  const { subjects, onPick, topBar } = props;
  const card = (subject) => el('button', { class: 'topic-card subject-card', onClick: () => onPick(subject) }, [
    el('span', { class: 'topic-icon', text: subject.icon }),
    el('span', { class: 'topic-label', text: subject.label }),
    el('span', { class: 'muted', text: subject.description }),
  ]);

  show(root, [
    ...(topBar ? [topBar] : []),
    el('header', { class: 'hero' }, [
      el('h1', { text: 'Trening przed sprawdzianem' }),
      el('p', { text: 'Wybierz przedmiot. Poćwicz, a potem zrób test!' }),
    ]),
    el('section', { class: 'stack' }, subjects.map(card)),
  ]);
}
