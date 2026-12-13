/** Zapis liczby po polsku: przecinek zamiast kropki. */
export function formatNumber(value) {
  return String(value).replace('.', ',');
}

function acceptedForms(answer) {
  const text = formatNumber(answer);
  const forms = [text, `${text}%`, `${text} %`, `${text} zł`, `${text}zł`];
  return text.includes(',') ? [...forms, ...forms.map((form) => form.replace(',', '.'))] : forms;
}

function nearbyWrong(answer) {
  if (typeof answer !== 'number') return [];
  return [answer + 1, answer - 1, answer + 10, answer * 10, answer - 10, answer / 10, answer + 2]
    .filter((value) => value > 0 && Number.isInteger(value * 10));
}

/**
 * Narzędzie do zadań rachunkowych z jednego tematu.
 * rule: wskazówka do całego tematu (dostępna w trakcie pytania).
 */
export function makeNumberTopic(topic, rule) {
  let count = 0;

  /**
   * Jedno zadanie w dwóch wersjach: do wyboru i do wpisania.
   * hint: rozwiązanie pokazywane po błędzie; wrong: typowe błędne wyniki (uzupełniane pobliskimi liczbami).
   */
  function ask(text, answer, hint, wrong = []) {
    count += 1;
    const distractors = [...new Set([...wrong, ...nearbyWrong(answer)].map(formatNumber))]
      .filter((value) => value !== formatNumber(answer))
      .slice(0, 3);
    const base = { topic, text, hint, rule };
    return [
      { ...base, id: `${topic}-pick-${count}`, type: 'choice', prompt: 'Wybierz wynik', answers: [formatNumber(answer)], distractors },
      { ...base, id: `${topic}-write-${count}`, type: 'type', prompt: 'Wpisz samą liczbę', answers: acceptedForms(answer) },
    ];
  }

  return { ask };
}
