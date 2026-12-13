/**
 * Narzędzia do budowania pytań z jednego tematu przyrody.
 * hint: krótkie przypomnienie tematu pokazywane po błędnej odpowiedzi.
 */
export function makeTopic(topic, hint) {
  let count = 0;
  const nextId = (kind) => {
    count += 1;
    return `${topic}-${kind}-${count}`;
  };

  /** Pytanie z wyborem odpowiedzi. */
  function pick(text, answer, distractors, prompt = 'Wybierz właściwą odpowiedź') {
    return { id: nextId('pick'), topic, type: 'choice', prompt, text, answers: [answer], distractors, hint };
  }

  /** Pytanie z wpisywaniem; answers: wszystkie zaliczane odpowiedzi, pierwsza jest wzorcowa. */
  function write(text, answers, prompt = 'Wpisz brakujące słowo') {
    return { id: nextId('write'), topic, type: 'type', prompt, text, answers, hint };
  }

  /**
   * Przyporządkowanie: dla każdej pary [rzecz, kategoria] pytanie z wyborem kategorii.
   * Podpowiedzią w trakcie pytania jest przypomnienie tematu (rule).
   */
  function classify(prompt, pairs) {
    const categories = [...new Set(pairs.map(([, category]) => category))];
    return pairs.map(([item, category]) => ({
      ...pick(item, category, categories.filter((other) => other !== category), prompt),
      rule: hint,
    }));
  }

  /** Zajmuje numer usuniętego pytania, żeby id kolejnych się nie zmieniły (statystyki dziecka są po id). */
  function skip() {
    nextId('removed');
  }

  return { pick, write, classify, skip };
}
