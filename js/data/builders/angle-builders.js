const MEASURE_PICK_PROMPT = 'Wybierz właściwą miarę';
const MEASURE_WRITE_PROMPT = 'Wpisz samą liczbę stopni (bez znaczka °)';

/**
 * Narzędzia do budowania zadań z jednego tematu o kątach.
 * W każdym zadaniu: rule – wskazówka, która nie zdradza wyniku (przycisk podpowiedzi),
 * steps – rozwiązanie krok po kroku (pokazywane po błędnej odpowiedzi), figure – opis rysunku.
 */
export function makeAngleTopic(topic) {
  let count = 0;
  const nextId = (kind) => {
    count += 1;
    return `${topic}-${kind}-${count}`;
  };
  const common = ({ text, rule, steps, figure }) => ({ topic, text, rule, hint: steps, ...(figure ? { figure } : {}) });

  /** Zadanie z wyborem odpowiedzi. */
  function pick(task) {
    return {
      id: nextId('pick'),
      type: 'choice',
      prompt: task.prompt ?? 'Wybierz właściwą odpowiedź',
      answers: [task.answer],
      distractors: task.distractors,
      ...common(task),
    };
  }

  /** Zadanie z wpisywaniem; answers: wszystkie zaliczane odpowiedzi, pierwsza jest wzorcowa. */
  function write(task) {
    return { id: nextId('write'), type: 'type', prompt: task.prompt ?? 'Wpisz jedno słowo', answers: task.answers, ...common(task) };
  }

  /** Zadanie o nazwę: wersja z wyborem i wersja z wpisywaniem. */
  function name(task) {
    return [pick(task), write({ ...task, answers: [task.answer] })];
  }

  /** Zadanie rachunkowe: wersja z wyborem (answer i wrong w stopniach) i wersja z wpisywaniem liczby. */
  function measure(task) {
    if (!Number.isInteger(task.answer) || task.wrong.includes(task.answer)) {
      throw new RangeError(`Błędne dane zadania: ${task.text}`);
    }
    return [
      pick({ ...task, prompt: MEASURE_PICK_PROMPT, answer: `${task.answer}°`, distractors: task.wrong.map((value) => `${value}°`) }),
      write({ ...task, prompt: MEASURE_WRITE_PROMPT, answers: [String(task.answer), `${task.answer}°`] }),
    ];
  }

  return { pick, write, name, measure };
}
