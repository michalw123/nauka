import { timeToWords } from '../../logic/time-words.js';

const TIME_HINT =
  'past = po  •  to = za (do następnej godziny)  •  quarter = kwadrans  •  half past three = 3.30';
const TIMES = [
  [7, 15], [3, 30], [8, 0], [5, 45], [1, 20], [2, 40], [6, 10], [9, 30], [10, 0],
  [4, 50], [11, 5], [12, 25], [6, 45], [2, 15], [8, 30], [3, 55], [1, 35], [5, 0],
];

// [zdanie z luką, poprawne słowo, błędne opcje]
const GAP_SENTENCES = [
  ["It's 7.15. It's ___ past seven.", 'quarter', ['half', 'time', 'at']],
  ['What ___ is the party?', 'time', ['past', 'it', 'quarter']],
  ["It's 3.30. It's half ___ three.", 'past', ['to', 'at', 'time']],
  ["The film is ___ eight o'clock.", 'at', ['past', 'it', 'time']],
  ['What time is ___ now?', 'it', ['at', 'time', 'past']],
  ["It's 5.45. It's quarter ___ six.", 'to', ['past', 'at', 'half']],
  ["It's 9.30. It's ___ past nine.", 'half', ['quarter', 'time', 'to']],
  ["It's 10.00. It's ten ___.", "o'clock", ['past', 'to', 'time']],
  ["It's 2.40. It's twenty ___ three.", 'to', ['past', 'at', 'half']],
  ["It's 1.20. It's twenty ___ one.", 'past', ['to', 'at', 'quarter']],
  ['___ time is the football match?', 'What', ['Who', 'Is', 'Are']],
  ["The party is ___ five o'clock.", 'at', ['to', 'it', 'time']],
];

// Regułę o past / to pokazujemy tylko tam, gdzie luka dotyczy zapisu godziny.
const CLOCK_WORDS = ['past', 'to', 'quarter', 'half', "o'clock"];

function ruleFor(answer) {
  return CLOCK_WORDS.includes(answer) ? { rule: TIME_HINT } : {};
}

function wrapHour(hour) {
  return ((hour + 11) % 12) + 1;
}

function formatDigital(hour, minute) {
  return `${hour}.${String(minute).padStart(2, '0')}`;
}

/** Podobne, ale błędne zapisy godziny: pomylone past/to, sąsiednia godzina, kwadrans/pół. */
function buildTimeDistractors(hour, minute) {
  const answer = timeToWords(hour, minute);
  const candidates = [
    timeToWords(hour, (60 - minute) % 60),
    timeToWords(wrapHour(hour + 1), minute),
    timeToWords(hour, (minute + 30) % 60),
    timeToWords(wrapHour(hour - 1), minute),
    timeToWords(hour, (minute + 15) % 60),
  ];
  return [...new Set(candidates)].filter((candidate) => candidate !== answer);
}

const clockQuestions = TIMES.flatMap(([hour, minute]) => {
  const words = timeToWords(hour, minute);
  const digital = formatDigital(hour, minute);
  const hint = `${digital} = ${words}. ${TIME_HINT}`;
  return [
    {
      id: `time-pick-${hour}-${minute}`,
      topic: 'time',
      type: 'choice',
      prompt: 'Która to godzina po angielsku?',
      text: digital,
      answers: [words],
      distractors: buildTimeDistractors(hour, minute),
      hint,
    },
    {
      id: `time-write-${hour}-${minute}`,
      topic: 'time',
      type: 'type',
      prompt: 'Napisz godzinę słowami po angielsku',
      text: digital,
      answers: [words, `it's ${words}`, `it is ${words}`],
      hint,
    },
  ];
});

const gapQuestions = GAP_SENTENCES.flatMap(([text, answer, distractors], index) => [
  {
    id: `time-gap-pick-${index}`,
    topic: 'time',
    type: 'choice',
    prompt: 'Wybierz, co pasuje w lukę',
    text,
    answers: [answer],
    distractors,
    hint: TIME_HINT,
    ...ruleFor(answer),
  },
  {
    id: `time-gap-write-${index}`,
    topic: 'time',
    type: 'type',
    prompt: 'Wpisz brakujące słowo',
    text,
    answers: [answer],
    hint: TIME_HINT,
    ...ruleFor(answer),
  },
]);

export const TIME_QUESTIONS = [...clockQuestions, ...gapQuestions];
