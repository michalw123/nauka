import { buildWordQuestions } from '../builders/question-builders.js';
import { ADJECTIVES, CLOTHES, PHRASES } from './word-lists.js';

// [temat, zdanie z luką, poprawne słowo, błędne słowo]
const CONTEXT_SENTENCES = [
  ['adjectives', 'These trainers are ___.', 'comfortable', 'kind'],
  ['adjectives', 'My winter jumper is ___.', 'warm', 'shy'],
  ['adjectives', 'My brother is good at maths. He is ___.', 'clever', 'shy'],
  ['adjectives', "My sister is ___. She doesn't talk much.", 'quiet', 'sporty'],
  ['adjectives', 'Tom is good at football. He is ___.', 'sporty', 'shy'],
  ['adjectives', 'Anna always helps her mum. She is ___.', 'helpful', 'funny'],
  ['adjectives', 'My shirt and trousers for the party are ___.', 'smart', 'shy'],
  ['adjectives', 'Ben tells jokes. He is ___.', 'funny', 'quiet'],
  ['adjectives', 'Eva says hello to everyone. She is ___.', 'friendly', 'shy'],
  ['adjectives', "Kate is ___. She doesn't like talking to new people.", 'shy', 'funny'],
  ['adjectives', 'My teacher is nice to everyone. She is ___.', 'kind', 'sporty'],
  ['adjectives', "It's cold today. My jacket is ___.", 'warm', 'funny'],
  ['clothes', 'I wear my ___ on my head.', 'cap', 'skirt'],
  ['clothes', 'I wear ___ on my feet.', 'socks', 'shorts'],
  ['clothes', 'My ___ are for running. They are sporty shoes.', 'trainers', 'trousers'],
  ['clothes', "It's cold. Where is my warm ___?", 'jumper', 'T-shirt'],
  ['clothes', 'Lily is in a yellow ___. She is at a party.', 'dress', 'socks'],
  ['clothes', "It's hot. I'm in a T-shirt and ___.", 'shorts', 'jacket'],
];

// [temat, słowo z brakującymi literami, całe słowo, znaczenie]
const MISSING_LETTERS = [
  ['clothes', 'j_ck_t', 'jacket', 'kurtka'],
  ['clothes', 'dr_ss', 'dress', 'sukienka'],
  ['clothes', 'shi_t', 'shirt', 'koszula'],
  ['clothes', 'tr_us_rs', 'trousers', 'spodnie'],
  ['clothes', 'h_odi_', 'hoodie', 'bluza z kapturem'],
  ['clothes', 'j_mp_r', 'jumper', 'sweter'],
  ['clothes', 'tr_in_rs', 'trainers', 'trampki'],
  ['clothes', 'sk_rt', 'skirt', 'spódnica'],
  ['clothes', 'so_ks', 'socks', 'skarpetki'],
  ['clothes', 'sh_es', 'shoes', 'buty'],
  ['clothes', 'je_ns', 'jeans', 'dżinsy'],
  ['adjectives', 'h_lpf_l', 'helpful', 'pomocny'],
  ['adjectives', 'sp_rty', 'sporty', 'wysportowany'],
  ['adjectives', 'qu_e_', 'quiet', 'cichy'],
  ['adjectives', 'cl_v_r', 'clever', 'bystry'],
  ['adjectives', 'fr_endl_', 'friendly', 'przyjazny'],
  ['adjectives', 'c_mfort_ble', 'comfortable', 'wygodny'],
  ['adjectives', 'fu_ny', 'funny', 'zabawny'],
  ['adjectives', 'k_nd', 'kind', 'miły'],
  ['adjectives', 'sm_rt', 'smart', 'elegancki'],
  ['adjectives', 'wa_m', 'warm', 'ciepły'],
];

const contextQuestions = CONTEXT_SENTENCES.map(([topic, text, answer, wrong], index) => ({
  id: `${topic}-context-${index}`,
  topic,
  type: 'choice',
  prompt: 'Wybierz właściwe słowo',
  text,
  answers: [answer],
  distractors: [wrong],
  hint: `Pasuje: ${answer}.`,
}));

const letterQuestions = MISSING_LETTERS.map(([topic, gapped, answer, polish]) => ({
  id: `${topic}-letters-${answer}`,
  topic,
  type: 'type',
  prompt: `Wpisz całe słowo (${polish})`,
  text: gapped.split('').join(' '),
  answers: [answer],
  hint: `${answer} = ${polish}`,
}));

export const VOCABULARY_QUESTIONS = [
  ...buildWordQuestions(CLOTHES, 'clothes'),
  ...buildWordQuestions(ADJECTIVES, 'adjectives'),
  ...buildWordQuestions(PHRASES, 'phrases'),
  ...contextQuestions,
  ...letterQuestions,
];
