import { scoreSession } from '../logic/stats.js';
import { el, formatDuration, show } from './dom.js';

const GREAT_PERCENT = 90;
const GOOD_PERCENT = 70;

function messageFor(percent) {
  if (percent >= GREAT_PERCENT) return '🏆 Super! Świetna robota!';
  if (percent >= GOOD_PERCENT) return '👍 Dobrze! Popraw jeszcze błędy poniżej.';
  return '💪 Ćwicz dalej – zobacz, co poszło nie tak.';
}

function mistakeItem(answer, question) {
  return el('li', { class: 'mistake' }, [
    el('p', { class: 'mistake-question', text: question.text || question.prompt }),
    el('p', { text: `Twoja odpowiedź: ${answer.given}` }),
    el('p', { class: 'feedback-answer', text: `Poprawnie: ${question.answers[0]}` }),
    el('p', { class: 'feedback-hint', text: question.hint }),
  ]);
}

/**
 * Podsumowanie rundy.
 * props: { session, questionsById, onAgain(), onHome(), extra? } – extra: np. ramka z monetami
 */
export function showResult(root, props) {
  const { session, questionsById, onAgain, onHome, extra } = props;
  const score = scoreSession(session);
  const wrong = session.answers.filter((answer) => !answer.isCorrect);
  const mistakes = el('section', {}, [
    el('h2', { text: 'Do poprawy' }),
    el('ul', { class: 'mistake-list' }, wrong.map((answer) => mistakeItem(answer, questionsById.get(answer.questionId)))),
  ]);

  show(root, [
    el('header', { class: 'hero' }, [
      el('h1', { text: session.mode === 'test' ? 'Wynik testu' : 'Koniec rundy' }),
      el('p', { class: 'score', text: `${score.correct} / ${score.total}  (${score.percent}%)` }),
      el('p', { text: messageFor(score.percent) }),
      el('p', { class: 'muted', text: `Czas: ${formatDuration(session.durationSeconds)}` }),
    ]),
    ...(extra ? [extra] : []),
    ...(wrong.length > 0 ? [mistakes] : []),
    el('section', { class: 'stack' }, [
      el('button', { class: 'button button-primary', text: 'Jeszcze raz', onClick: onAgain }),
      el('button', { class: 'button', text: 'Wróć na start', onClick: onHome }),
    ]),
  ]);
}
