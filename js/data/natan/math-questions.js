const MIN_FACTOR = 1;
const MAX_FACTOR = 10;
const FIRST_TABLE = 2;

function hintFor(factor, other) {
  if (other === 1) return 'Każda liczba razy 1 to ta sama liczba.';
  return `${factor} × ${other - 1} = ${factor * (other - 1)}, dodaj jeszcze ${factor}.`;
}

/** Błędne wyniki podobne do poprawnego: sąsiednie działania z tabliczki i wynik o 1 lub 2 obok. */
function wrongProducts(factor, other) {
  const product = factor * other;
  const candidates = [
    factor * (other + 1),
    factor * (other - 1),
    (factor + 1) * other,
    (factor - 1) * other,
    product + 1,
    product - 1,
    product + 2,
  ];
  return [...new Set(candidates)].filter((value) => value > 0 && value !== product).map(String);
}

/**
 * Pytania z tabliczki mnożenia dla jednej liczby (np. 7 × 1 … 7 × 10):
 * każde działanie w wersji do wyboru i do wpisania.
 */
export function buildTableQuestions(factor) {
  if (!Number.isInteger(factor) || factor < MIN_FACTOR || factor > MAX_FACTOR) {
    throw new RangeError(`Tabliczka mnożenia tylko dla liczb 1–10, podano: ${factor}`);
  }
  const topic = `times-${factor}`;
  const others = Array.from({ length: MAX_FACTOR }, (_, index) => index + 1);
  return others.flatMap((other) => {
    const product = String(factor * other);
    const base = {
      topic,
      text: `${factor} × ${other} = ?`,
      answers: [product],
      hint: `${factor} × ${other} = ${product}`,
      rule: hintFor(factor, other),
    };
    return [
      { ...base, id: `${topic}-pick-${other}`, type: 'choice', prompt: 'Wybierz wynik', distractors: wrongProducts(factor, other) },
      { ...base, id: `${topic}-write-${other}`, type: 'type', prompt: 'Wpisz wynik' },
    ];
  });
}

// testCount: ile pytań z tematu trafia do testu (razem 20) – więcej z trudniejszych tabliczek.
const TEST_COUNTS = { 2: 1, 3: 2, 4: 2, 5: 2, 6: 3, 7: 3, 8: 3, 9: 3, 10: 1 };
const TABLES = Array.from({ length: MAX_FACTOR - FIRST_TABLE + 1 }, (_, index) => index + FIRST_TABLE);

export const MATH_TOPICS = TABLES.map((factor) => ({
  id: `times-${factor}`,
  label: `Mnożenie przez ${factor}`,
  icon: '✖️',
  testCount: TEST_COUNTS[factor],
}));

export const MATH_QUESTIONS = TABLES.flatMap(buildTableQuestions);
