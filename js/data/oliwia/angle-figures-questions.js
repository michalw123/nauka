import { makeAngleTopic } from '../builders/angle-builders.js';

const TRIANGLE_KINDS = ['ostrokątny', 'prostokątny', 'rozwartokątny'];
const SUM_RULE = 'Suma miar kątów trójkąta to 180°.';
const RIGHT_RULE = 'W trójkącie prostokątnym kąty ostre mają razem 90°.';
const ISOSCELES_RULE = 'W trójkącie równoramiennym kąty przy podstawie są równe. Kreski na bokach oznaczają równe ramiona.';
const ALTITUDE_RULE = 'Wysokość jest prostopadła do boku, więc odcina trójkąt prostokątny – a w nim kąty ostre mają razem 90°.';
const KIND_RULE = 'Najpierw policz trzeci kąt (suma 180°), potem popatrz na największy: mniej niż 90° – ostrokątny, 90° – prostokątny, więcej – rozwartokątny.';

const QUAD_SUM_RULE = 'Suma miar kątów czworokąta to 360°.';
const PARALLELOGRAM_RULE = 'W równoległoboku (i rombie) kąty przeciwległe są równe, a kąty przy jednym boku mają razem 180°.';
const TRAPEZOID_RULE = 'W trapezie kąty przy jednym ramieniu mają razem 180°. W trapezie równoramiennym kąty przy tej samej podstawie są równe.';
const KITE_RULE = 'Deltoid ma jedną parę równych kątów – między bokami różnej długości. Suma wszystkich kątów to 360°.';

function triangleMeasureQuestions(triangles) {
  return [
    { text: 'Ile stopni ma kąt γ?', figure: { kind: 'triangle', labels: { A: '35°', B: '85°', C: 'γ' } }, answer: 60, wrong: [50, 70, 120, 240], rule: SUM_RULE, steps: 'γ = 180° − 35° − 85° = 60°.' },
    { text: 'Ile stopni ma kąt γ?', figure: { kind: 'triangle', labels: { A: '47°', B: '61°', C: 'γ' } }, answer: 72, wrong: [62, 82, 108, 252], rule: SUM_RULE, steps: 'γ = 180° − 47° − 61° = 72°.' },
    { text: 'Dwa kąty trójkąta mają 25° i 75°. Ile ma trzeci?', answer: 80, wrong: [70, 90, 100, 260], rule: SUM_RULE, steps: '180° − 25° − 75° = 80°.' },
    { text: 'Ile stopni ma kąt α?', figure: { kind: 'triangle', shape: 'right', labels: { B: '37°', C: 'α' } }, answer: 53, wrong: [43, 63, 143, 37], rule: RIGHT_RULE, steps: 'Kąty ostre mają razem 90°: α = 90° − 37° = 53°.' },
    { text: 'W trójkącie prostokątnym jeden z kątów ostrych ma 18°. Ile ma drugi?', answer: 72, wrong: [62, 82, 162, 18], rule: RIGHT_RULE, steps: '90° − 18° = 72°.' },
    { text: 'Ile stopni ma każdy kąt trójkąta równobocznego?', answer: 60, wrong: [45, 90, 30, 180], rule: 'Trzy równe kąty mają razem 180°.', steps: '180° : 3 = 60°.' },
    { text: 'Ile stopni ma kąt α?', figure: { kind: 'triangle', shape: 'isosceles', labels: { C: '40°', A: 'α' } }, answer: 70, wrong: [40, 140, 50, 80], rule: ISOSCELES_RULE, steps: 'Na kąty przy podstawie zostaje 180° − 40° = 140°. Są równe: α = 140° : 2 = 70°.' },
    { text: 'Ile stopni ma kąt α?', figure: { kind: 'triangle', shape: 'isosceles', labels: { C: '50°', B: 'α' } }, answer: 65, wrong: [50, 130, 80, 75], rule: ISOSCELES_RULE, steps: 'Na kąty przy podstawie zostaje 180° − 50° = 130°. Są równe: α = 130° : 2 = 65°.' },
    { text: 'Ile stopni ma kąt γ?', figure: { kind: 'triangle', shape: 'isosceles', labels: { A: '50°', C: 'γ' } }, answer: 80, wrong: [50, 65, 130, 100], rule: ISOSCELES_RULE, steps: 'Drugi kąt przy podstawie też ma 50°. γ = 180° − 2 · 50° = 80°.' },
    { text: 'Ile stopni ma kąt γ?', figure: { kind: 'triangle', shape: 'isosceles', labels: { B: '74°', C: 'γ' } }, answer: 32, wrong: [74, 53, 106, 42], rule: ISOSCELES_RULE, steps: 'Drugi kąt przy podstawie też ma 74°. γ = 180° − 2 · 74° = 32°.' },
    { text: 'Jeden z kątów trójkąta równoramiennego ma 120°. Ile ma każdy z pozostałych kątów?', answer: 30, wrong: [60, 120, 40, 20], rule: 'Kąt 120° nie może być przy podstawie – dwa takie kąty miałyby razem 240°.', steps: '120° to kąt między ramionami. Zostaje 180° − 120° = 60° na dwa równe kąty: po 30°.' },
    { text: 'Ile stopni ma kąt BAD? (AD to wysokość)', figure: { kind: 'triangle', shape: 'isosceles', labels: { C: '40°' }, altitude: 'A', letters: true }, answer: 20, wrong: [70, 40, 50, 30], rule: 'Najpierw policz kąt przy podstawie (przy B), potem użyj trójkąta prostokątnego ABD.', steps: 'Kąt przy B: (180° − 40°) : 2 = 70°. W trójkącie prostokątnym ABD: kąt BAD = 90° − 70° = 20°.' },
    { text: 'Ile stopni ma kąt BAD? (AD to wysokość)', figure: { kind: 'triangle', shape: 'isosceles', labels: { C: '20°' }, altitude: 'A', letters: true }, answer: 10, wrong: [80, 20, 70, 40], rule: 'Najpierw policz kąt przy podstawie (przy B), potem użyj trójkąta prostokątnego ABD.', steps: 'Kąt przy B: (180° − 20°) : 2 = 80°. W trójkącie prostokątnym ABD: kąt BAD = 90° − 80° = 10°.' },
    { text: 'Ile stopni ma kąt ACD? (CD to wysokość)', figure: { kind: 'triangle', labels: { A: '50°' }, altitude: 'C', letters: true }, answer: 40, wrong: [50, 130, 90, 45], rule: ALTITUDE_RULE, steps: 'Trójkąt ADC jest prostokątny (kąt prosty przy D): kąt ACD = 90° − 50° = 40°.' },
    { text: 'Ile stopni ma kąt BCD? (CD to wysokość)', figure: { kind: 'triangle', labels: { B: '35°' }, altitude: 'C', letters: true }, answer: 55, wrong: [35, 145, 65, 45], rule: ALTITUDE_RULE, steps: 'Trójkąt BDC jest prostokątny (kąt prosty przy D): kąt BCD = 90° − 35° = 55°.' },
    { text: 'Jaki kąt tworzy wysokość trójkąta z bokiem, na który jest opuszczona?', answer: 90, wrong: [45, 60, 180, 30], rule: 'Wysokość to odcinek prostopadły do boku.', steps: 'Wysokość jest prostopadła do boku, czyli tworzy z nim kąt 90°.' },
    { text: 'Dwusieczna dzieli kąt 74° na dwa równe kąty. Ile ma każdy z nich?', answer: 37, wrong: [74, 148, 27, 53], rule: 'Dwusieczna dzieli kąt na dwie równe części.', steps: '74° : 2 = 37°.' },
  ].flatMap(triangles.measure);
}

function triangleKindQuestions(triangles) {
  const examples = [
    ['37° i 53°', 'prostokątny', 'Trzeci kąt: 180° − 37° − 53° = 90°. Kąt 90° – trójkąt prostokątny.'],
    ['18° i 61°', 'rozwartokątny', 'Trzeci kąt: 180° − 18° − 61° = 101°. To więcej niż 90° – trójkąt rozwartokątny.'],
    ['67° i 46°', 'ostrokątny', 'Trzeci kąt: 180° − 67° − 46° = 67°. Wszystkie kąty są mniejsze od 90° – trójkąt ostrokątny.'],
    ['30° i 40°', 'rozwartokątny', 'Trzeci kąt: 180° − 30° − 40° = 110°. To więcej niż 90° – trójkąt rozwartokątny.'],
    ['60° i 70°', 'ostrokątny', 'Trzeci kąt: 180° − 60° − 70° = 50°. Wszystkie kąty są mniejsze od 90° – trójkąt ostrokątny.'],
  ];
  const kinds = examples.flatMap(([angles, answer, steps]) => triangles.name({
    text: `Dwa kąty trójkąta mają ${angles}. Jaki to trójkąt?`,
    answer,
    distractors: TRIANGLE_KINDS.filter((other) => other !== answer),
    rule: KIND_RULE,
    steps,
  }));
  return [
    ...kinds,
    triangles.pick({
      text: 'Dwa kąty trójkąta mają 67° i 46°. Czy ten trójkąt jest równoramienny?',
      answer: 'tak, bo trzeci kąt też ma 67°',
      distractors: ['nie, bo kąty 67° i 46° są różne', 'nie da się ustalić', 'tak, bo każdy trójkąt ostrokątny jest równoramienny'],
      rule: 'Policz trzeci kąt. Trójkąt z dwoma równymi kątami jest równoramienny.',
      steps: 'Trzeci kąt: 180° − 67° − 46° = 67°. Dwa kąty są równe, więc trójkąt jest równoramienny.',
    }),
    triangles.pick({
      text: 'Jeden z kątów trójkąta równoramiennego ma 50°. Jakie miary mogą mieć pozostałe kąty?',
      answer: '65° i 65° albo 50° i 80°',
      distractors: ['tylko 65° i 65°', 'tylko 50° i 80°', '50° i 50°'],
      rule: 'Rozważ dwa przypadki: 50° to kąt między ramionami albo kąt przy podstawie.',
      steps: 'Jeśli 50° jest między ramionami: (180° − 50°) : 2 = 65° i 65°. Jeśli 50° jest przy podstawie: drugi też 50°, trzeci 180° − 100° = 80°.',
    }),
  ];
}

function quadMeasureQuestions(quads) {
  return [
    { text: 'Ile stopni ma kąt δ?', figure: { kind: 'quad', shape: 'general', labels: { A: '70°', B: '85°', C: '110°', D: 'δ' } }, answer: 95, wrong: [85, 105, 275, 5], rule: QUAD_SUM_RULE, steps: 'δ = 360° − 70° − 85° − 110° = 95°.' },
    { text: 'Trzy kąty czworokąta mają 130°, 50° i 100°. Ile ma czwarty?', answer: 80, wrong: [70, 90, 100, 280], rule: QUAD_SUM_RULE, steps: '360° − 130° − 50° − 100° = 80°.' },
    { text: 'Równoległobok. Ile stopni ma kąt α?', figure: { kind: 'quad', shape: 'parallelogram', labels: { A: 'α', B: '130°' } }, answer: 50, wrong: [130, 60, 40, 230], rule: PARALLELOGRAM_RULE, steps: 'Kąty przy jednym boku mają razem 180°: α = 180° − 130° = 50°.' },
    { text: 'Równoległobok. Ile stopni ma kąt β?', figure: { kind: 'quad', shape: 'parallelogram', labels: { B: '130°', D: 'β' } }, answer: 130, wrong: [50, 65, 230, 100], rule: PARALLELOGRAM_RULE, steps: 'β leży naprzeciw kąta 130°. Kąty przeciwległe są równe: β = 130°.' },
    { text: 'Równoległobok. Ile stopni ma kąt γ?', figure: { kind: 'quad', shape: 'parallelogram', labels: { A: '65°', C: 'γ' } }, answer: 65, wrong: [115, 25, 130, 295], rule: PARALLELOGRAM_RULE, steps: 'γ leży naprzeciw kąta 65°. Kąty przeciwległe są równe: γ = 65°.' },
    { text: 'Romb. Ile stopni ma kąt β?', figure: { kind: 'quad', shape: 'rhombus', labels: { A: '56°', B: 'β' } }, answer: 124, wrong: [56, 34, 134, 304], rule: PARALLELOGRAM_RULE, steps: 'Romb jest równoległobokiem: β = 180° − 56° = 124°.' },
    { text: 'Kąt ostry rombu ma 70°. Na jakie kąty dzieli go przekątna? Podaj miarę jednego z nich.', answer: 35, wrong: [70, 55, 110, 20], rule: 'Przekątna rombu jest dwusieczną jego kąta.', steps: 'Przekątna rombu dzieli kąt na pół: 70° : 2 = 35°.' },
    { text: 'Pod jakim kątem przecinają się przekątne rombu?', answer: 90, wrong: [45, 60, 120, 180], rule: 'Przekątne rombu i deltoidu są prostopadłe.', steps: 'Przekątne rombu są prostopadłe: 90°.' },
    { text: 'Trapez. Ile stopni ma kąt δ?', figure: { kind: 'quad', shape: 'trapezoid', labels: { A: '65°', D: 'δ' } }, answer: 115, wrong: [65, 25, 125, 295], rule: TRAPEZOID_RULE, steps: 'Kąty przy jednym ramieniu mają razem 180°: δ = 180° − 65° = 115°.' },
    { text: 'Trapez. Ile stopni ma kąt γ?', figure: { kind: 'quad', shape: 'trapezoid', labels: { B: '50°', C: 'γ' } }, answer: 130, wrong: [50, 40, 140, 310], rule: TRAPEZOID_RULE, steps: 'Kąty przy jednym ramieniu mają razem 180°: γ = 180° − 50° = 130°.' },
    { text: 'Trapez równoramienny. Ile stopni ma kąt β?', figure: { kind: 'quad', shape: 'isoTrapezoid', labels: { A: '70°', B: 'β' } }, answer: 70, wrong: [110, 20, 140, 290], rule: TRAPEZOID_RULE, steps: 'W trapezie równoramiennym kąty przy tej samej podstawie są równe: β = 70°.' },
    { text: 'Trapez równoramienny. Ile stopni ma kąt γ?', figure: { kind: 'quad', shape: 'isoTrapezoid', labels: { A: '70°', C: 'γ' } }, answer: 110, wrong: [70, 20, 100, 290], rule: TRAPEZOID_RULE, steps: 'Kąt przy B też ma 70°. Kąty przy ramieniu BC mają razem 180°: γ = 180° − 70° = 110°.' },
    { text: 'Trapez prostokątny. Ile stopni ma kąt γ?', figure: { kind: 'quad', shape: 'rightTrapezoid', labels: { B: '48°', C: 'γ' } }, answer: 132, wrong: [48, 42, 142, 312], rule: TRAPEZOID_RULE, steps: 'Kąty przy ramieniu BC mają razem 180°: γ = 180° − 48° = 132°.' },
    { text: 'Kąt ostry trapezu równoramiennego ma 30°. O ile stopni większy jest jego kąt rozwarty?', answer: 120, wrong: [150, 30, 60, 90], rule: 'Najpierw policz kąt rozwarty (razem z ostrym ma 180°), potem różnicę.', steps: 'Kąt rozwarty: 180° − 30° = 150°. Różnica: 150° − 30° = 120°.' },
    { text: 'Deltoid. Ile stopni ma kąt δ?', figure: { kind: 'quad', shape: 'kite', labels: { B: '110°', D: 'δ' } }, answer: 110, wrong: [70, 55, 140, 250], rule: KITE_RULE, steps: 'Kąty przy B i D leżą między bokami różnej długości – w deltoidzie są równe: δ = 110°.' },
    { text: 'Deltoid. Ile stopni ma kąt β?', figure: { kind: 'quad', shape: 'kite', labels: { A: '50°', C: '90°', B: 'β' } }, answer: 110, wrong: [220, 140, 100, 70], rule: KITE_RULE, steps: 'Na kąty przy B i D zostaje 360° − 50° − 90° = 220°. Są równe: β = 220° : 2 = 110°.' },
    { text: 'Przekątna równoległoboku tworzy z jego bokami kąty 17° i 33°. Ile ma kąt rozwarty tego równoległoboku?', answer: 130, wrong: [50, 147, 163, 140], rule: 'Dwa kąty przy przekątnej składają się na jeden kąt równoległoboku. Drugi kąt dopełnia go do 180°.', steps: 'Kąt ostry: 17° + 33° = 50°. Kąt rozwarty: 180° − 50° = 130°.' },
    { text: 'Przekątna równoległoboku tworzy z jego bokami kąty 62° i 83°. Ile ma kąt ostry tego równoległoboku?', answer: 35, wrong: [145, 21, 55, 45], rule: 'Dwa kąty przy przekątnej składają się na jeden kąt równoległoboku. Drugi kąt dopełnia go do 180°.', steps: 'Kąt rozwarty: 62° + 83° = 145°. Kąt ostry: 180° − 145° = 35°.' },
    { text: 'W równoległoboku narysowano dwusieczne dwóch sąsiednich kątów. Pod jakim kątem się przecinają?', answer: 90, wrong: [45, 60, 120, 180], rule: 'Sąsiednie kąty mają razem 180°, a dwusieczne biorą z każdego połowę.', steps: 'Połowy sąsiednich kątów mają razem 180° : 2 = 90°. W trójkącie zostaje 180° − 90° = 90°.' },
  ].flatMap(quads.measure);
}

function quadFactQuestions(quads) {
  return [
    { text: 'Trapez to czworokąt, który ma…', answer: 'co najmniej jedną parę boków równoległych', distractors: ['wszystkie boki równe', 'dwie pary sąsiednich boków równych', 'wszystkie kąty proste'], rule: 'Boki równoległe trapezu to jego podstawy.', steps: 'Trapez ma co najmniej jedną parę boków równoległych (podstawy).' },
    { text: 'Równoległobok to czworokąt, który ma…', answer: 'dwie pary boków równoległych', distractors: ['tylko jedną parę boków równoległych', 'dwie pary sąsiednich boków równych', 'wszystkie kąty ostre'], rule: 'Nazwa podpowiada: boki są równoległe parami.', steps: 'Równoległobok ma dwie pary boków równoległych.' },
    { text: 'Deltoid to czworokąt, który ma…', answer: 'dwie pary sąsiednich boków równych', distractors: ['dwie pary boków równoległych', 'tylko jedną parę boków równoległych', 'wszystkie kąty równe'], rule: 'Pomyśl o latawcu: dwa krótsze boki obok siebie i dwa dłuższe obok siebie.', steps: 'Deltoid ma dwie pary sąsiednich boków równych.' },
    { text: 'Romb to równoległobok, który ma…', answer: 'wszystkie boki równe', distractors: ['wszystkie kąty proste', 'tylko jedną parę boków równoległych', 'przekątne równej długości'], rule: 'Romb to „pochylony kwadrat”.', steps: 'Romb ma wszystkie boki równe.' },
    { text: 'Kąty przeciwległe równoległoboku…', answer: 'są równe', distractors: ['mają razem 180°', 'mają razem 90°', 'są zawsze proste'], rule: PARALLELOGRAM_RULE, steps: 'Przeciwległe kąty równoległoboku są równe. To kąty przy jednym boku mają razem 180°.' },
    { text: 'Kąty przy jednym boku równoległoboku…', answer: 'mają razem 180°', distractors: ['są równe', 'mają razem 90°', 'mają razem 360°'], rule: PARALLELOGRAM_RULE, steps: 'Suma kątów przy dowolnym boku równoległoboku to 180°.' },
    { text: 'Kąty przy jednym ramieniu trapezu…', answer: 'mają razem 180°', distractors: ['są równe', 'mają razem 90°', 'mają razem 360°'], rule: TRAPEZOID_RULE, steps: 'Suma kątów przy ramieniu trapezu to 180° (podstawy są równoległe).' },
    { text: 'W których czworokątach przekątne zawsze przecinają się pod kątem prostym?', answer: 'w rombie i deltoidzie', distractors: ['w każdym równoległoboku', 'w każdym trapezie', 'tylko w kwadracie'], rule: 'To czworokąty z równymi sąsiednimi bokami.', steps: 'Prostopadłe przekątne mają romb i deltoid (kwadrat też, bo jest rombem).' },
    { text: 'Czy każdy romb jest deltoidem?', answer: 'tak', distractors: ['nie'], rule: 'Sprawdź, czy romb ma dwie pary sąsiednich boków równych.', steps: 'Romb ma wszystkie boki równe, więc ma też dwie pary sąsiednich boków równych – jest deltoidem.' },
    { text: 'Czy każdy czworokąt o prostopadłych przekątnych jest deltoidem?', answer: 'nie', distractors: ['tak'], rule: 'Wystarczy jeden przykład, który temu przeczy.', steps: 'Nie – można narysować czworokąt o prostopadłych przekątnych, który nie ma równych sąsiednich boków.' },
  ].map(quads.pick);
}

function triangleQuestions() {
  const triangles = makeAngleTopic('triangles');
  return [...triangleMeasureQuestions(triangles), ...triangleKindQuestions(triangles)];
}

function quadQuestions() {
  const quads = makeAngleTopic('quads');
  return [...quadMeasureQuestions(quads), ...quadFactQuestions(quads)];
}

export const ANGLE_FIGURES_QUESTIONS = [...triangleQuestions(), ...quadQuestions()];
