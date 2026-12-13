import { GRAMMAR_QUESTIONS } from './grammar-questions.js';
import { TIME_QUESTIONS } from './time-questions.js';
import { VOCABULARY_QUESTIONS } from './vocabulary-questions.js';

// testCount: ile pytań z tematu trafia do testu (razem 20).
export const TOPICS = [
  { id: 'clothes', label: 'Ubrania', icon: '👕', testCount: 3 },
  { id: 'adjectives', label: 'Przymiotniki', icon: '😊', testCount: 3 },
  { id: 'negatives', label: "Przeczenia: 'm not, isn't, aren't", icon: '🚫', testCount: 4 },
  { id: 'questions', label: 'Pytania i krótkie odpowiedzi', icon: '❓', testCount: 5 },
  { id: 'time', label: 'Godziny', icon: '🕒', testCount: 4 },
  { id: 'phrases', label: 'Zwroty', icon: '💬', testCount: 1 },
];

export const ALL_QUESTIONS = [...VOCABULARY_QUESTIONS, ...GRAMMAR_QUESTIONS, ...TIME_QUESTIONS];
