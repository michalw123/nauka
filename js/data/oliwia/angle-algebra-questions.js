import { makeAngleTopic } from '../builders/angle-builders.js';

const EQUATION_RULE = 'Oznacz najmniejszy kąt literą, zapisz pozostałe za jej pomocą i ułóż równanie z sumą kątów.';
const STRAIGHT_RULE = 'Kąty po jednej stronie prostej mają razem 180° – dodaj wszystkie wyrażenia i przyrównaj do 180°.';
const TRIANGLE_RULE = 'Suma kątów trójkąta to 180° – dodaj wszystkie wyrażenia i przyrównaj do 180°.';
const QUAD_RULE = 'Suma kątów czworokąta to 360°.';
const EXPRESSION_RULE = 'Zrób to samo, co na liczbach, tylko z literą: od sumy kątów odejmij znane kąty i uporządkuj wyrażenie.';

function equationQuestions(algebra) {
  return [
    { text: 'Ile stopni ma kąt α?', figure: { kind: 'straight', parts: ['α', 'α', 'α', 'α'] }, answer: 45, wrong: [90, 60, 40, 36], rule: STRAIGHT_RULE, steps: '4α = 180°, więc α = 45°.' },
    { text: 'Ile stopni ma kąt β?', figure: { kind: 'straight', parts: ['β', '2β'] }, answer: 60, wrong: [120, 90, 45, 30], rule: STRAIGHT_RULE, steps: 'β + 2β = 180°, czyli 3β = 180°, więc β = 60°.' },
    { text: 'Ile stopni ma kąt γ?', figure: { kind: 'straight', parts: ['γ', '8γ'] }, answer: 20, wrong: [160, 18, 22, 40], rule: STRAIGHT_RULE, steps: 'γ + 8γ = 180°, czyli 9γ = 180°, więc γ = 20°.' },
    { text: 'Ile stopni ma kąt α?', figure: { kind: 'straight', parts: ['α + 30°', '2α', '70° − α'] }, answer: 40, wrong: [80, 30, 50, 20], rule: STRAIGHT_RULE, steps: '(70° − α) + 2α + (α + 30°) = 180°, czyli 2α + 100° = 180°, 2α = 80°, α = 40°.' },
    { text: 'Ile stopni ma kąt α?', figure: { kind: 'cross', labels: { a: '3α − 20°', c: 'α + 40°' } }, answer: 30, wrong: [70, 10, 40, 60], rule: 'Kąty wierzchołkowe są równe – przyrównaj oba wyrażenia.', steps: '3α − 20° = α + 40°, czyli 2α = 60°, więc α = 30° (oba kąty mają po 70°).' },
    { text: 'Proste a i b są równoległe. Ile stopni ma kąt α?', figure: { kind: 'parallel', top: { b: '2α' }, bottom: { a: 'α + 30°' } }, answer: 50, wrong: [30, 100, 80, 60], rule: 'Przenieś kąt 2α na prostą b (kąt odpowiadający). Będzie przyległy do kąta α + 30°.', steps: 'Kąt odpowiadający do 2α jest przyległy do α + 30°: 2α + α + 30° = 180°, 3α = 150°, α = 50°.' },
    { text: 'Ile stopni ma kąt α (najmniejszy kąt trójkąta)?', figure: { kind: 'triangle', labels: { A: 'α + 20°', B: 'α', C: '3α' } }, answer: 32, wrong: [52, 96, 36, 40], rule: TRIANGLE_RULE, steps: 'α + (α + 20°) + 3α = 180°, czyli 5α + 20° = 180°, 5α = 160°, α = 32°.' },
    { text: 'Najmniejszy kąt trójkąta jest o 20° mniejszy od drugiego i trzy razy mniejszy od trzeciego. Ile ma największy kąt?', answer: 96, wrong: [32, 52, 108, 90], rule: EQUATION_RULE, steps: 'Kąty: α, α + 20°, 3α. 5α + 20° = 180°, α = 32°. Największy: 3 · 32° = 96°.' },
    { text: 'Kąty trójkąta mają miary α, 2α i 3α. Ile stopni ma najmniejszy?', figure: { kind: 'triangle', labels: { A: '2α', B: 'α', C: '3α' } }, answer: 30, wrong: [60, 90, 36, 45], rule: TRIANGLE_RULE, steps: 'α + 2α + 3α = 180°, czyli 6α = 180°, α = 30°.' },
    { text: 'Jeden kąt trójkąta ma 30°, a drugi jest od niego o 10° większy. Ile ma trzeci kąt?', answer: 110, wrong: [140, 120, 100, 40], rule: 'Najpierw policz drugi kąt, potem odejmij oba od 180°.', steps: 'Drugi kąt: 30° + 10° = 40°. Trzeci: 180° − 30° − 40° = 110°.' },
    { text: 'W trójkącie prostokątnym jeden kąt ostry jest o 80° większy od drugiego. Ile ma mniejszy kąt ostry?', answer: 5, wrong: [85, 10, 50, 40], rule: 'Kąty ostre trójkąta prostokątnego mają razem 90°.', steps: 'x + (x + 80°) = 90°, czyli 2x = 10°, x = 5° (drugi ma 85°).' },
    { text: 'Jeden z kątów trójkąta jest równy sumie dwóch pozostałych. Ile ma ten największy kąt?', answer: 90, wrong: [60, 120, 100, 45], rule: 'Zapisz: największy = suma pozostałych, a wszystkie razem 180°.', steps: 'Jeśli największy to x, pozostałe mają razem też x: x + x = 180°, x = 90°.' },
    { text: 'Jeden z kątów trójkąta jest średnią arytmetyczną dwóch pozostałych. Ile ma ten średni kąt?', answer: 60, wrong: [45, 90, 30, 80], rule: 'Jeśli średni kąt to x, to dwa pozostałe mają razem 2x.', steps: 'x + 2x = 180°, czyli 3x = 180°, x = 60°.' },
    { text: 'Jeden z kątów przyległych jest 4 razy większy od drugiego. Ile ma mniejszy?', answer: 36, wrong: [45, 144, 30, 40], rule: 'Kąty przyległe mają razem 180°.', steps: 'x + 4x = 180°, czyli 5x = 180°, x = 36°.' },
    { text: 'Jeden z kątów przyległych jest o 40° większy od drugiego. Ile ma mniejszy?', answer: 70, wrong: [110, 50, 140, 20], rule: 'Kąty przyległe mają razem 180°.', steps: 'x + (x + 40°) = 180°, czyli 2x = 140°, x = 70°.' },
    { text: 'Równoległobok. Ile stopni ma kąt α?', figure: { kind: 'quad', shape: 'parallelogram', labels: { A: 'α', B: 'α + 40°' } }, answer: 70, wrong: [110, 50, 140, 20], rule: 'Kąty przy jednym boku równoległoboku mają razem 180°.', steps: 'α + (α + 40°) = 180°, czyli 2α = 140°, α = 70°.' },
    { text: 'Romb. Ile stopni ma kąt α?', figure: { kind: 'quad', shape: 'rhombus', labels: { A: 'α', B: '2α' } }, answer: 60, wrong: [120, 45, 90, 30], rule: 'Kąty przy jednym boku rombu mają razem 180°.', steps: 'α + 2α = 180°, czyli 3α = 180°, α = 60°.' },
    { text: 'Trapez. Ile stopni ma kąt α?', figure: { kind: 'quad', shape: 'trapezoid', labels: { A: '2α', D: '3α' } }, answer: 36, wrong: [72, 108, 30, 45], rule: 'Kąty przy jednym ramieniu trapezu mają razem 180°.', steps: '2α + 3α = 180°, czyli 5α = 180°, α = 36°.' },
    { text: 'Kąt rozwarty równoległoboku jest o 40° większy od ostrego. Ile ma kąt ostry?', answer: 70, wrong: [110, 50, 140, 20], rule: 'Kąt ostry i rozwarty równoległoboku mają razem 180°.', steps: 'x + (x + 40°) = 180°, czyli 2x = 140°, x = 70°.' },
    { text: 'W czworokącie dwa kąty są równe, trzeci jest równy ich sumie, a czwarty jest o 36° mniejszy niż trzeci. Ile ma każdy z dwóch równych kątów?', answer: 66, wrong: [132, 96, 60, 72], rule: QUAD_RULE, steps: 'Kąty: x, x, 2x, 2x − 36°. Razem 6x − 36° = 360°, 6x = 396°, x = 66° (kąty: 66°, 66°, 132°, 96°).' },
    { text: 'Jeden z kątów czworokąta jest trzy razy mniejszy od największego, a dwa pozostałe są równe i mają razem 200°. Ile ma najmniejszy kąt?', answer: 40, wrong: [120, 100, 53, 80], rule: QUAD_RULE, steps: 'Na dwa szukane kąty zostaje 360° − 200° = 160°. x + 3x = 160°, x = 40° (największy ma 120°).' },
  ].flatMap(algebra.measure);
}

function expressionQuestions(algebra) {
  return [
    { text: 'Jeden kąt trójkąta ma miarę α, a drugi jest od niego o 10° większy. Jaką miarę ma trzeci kąt?', answer: '170° − 2α', distractors: ['180° − 2α', '170° − α', '190° − 2α'], rule: EXPRESSION_RULE, steps: '180° − α − (α + 10°) = 180° − α − α − 10° = 170° − 2α.' },
    { text: 'Jeden kąt trójkąta ma miarę α, a drugi jest od niego trzy razy większy. Jaką miarę ma trzeci kąt?', answer: '180° − 4α', distractors: ['180° − 3α', '4α − 180°', '180° − 2α'], rule: EXPRESSION_RULE, steps: '180° − α − 3α = 180° − 4α.' },
    { text: 'Kąt między ramionami trójkąta równoramiennego ma miarę γ. Jaką miarę ma kąt przy podstawie?', answer: '90° − ½γ', distractors: ['180° − γ', '90° − γ', '180° − ½γ'], rule: 'Od 180° odejmij γ i to, co zostanie, podziel na dwa równe kąty.', steps: '(180° − γ) : 2 = 90° − ½γ.' },
    { text: 'Kąt przy podstawie trójkąta równoramiennego ma miarę α. Jaką miarę ma kąt między ramionami?', answer: '180° − 2α', distractors: ['180° − α', '90° − α', '2α'], rule: 'Oba kąty przy podstawie są równe.', steps: '180° − α − α = 180° − 2α.' },
    { text: 'Kąt ostry trójkąta prostokątnego ma miarę α. Jaką miarę ma drugi kąt ostry?', answer: '90° − α', distractors: ['180° − α', '90° + α', '90° − 2α'], rule: 'Kąty ostre trójkąta prostokątnego mają razem 90°.', steps: '90° − α.' },
    { text: 'Kąt ostry równoległoboku ma miarę α. Jaką miarę ma kąt rozwarty?', answer: '180° − α', distractors: ['90° − α', '360° − α', '180° − 2α'], rule: 'Kąty przy jednym boku równoległoboku mają razem 180°.', steps: '180° − α.' },
    { text: 'Kąt ostry trapezu równoramiennego ma miarę α. O ile większy jest kąt rozwarty tego trapezu?', answer: '180° − 2α', distractors: ['180° − α', '90° − α', '2α'], rule: 'Najpierw zapisz kąt rozwarty (razem z ostrym ma 180°), potem odejmij kąt ostry.', steps: 'Kąt rozwarty: 180° − α. Różnica: (180° − α) − α = 180° − 2α.' },
    { text: 'Kąt przyległy do kąta o mierze 2α ma miarę…', answer: '180° − 2α', distractors: ['2α', '90° − 2α', '360° − 2α'], rule: 'Kąty przyległe mają razem 180°.', steps: '180° − 2α.' },
    { text: 'W trójkącie równoramiennym kąt między ramionami ma miarę γ. Wysokość opuszczono z wierzchołka przy podstawie na ramię. Jaki kąt tworzy ta wysokość z podstawą?', answer: '½γ', distractors: ['γ', '90° − γ', '90° − ½γ'], rule: 'Kąt przy podstawie to 90° − ½γ. Wysokość odcina trójkąt prostokątny, w którym kąty ostre mają razem 90°.', steps: 'Kąt przy podstawie: 90° − ½γ. W trójkącie prostokątnym: 90° − (90° − ½γ) = ½γ.' },
    { text: 'Który rachunek poprawnie wyznacza trzeci kąt trójkąta o kątach α i α + 10°?', answer: '180° − α − (α + 10°)', distractors: ['180° − α − α + 10°', '180° − (α − α + 10°)', '360° − α − (α + 10°)'], rule: 'Odejmujesz cały drugi kąt, więc musi być w nawiasie.', steps: 'Odejmujemy całe wyrażenie α + 10°, dlatego w nawiasie: 180° − α − (α + 10°) = 170° − 2α.' },
  ].map(algebra.pick);
}

function buildAlgebraQuestions() {
  const algebra = makeAngleTopic('algebra');
  return [...equationQuestions(algebra), ...expressionQuestions(algebra)];
}

export const ANGLE_ALGEBRA_QUESTIONS = buildAlgebraQuestions();
