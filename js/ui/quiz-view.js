import { buildHint } from '../logic/build-hint.js';
import { checkAnswer } from '../logic/check-answer.js';
import { renderAnswerInput } from './answer-inputs.js';
import { el, show } from './dom.js';
import { renderFigure } from './figure-view.js';

const APOSTROPHE_NOTE = 'Dobrze, ale pamiętaj o apostrofie!';
const LONG_TEXT_LENGTH = 45;

function textClass(text) {
  return text.length > LONG_TEXT_LENGTH ? 'question-text is-long' : 'question-text';
}

function questionCard(question) {
  return el('div', { class: 'question' }, [
    el('p', { class: 'question-prompt', text: question.prompt }),
    ...(question.text ? [el('p', { class: textClass(question.text), text: question.text })] : []),
    ...(question.figure ? [renderFigure(question.figure)] : []),
  ]);
}

function feedbackPanel(question, given, result, onNext) {
  const title = result.isCorrect ? '✅ Dobrze!' : '❌ Jeszcze nie.';
  const lines = [el('p', { class: 'feedback-title', text: title })];
  if (result.hasApostropheSlip) lines.push(el('p', { text: APOSTROPHE_NOTE }));
  if (!result.isCorrect) lines.push(el('p', { text: `Twoja odpowiedź: ${given}` }));
  if (!result.isCorrect || result.hasApostropheSlip) {
    lines.push(el('p', { class: 'feedback-answer', text: `Poprawnie: ${question.answers[0]}` }));
    lines.push(el('p', { class: 'feedback-hint', text: question.hint }));
  }
  const next = el('button', { class: 'button button-primary', text: 'Dalej', onClick: onNext });
  queueMicrotask(() => next.focus());
  return el('div', { class: result.isCorrect ? 'feedback is-good' : 'feedback is-bad' }, [...lines, next]);
}

/**
 * Przebieg rundy pytań.
 * props: { title, questions, hasFeedback, onAnswer(question, given, isCorrect, hasUsedHint, elapsedMs),
 *          onFinish(), onQuit(), clock? } – clock: element zegara nauki w nagłówku.
 * hasFeedback: true w ćwiczeniach (przycisk podpowiedzi i wyjaśnienie po pytaniu), false w teście.
 */
export function showQuiz(root, props) {
  const { title, questions, hasFeedback, onAnswer, onFinish, onQuit, clock } = props;
  let index = 0;
  let hasUsedHint = false;
  let shownAtMs = Date.now();

  function header() {
    const progress = el('progress', { max: String(questions.length), value: String(index) });
    return el('header', { class: 'quiz-header' }, [
      el('button', { class: 'link', text: '← Zakończ', onClick: onQuit }),
      el('span', {}, [`${title} • ${index + 1} / ${questions.length}`, ...(clock ? [' ', clock] : [])]),
      progress,
    ]);
  }

  function goNext() {
    index += 1;
    if (index >= questions.length) onFinish();
    else renderQuestion();
  }

  function hintArea(question) {
    const area = el('div', { class: 'hint-area' });
    const handleHint = () => {
      hasUsedHint = true;
      area.replaceChildren(el('p', { class: 'hint-text', text: `💡 ${buildHint(question)}` }));
    };
    area.append(el('button', { class: 'link', text: '💡 Nie wiem – podpowiedź', onClick: handleHint }));
    return area;
  }

  function handleAnswer(given) {
    const question = questions[index];
    const result = checkAnswer(question, given);
    onAnswer(question, given, result.isCorrect, hasUsedHint, Date.now() - shownAtMs);
    if (!hasFeedback) {
      goNext();
      return;
    }
    show(root, [header(), questionCard(question), feedbackPanel(question, given, result, goNext)]);
  }

  function renderQuestion() {
    const question = questions[index];
    hasUsedHint = false;
    shownAtMs = Date.now();
    show(root, [
      header(),
      questionCard(question),
      renderAnswerInput(question, handleAnswer),
      ...(hasFeedback ? [hintArea(question)] : []),
    ]);
  }

  renderQuestion();
}
