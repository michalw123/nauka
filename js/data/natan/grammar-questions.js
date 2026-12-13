import { buildGapPair } from '../builders/question-builders.js';

const NEGATIVE_FORMS = ["'m not", "isn't", "aren't"];
const NEGATIVE_HINT = "I → 'm not  •  he / she / it → isn't  •  we / you / they → aren't";
const SHORT_ANSWER_HINT =
  "W krótkiej odpowiedzi powtarzasz osobę i am / is / are: Yes, he is. No, they aren't.";
const QUESTION_HINT = 'W pytaniu am / is / are stoi na początku: Is he…? Are they…?';
const WH_HINT = 'Who = kto, What = co. „What is he like?” = Jaki on jest?';

// [zdanie z luką, poprawna forma]
const NEGATIVE_SENTENCES = [
  ['I ___ twelve.', "'m not"],
  ['She ___ from France.', "isn't"],
  ['They ___ ready.', "aren't"],
  ['It ___ quarter past four.', "isn't"],
  ['We ___ at school today.', "aren't"],
  ['You ___ from the USA.', "aren't"],
  ['Mickey ___ an actor.', "isn't"],
  ['The black bags ___ small.', "aren't"],
  ['I ___ an actor.', "'m not"],
  ['He ___ shy.', "isn't"],
  ['My shoes ___ new.', "aren't"],
  ['My hoodie ___ old.', "isn't"],
  ['I ___ at home today.', "'m not"],
  ['Tom and Anna ___ in class 4B.', "aren't"],
  ['My dress ___ yellow.', "isn't"],
  ['I ___ ready!', "'m not"],
  ['My sister ___ sporty.', "isn't"],
  ['The trainers ___ comfortable.', "aren't"],
];

// [pytanie i odpowiedź z luką, poprawne uzupełnienie, błędne opcje]
const SHORT_ANSWERS = [
  ['Are your friends quiet? No, ___.', "they aren't", ['they are', "he isn't", "it isn't"]],
  ['Is your brother helpful? Yes, ___.', 'he is', ['he are', 'she is', "he isn't"]],
  ['Are you ten? Yes, I ___.', 'am', ['is', 'are', "'m not"]],
  ['Is she shy? No, she ___.', "isn't", ["aren't", 'is', "'m not"]],
  ['Is he clever? Yes, he ___.', 'is', ['are', 'am', "isn't"]],
  ['Are you sporty? No, I ___.', "'m not", ["isn't", "aren't", 'am']],
  ['Are they from France? Yes, they ___.', 'are', ['is', 'am', "aren't"]],
  ['Is it a schoolday? No, it ___.', "isn't", ["aren't", "'m not", 'is']],
  ['Are we in the film? No, we ___.', "aren't", ["isn't", "'m not", 'are']],
  ['Is Anna from France? Yes, ___.', 'she is', ['he is', 'she are', "she isn't"]],
  ['Are Tom and Ben in your class? No, ___.', "they aren't", ["he isn't", 'they are', "we aren't"]],
  ['Is your jumper warm? Yes, ___.', 'it is', ['he is', 'they are', "it isn't"]],
  ['Are your shoes brown? No, ___.', "they aren't", ["it isn't", 'they are', "you aren't"]],
  ['Is Mr Jones your teacher? Yes, ___.', 'he is', ['she is', 'it is', "he isn't"]],
  ['Am I funny? Yes, you ___.', 'are', ['am', 'is', "aren't"]],
  ['___ he clever? Yes, he is.', 'Is', ['Are', 'Am', 'What']],
  ['___ they your trainers? Yes, they are.', 'Are', ['Is', 'Am', 'Who']],
  ['___ you at home? No, I’m not.', 'Are', ['Is', 'Am', 'What']],
  ['___ it half past ten? No, it isn’t.', 'Is', ['Are', 'Am', 'Who']],
];

// [pytanie z luką, poprawne słowo, błędne opcje]
const WH_QUESTIONS = [
  ["___ is he? He's a new student.", 'Who', ['What', 'Is', 'Are']],
  ["___ is it? It's a book.", 'What', ['Who', 'Is', 'Are']],
  ["What is she ___? She's shy.", 'like', ['is', 'who', 'are']],
  ["___ are they? They're chairs.", 'What', ['Who', 'Is', 'Am']],
  ["___ is she? She's Jess.", 'Who', ['What', 'Are', 'Am']],
  ["What ___ your friends like? They're funny.", 'are', ['is', 'am', 'who']],
];

const ORDER_SENTENCES = [
  'Are your friends quiet?',
  'Is your brother helpful?',
  'Are you ten?',
  'Are you sporty?',
  'Is your backpack red?',
  'Are your shoes brown?',
  'Is he in your class?',
  'Is she shy?',
  'Are they from France?',
  'Is it half past ten?',
  'Is your mum at home?',
  'Are the trainers yellow?',
  'What is your favourite film?',
  'Who is your favourite actor?',
  'What are your friends like?',
  'What is he like?',
];

const negativeQuestions = NEGATIVE_SENTENCES.flatMap(([text, answer], index) =>
  buildGapPair({
    id: `neg-${index}`,
    topic: 'negatives',
    text,
    answer,
    distractors: NEGATIVE_FORMS.filter((form) => form !== answer),
    hint: NEGATIVE_HINT,
    typePrompt: "Wpisz: 'm not, isn't albo aren't",
  }),
);

const shortAnswerQuestions = SHORT_ANSWERS.flatMap(([text, answer, distractors], index) =>
  buildGapPair({
    id: `short-${index}`,
    topic: 'questions',
    text,
    answer,
    distractors,
    hint: SHORT_ANSWER_HINT,
    typePrompt: 'Wpisz, co pasuje w lukę',
  }),
);

const whQuestions = WH_QUESTIONS.map(([text, answer, distractors], index) => ({
  id: `wh-${index}`,
  topic: 'questions',
  type: 'choice',
  prompt: 'Wybierz, co pasuje w lukę',
  text,
  answers: [answer],
  distractors,
  hint: WH_HINT,
  rule: WH_HINT,
}));

const orderQuestions = ORDER_SENTENCES.map((sentence, index) => ({
  id: `order-${index}`,
  topic: 'questions',
  type: 'order',
  prompt: 'Ułóż pytanie z wyrazów',
  text: '',
  answers: [sentence],
  hint: /^(What|Who)/.test(sentence) ? 'Najpierw What / Who, potem is / are.' : QUESTION_HINT,
}));

export const GRAMMAR_QUESTIONS = [
  ...negativeQuestions,
  ...shortAnswerQuestions,
  ...whQuestions,
  ...orderQuestions,
];
