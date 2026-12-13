const LONG_FORMS = [
  ["isn't", 'is not'],
  ["aren't", 'are not'],
  ["'m not", 'am not'],
];

/** Zwraca odpowiedź oraz jej wersję z pełną formą (isn't -> is not). */
export function withLongForm(answer) {
  const pair = LONG_FORMS.find(([short]) => answer.includes(short));
  return pair ? [answer, answer.replace(pair[0], pair[1])] : [answer];
}

/** Pytanie z luką w dwóch wersjach: do wyboru i do wpisania. */
export function buildGapPair({ id, topic, text, answer, distractors, hint, typePrompt }) {
  return [
    {
      id: `${id}-pick`,
      topic,
      type: 'choice',
      prompt: 'Wybierz, co pasuje w lukę',
      text,
      answers: [answer],
      distractors,
      hint,
      rule: hint,
    },
    {
      id: `${id}-write`,
      topic,
      type: 'type',
      prompt: typePrompt,
      text,
      answers: withLongForm(answer),
      hint,
      rule: hint,
    },
  ];
}

/** Dla każdego słówka: wybór PL->EN, wybór EN->PL i wpisywanie po angielsku. */
export function buildWordQuestions(words, topic) {
  return words.flatMap(([english, polish]) => {
    const slug = english.toLowerCase().replace(/[^a-z]+/g, '-').replace(/-$/, '');
    const others = words.filter(([word]) => word !== english);
    const hint = `${english} = ${polish}`;
    return [
      {
        id: `${topic}-pick-${slug}`,
        topic,
        type: 'choice',
        prompt: 'Jak to będzie po angielsku?',
        text: polish,
        answers: [english],
        distractors: others.map(([word]) => word),
        hint,
      },
      {
        id: `${topic}-mean-${slug}`,
        topic,
        type: 'choice',
        prompt: 'Co to znaczy po polsku?',
        text: english,
        answers: [polish],
        distractors: others.map(([, meaning]) => meaning),
        hint,
      },
      {
        id: `${topic}-write-${slug}`,
        topic,
        type: 'type',
        prompt: 'Napisz po angielsku',
        text: polish,
        answers: english === 'T-shirt' ? ['T-shirt', 'tshirt', 't shirt'] : [english],
        hint,
      },
    ];
  });
}
