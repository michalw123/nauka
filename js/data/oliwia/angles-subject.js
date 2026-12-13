import { ANGLE_ALGEBRA_QUESTIONS } from './angle-algebra-questions.js';
import { ANGLE_BASICS_QUESTIONS } from './angle-basics-questions.js';
import { ANGLE_FIGURES_QUESTIONS } from './angle-figures-questions.js';
import { ANGLE_NOTES } from './angle-notes.js';

/** Kąty (klasa 8): osobna strona z jednym przedmiotem. testCount: liczba pytań z tematu w teście. */
export const ANGLES_SUBJECT = {
  id: 'angles',
  label: 'Kąty – kartkówka',
  icon: '📐',
  description: 'Własności kątów, trójkąty, czworokąty i zadania z literami',
  topics: [
    { id: 'kinds', label: 'Rodzaje kątów', icon: '📏', testCount: 2 },
    { id: 'pairs', label: 'Wierzchołkowe i przyległe', icon: '✖️', testCount: 3 },
    { id: 'parallel', label: 'Odpowiadające i naprzemianległe', icon: '🟰', testCount: 3 },
    { id: 'triangles', label: 'Trójkąty', icon: '🔺', testCount: 4 },
    { id: 'quads', label: 'Czworokąty', icon: '🔷', testCount: 4 },
    { id: 'algebra', label: 'Zadania z literami', icon: '🧮', testCount: 4 },
  ],
  questions: [...ANGLE_BASICS_QUESTIONS, ...ANGLE_FIGURES_QUESTIONS, ...ANGLE_ALGEBRA_QUESTIONS],
  notes: ANGLE_NOTES,
};
