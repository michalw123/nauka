import { makeAngleTopic } from '../builders/angle-builders.js';

const KIND_NAMES = ['ostry', 'prosty', 'rozwarty', 'półpełny', 'wklęsły', 'pełny'];
const KIND_RULE = 'Ostry: mniej niż 90°. Prosty: 90°. Rozwarty: między 90° a 180°. Półpełny: 180°. Wklęsły: między 180° a 360°. Pełny: 360°.';
const KIND_EXAMPLES = [
  [37, 'ostry', '37° to mniej niż 90°, więc kąt jest ostry.'],
  [89, 'ostry', '89° to jeszcze mniej niż 90°, więc kąt jest ostry.'],
  [90, 'prosty', 'Kąt prosty ma dokładnie 90°.'],
  [91, 'rozwarty', '91° to więcej niż 90° i mniej niż 180°, więc kąt jest rozwarty.'],
  [135, 'rozwarty', '135° leży między 90° a 180°, więc kąt jest rozwarty.'],
  [180, 'półpełny', 'Kąt półpełny ma dokładnie 180° – jego ramiona tworzą prostą.'],
  [181, 'wklęsły', '181° to więcej niż 180° i mniej niż 360°, więc kąt jest wklęsły.'],
  [250, 'wklęsły', '250° leży między 180° a 360°, więc kąt jest wklęsły.'],
  [315, 'wklęsły', '315° leży między 180° a 360°, więc kąt jest wklęsły.'],
  [360, 'pełny', 'Kąt pełny ma dokładnie 360°.'],
];

const PAIR_NAMES = ['wierzchołkowe', 'przyległe', 'odpowiadające', 'naprzemianległe'];
const VERTICAL_RULE = 'Kąty wierzchołkowe leżą naprzeciw siebie i są równe.';
const ADJACENT_RULE = 'Kąty przyległe leżą obok siebie na prostej i mają razem 180°.';
const STRAIGHT_RULE = 'Wszystkie kąty po jednej stronie prostej mają razem 180°.';
const FULL_RULE = 'Kąty wokół jednego punktu mają razem 360°.';
const CORRESPONDING_RULE = 'Kąty odpowiadające leżą w tym samym miejscu przy obu prostych. Gdy proste są równoległe – są równe.';
const ALTERNATE_RULE = 'Kąty naprzemianległe leżą po przeciwnych stronach prostej przecinającej. Gdy proste są równoległe – są równe.';
const TWO_STEP_RULE = 'Najpierw przenieś znany kąt na drugą prostą (odpowiadający lub naprzemianległy), potem użyj kątów przyległych: razem 180°.';

function kindQuestions() {
  const kinds = makeAngleTopic('kinds');
  const named = KIND_EXAMPLES.flatMap(([degrees, answer, steps]) => kinds.name({
    text: `Jak nazywa się kąt o mierze ${degrees}°?`,
    answer,
    distractors: KIND_NAMES.filter((other) => other !== answer),
    rule: KIND_RULE,
    steps,
  }));
  return [
    ...named,
    kinds.pick({
      text: 'Który z tych kątów jest wklęsły?',
      answer: '200°',
      distractors: ['90°', '180°', '45°', '179°'],
      rule: KIND_RULE,
      steps: 'Kąt wklęsły ma więcej niż 180° i mniej niż 360°. Pasuje tylko 200°.',
    }),
    kinds.pick({
      text: 'Kąt wklęsły ma miarę…',
      answer: 'większą niż 180° i mniejszą niż 360°',
      distractors: ['większą niż 90° i mniejszą niż 180°', 'równą 180°', 'mniejszą niż 90°'],
      rule: 'Wklęsły to ten „za duży” – większy od półpełnego.',
      steps: 'Kąt wklęsły: więcej niż 180° (półpełny), mniej niż 360° (pełny).',
    }),
    ...kinds.measure({
      text: 'Kąt wypukły AOB ma 137°. Ile ma kąt wklęsły AOB (ta druga strona)?',
      answer: 223,
      wrong: [43, 137, 233, 213],
      rule: 'Kąt wypukły i wklęsły o tych samych ramionach dają razem kąt pełny: 360°.',
      steps: '360° − 137° = 223°.',
    }),
    ...kinds.measure({
      text: 'Kąt wklęsły ma 315°. Ile ma kąt wypukły o tych samych ramionach?',
      answer: 45,
      wrong: [135, 55, 65, 225],
      rule: 'Kąt wypukły i wklęsły o tych samych ramionach dają razem kąt pełny: 360°.',
      steps: '360° − 315° = 45°.',
    }),
  ];
}

function pairNameQuestions(pairs) {
  return [
    ...pairs.name({
      text: 'Jak nazywają się kąty α i β na rysunku?',
      figure: { kind: 'cross', labels: { a: 'α', c: 'β' } },
      answer: 'wierzchołkowe',
      distractors: PAIR_NAMES.filter((other) => other !== 'wierzchołkowe'),
      rule: 'Leżą naprzeciw siebie przy przecięciu dwóch prostych.',
      steps: 'Kąty leżące naprzeciw siebie przy przecięciu dwóch prostych to kąty wierzchołkowe. Są równe.',
    }),
    ...pairs.name({
      text: 'Jak nazywają się kąty α i β na rysunku?',
      figure: { kind: 'cross', labels: { a: 'α', b: 'β' } },
      answer: 'przyległe',
      distractors: PAIR_NAMES.filter((other) => other !== 'przyległe'),
      rule: 'Leżą obok siebie i mają jedno wspólne ramię, a pozostałe ramiona tworzą prostą.',
      steps: 'Kąty obok siebie, których zewnętrzne ramiona tworzą prostą, to kąty przyległe. Razem mają 180°.',
    }),
    pairs.pick({
      text: 'Kąty wierzchołkowe…',
      answer: 'są równe',
      distractors: ['mają razem 180°', 'mają razem 90°', 'mają razem 360°'],
      rule: 'Pomyśl o literze X – kąty naprzeciw siebie.',
      steps: 'Kąty wierzchołkowe są równe. To kąty przyległe mają razem 180°.',
    }),
    pairs.pick({
      text: 'Kąty przyległe…',
      answer: 'mają razem 180°',
      distractors: ['są równe', 'mają razem 90°', 'mają razem 360°'],
      rule: 'Ich zewnętrzne ramiona tworzą prostą, czyli kąt półpełny.',
      steps: 'Kąty przyległe tworzą razem kąt półpełny: 180°. Równe są kąty wierzchołkowe.',
    }),
  ];
}

function pairMeasureQuestions(pairs) {
  return [
    { text: 'Ile stopni ma kąt α?', figure: { kind: 'cross', labels: { a: '64°', c: 'α' } }, answer: 64, wrong: [116, 26, 128, 296], rule: VERTICAL_RULE, steps: 'α i 64° to kąty wierzchołkowe, więc α = 64°.' },
    { text: 'Ile stopni ma kąt β?', figure: { kind: 'cross', labels: { a: '64°', b: 'β' } }, answer: 116, wrong: [64, 26, 126, 296], rule: ADJACENT_RULE, steps: 'β i 64° to kąty przyległe: β = 180° − 64° = 116°.' },
    { text: 'Ile stopni ma kąt α?', figure: { kind: 'cross', labels: { b: '150°', d: 'α' } }, answer: 150, wrong: [30, 60, 210, 75], rule: VERTICAL_RULE, steps: 'α i 150° to kąty wierzchołkowe, więc α = 150°.' },
    { text: 'Ile stopni ma kąt β?', figure: { kind: 'cross', labels: { b: '150°', a: 'β' } }, answer: 30, wrong: [150, 60, 40, 210], rule: ADJACENT_RULE, steps: 'β i 150° to kąty przyległe: β = 180° − 150° = 30°.' },
    { text: 'Ile stopni ma kąt γ?', figure: { kind: 'cross', labels: { a: '72°', d: 'γ' } }, answer: 108, wrong: [72, 18, 118, 288], rule: ADJACENT_RULE, steps: 'γ i 72° to kąty przyległe: γ = 180° − 72° = 108°.' },
    { text: 'Jeden z kątów przyległych ma 47°. Ile ma drugi?', answer: 133, wrong: [43, 47, 143, 313], rule: ADJACENT_RULE, steps: '180° − 47° = 133°.' },
    { text: 'Jeden z kątów przyległych ma 112°. Ile ma drugi?', answer: 68, wrong: [112, 78, 22, 248], rule: ADJACENT_RULE, steps: '180° − 112° = 68°.' },
    { text: 'Ile stopni ma kąt δ?', figure: { kind: 'straight', parts: ['61°', 'δ', '47°'] }, answer: 72, wrong: [108, 82, 62, 252], rule: STRAIGHT_RULE, steps: '47° + δ + 61° = 180°, więc δ = 180° − 108° = 72°.' },
    { text: 'Ile stopni ma kąt φ?', figure: { kind: 'straight', parts: ['53°', 'φ', '35°'] }, answer: 92, wrong: [88, 102, 82, 272], rule: STRAIGHT_RULE, steps: '35° + φ + 53° = 180°, więc φ = 180° − 88° = 92°.' },
    { text: 'Dwie proste przecinają się. Jeden z czterech kątów ma 72°. Ile ma największy z tych kątów?', answer: 108, wrong: [72, 144, 118, 288], rule: 'Przy przecięciu dwóch prostych są tylko dwie różne miary: dany kąt i kąt do niego przyległy.', steps: 'Kąty mają 72°, 108°, 72°, 108° (bo 180° − 72° = 108°). Największy: 108°.' },
    { text: 'Suma dwóch kątów wierzchołkowych wynosi 140°. Ile ma kąt przyległy do jednego z nich?', answer: 110, wrong: [70, 40, 140, 220], rule: 'Kąty wierzchołkowe są równe – najpierw podziel sumę na pół.', steps: 'Każdy z kątów wierzchołkowych ma 140° : 2 = 70°. Kąt przyległy: 180° − 70° = 110°.' },
    { text: 'Trzy kąty o wspólnym wierzchołku wypełniają razem kąt pełny. Dwa z nich mają 120° i 135°. Ile ma trzeci?', answer: 105, wrong: [75, 95, 115, 255], rule: FULL_RULE, steps: '360° − 120° − 135° = 105°.' },
    { text: 'Przekątne prostokąta przecinają się w punkcie P. Kąt APB ma 137°. Ile ma kąt BPC?', answer: 43, wrong: [137, 53, 47, 223], rule: ADJACENT_RULE, steps: 'Kąty APB i BPC są przyległe (leżą przy przekątnej AC): 180° − 137° = 43°.' },
    { text: 'Przekątne prostokąta przecinają się w punkcie P. Kąt APB ma 137°. Ile ma kąt CPD?', answer: 137, wrong: [43, 53, 47, 223], rule: VERTICAL_RULE, steps: 'Kąty APB i CPD są wierzchołkowe, więc CPD = 137°.' },
  ].flatMap(pairs.measure);
}

function parallelNameQuestions(parallel) {
  return [
    ...parallel.name({
      text: 'Proste a i b są równoległe. Jak nazywają się kąty α i β?',
      figure: { kind: 'parallel', top: { a: 'α' }, bottom: { a: 'β' } },
      answer: 'odpowiadające',
      distractors: PAIR_NAMES.filter((other) => other !== 'odpowiadające'),
      rule: 'Zobacz, czy leżą w tym samym miejscu przy obu prostych.',
      steps: 'Oba kąty leżą w tym samym miejscu (nad prostą, po prawej) – to kąty odpowiadające.',
    }),
    ...parallel.name({
      text: 'Proste a i b są równoległe. Jak nazywają się kąty α i β?',
      figure: { kind: 'parallel', top: { c: 'α' }, bottom: { a: 'β' } },
      answer: 'naprzemianległe',
      distractors: PAIR_NAMES.filter((other) => other !== 'naprzemianległe'),
      rule: 'Leżą między prostymi a i b, po przeciwnych stronach prostej przecinającej.',
      steps: 'Kąty leżą po przeciwnych stronach prostej przecinającej (jak w literze Z) – to kąty naprzemianległe.',
    }),
    ...parallel.name({
      text: 'Proste a i b są równoległe. Jak nazywają się kąty α i β?',
      figure: { kind: 'parallel', top: { b: 'α' }, bottom: { b: 'β' } },
      answer: 'odpowiadające',
      distractors: PAIR_NAMES.filter((other) => other !== 'odpowiadające'),
      rule: 'Zobacz, czy leżą w tym samym miejscu przy obu prostych.',
      steps: 'Oba kąty leżą w tym samym miejscu (nad prostą, po lewej) – to kąty odpowiadające.',
    }),
    parallel.pick({
      text: 'Kąty odpowiadające mają 70° i 75°. Czy proste a i b są równoległe?',
      answer: 'nie',
      distractors: ['tak', 'nie da się ustalić'],
      rule: 'Kąty odpowiadające są równe tylko przy prostych równoległych.',
      steps: 'Gdyby proste były równoległe, kąty odpowiadające byłyby równe. 70° ≠ 75°, więc proste nie są równoległe.',
    }),
    parallel.pick({
      text: 'Kiedy kąty naprzemianległe są równe?',
      answer: 'gdy proste a i b są równoległe',
      distractors: ['zawsze', 'nigdy', 'gdy proste a i b są prostopadłe'],
      rule: 'Przypomnij sobie warunek z regułki o kątach odpowiadających i naprzemianległych.',
      steps: 'Kąty odpowiadające i naprzemianległe są równe wtedy, gdy proste a i b są równoległe.',
    }),
  ];
}

function parallelMeasureQuestions(parallel) {
  const text = 'Proste a i b są równoległe. Ile stopni ma kąt α?';
  return [
    { text, figure: { kind: 'parallel', top: { a: '74°' }, bottom: { a: 'α' } }, answer: 74, wrong: [106, 16, 148, 286], rule: CORRESPONDING_RULE, steps: 'α i 74° to kąty odpowiadające, więc α = 74°.' },
    { text, figure: { kind: 'parallel', top: { c: '52°' }, bottom: { a: 'α' } }, answer: 52, wrong: [128, 38, 104, 308], rule: ALTERNATE_RULE, steps: 'α i 52° to kąty naprzemianległe, więc α = 52°.' },
    { text, figure: { kind: 'parallel', top: { a: '77°' }, bottom: { b: 'α' } }, answer: 103, wrong: [77, 13, 113, 283], rule: TWO_STEP_RULE, steps: 'Kąt odpowiadający do 77° leży przy prostej b obok α. Są przyległe: α = 180° − 77° = 103°.' },
    { text, figure: { kind: 'parallel', top: { b: '112°' }, bottom: { d: 'α' } }, answer: 112, wrong: [68, 22, 78, 248], rule: ALTERNATE_RULE, steps: 'α i 112° to kąty naprzemianległe (zewnętrzne), więc α = 112°.' },
    { text, figure: { kind: 'parallel', top: { d: '127°' }, bottom: { a: 'α' } }, answer: 53, wrong: [127, 37, 63, 233], rule: TWO_STEP_RULE, steps: 'Kąt naprzemianległy do 127° leży przy prostej b obok α. Są przyległe: α = 180° − 127° = 53°.' },
    { text, figure: { kind: 'parallel', top: { c: '38°' }, bottom: { c: 'α' } }, answer: 38, wrong: [142, 52, 76, 322], rule: CORRESPONDING_RULE, steps: 'α i 38° to kąty odpowiadające, więc α = 38°.' },
    { text, figure: { kind: 'parallel', top: { c: '38°' }, bottom: { d: 'α' } }, answer: 142, wrong: [38, 52, 152, 322], rule: TWO_STEP_RULE, steps: 'Kąt odpowiadający do 38° leży przy prostej b obok α. Są przyległe: α = 180° − 38° = 142°.' },
    { text, figure: { kind: 'parallel', top: { b: '120°' }, bottom: { c: 'α' } }, answer: 60, wrong: [120, 30, 70, 240], rule: TWO_STEP_RULE, steps: 'Kąt odpowiadający do 120° leży przy prostej b obok α. Są przyległe: α = 180° − 120° = 60°.' },
    { text, figure: { kind: 'parallel', top: { d: '125°' }, bottom: { b: 'α' } }, answer: 125, wrong: [55, 35, 65, 235], rule: ALTERNATE_RULE, steps: 'α i 125° to kąty naprzemianległe, więc α = 125°.' },
    { text, figure: { kind: 'parallel', top: { a: '62°' }, bottom: { c: 'α' } }, answer: 62, wrong: [118, 28, 124, 298], rule: 'Przenieś znany kąt na prostą b (odpowiadający), a potem poszukaj kąta wierzchołkowego.', steps: 'Kąt odpowiadający do 62° leży przy prostej b naprzeciw α. Kąty wierzchołkowe są równe: α = 62°.' },
    { text: 'Proste a i b są równoległe. Trzecia prosta przecina je i tworzy z prostą a kąt ostry 23°. Ile ma kąt rozwarty przy prostej b?', answer: 157, wrong: [23, 67, 167, 337], rule: 'Przy obu prostych równoległych pojawiają się te same dwie miary: kąt ostry i kąt do niego przyległy.', steps: 'Przy prostej b kąt ostry też ma 23° (odpowiadający). Rozwarty: 180° − 23° = 157°.' },
  ].flatMap(parallel.measure);
}

function pairQuestions() {
  const pairs = makeAngleTopic('pairs');
  return [...pairNameQuestions(pairs), ...pairMeasureQuestions(pairs)];
}

function parallelQuestions() {
  const parallel = makeAngleTopic('parallel');
  return [...parallelNameQuestions(parallel), ...parallelMeasureQuestions(parallel)];
}

export const ANGLE_BASICS_QUESTIONS = [...kindQuestions(), ...pairQuestions(), ...parallelQuestions()];
