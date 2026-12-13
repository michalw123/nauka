import { ALL_QUESTIONS, TOPICS } from './all-questions.js';
import { MATH_QUESTIONS, MATH_TOPICS } from './math-questions.js';
import { MULDIV_QUESTIONS, MULDIV_TOPICS } from './muldiv-questions.js';
import { NARNIA_QUESTIONS, NARNIA_TOPICS } from './narnia-questions.js';
import { NATURE_LAND_QUESTIONS } from './nature-land-questions.js';
import { NATURE_LIFE_QUESTIONS } from './nature-life-questions.js';
import { NATURE_MATTER_QUESTIONS } from './nature-matter-questions.js';
import { UNIT3_QUESTIONS, UNIT3_TOPICS } from './unit3-questions.js';

// testCount: ile pytań z tematu trafia do testu (razem 20).
const NATURE_TOPICS = [
  { id: 'matter', label: 'Materia i stany skupienia', icon: '🧪', testCount: 3 },
  { id: 'solids', label: 'Ciała stałe', icon: '🧱', testCount: 3 },
  { id: 'landforms', label: 'Formy terenu', icon: '⛰️', testCount: 3 },
  { id: 'rocks', label: 'Skały', icon: '🪨', testCount: 3 },
  { id: 'soil', label: 'Gleba', icon: '🌱', testCount: 3 },
  { id: 'home', label: 'Rośliny i zwierzęta w domu', icon: '🏠', testCount: 2 },
  { id: 'local', label: 'Rośliny i zwierzęta w okolicy', icon: '🌳', testCount: 3 },
];

export const SUBJECTS = [
  {
    id: 'narnia',
    testDate: '2026-12-14',
    label: 'Polski – Opowieści z Narnii',
    icon: '🦁',
    description: 'Lew, czarownica i stara szafa: bohaterowie, wydarzenia, autor',
    topics: NARNIA_TOPICS,
    questions: NARNIA_QUESTIONS,
  },
  {
    id: 'muldiv',
    testDate: '2026-12-17',
    label: 'Matematyka – mnożenie i dzielenie',
    icon: '➗',
    description: 'W pamięci, z zerami, po kawałku i zadania tekstowe',
    topics: MULDIV_TOPICS,
    questions: MULDIV_QUESTIONS,
  },
  {
    id: 'english3',
    label: 'Angielski – Unit 3',
    icon: '🎸',
    description: 'Our things: rzeczy, meble, przyimki, ceny, my/your, whose, this/that',
    topics: UNIT3_TOPICS,
    questions: UNIT3_QUESTIONS,
  },
  {
    id: 'english',
    label: 'Angielski – Unit 2',
    icon: '🇬🇧',
    description: 'Clothes, adjectives, be and time',
    topics: TOPICS,
    questions: ALL_QUESTIONS,
  },
  {
    id: 'nature',
    label: 'Przyroda',
    icon: '🌍',
    description: 'Materia, formy terenu, skały, gleba, rośliny i zwierzęta',
    topics: NATURE_TOPICS,
    questions: [...NATURE_MATTER_QUESTIONS, ...NATURE_LAND_QUESTIONS, ...NATURE_LIFE_QUESTIONS],
  },
  {
    id: 'math',
    label: 'Matematyka – mnożenie do 100',
    icon: '🔢',
    description: 'Tabliczka mnożenia od 2 do 10',
    topics: MATH_TOPICS,
    questions: MATH_QUESTIONS,
  },
];
