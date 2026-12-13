import { normalizeText as normalize } from './normalize-text.js';

function withoutApostrophes(value) {
  return value.replace(/\s?'/g, '');
}

/**
 * Sprawdza odpowiedź. Brak apostrofu (isnt zamiast isn't) zaliczamy,
 * ale zgłaszamy przez hasApostropheSlip, żeby przypomnieć o apostrofie.
 */
export function checkAnswer(question, given) {
  const normalizedGiven = normalize(given);
  const accepted = question.answers.map(normalize);
  if (accepted.includes(normalizedGiven)) {
    return { isCorrect: true, hasApostropheSlip: false };
  }
  const hasApostropheSlip = accepted
    .map(withoutApostrophes)
    .includes(withoutApostrophes(normalizedGiven));
  return { isCorrect: hasApostropheSlip, hasApostropheSlip };
}
