// Matematyka – sprawdzian „Mnożenie i dzielenie” (zakres z Librusa, 17.12).
import { makeNumberTopic } from '../builders/number-builders.js';

// testCount: ile pytań z tematu trafia do testu (razem 20).
export const MULDIV_TOPICS = [
  { id: 'md-single', label: 'Mnożenie w pamięci', icon: '✖️', testCount: 2 },
  { id: 'md-swap', label: 'Zmiana kolejności czynników', icon: '🔄', testCount: 2 },
  { id: 'md-divide', label: 'Dzielenie liczb dwucyfrowych', icon: '➗', testCount: 4 },
  { id: 'md-zeros', label: 'Liczby z zerami na końcu', icon: '0️⃣', testCount: 4 },
  { id: 'md-parts', label: 'Mnożenie i dzielenie po kawałku', icon: '🧩', testCount: 4 },
  { id: 'md-word', label: 'Zadania tekstowe', icon: '📖', testCount: 4 },
];

const single = makeNumberTopic('md-single', 'Nie pamiętasz? Policz sąsiednie działanie z tabliczki i dodaj albo odejmij jedną liczbę.');
const swap = makeNumberTopic('md-swap', 'Czynniki można zamieniać miejscami. Najpierw pomnóż te, które dają 10 albo 100.');
const divide = makeNumberTopic('md-divide', 'Rozbij liczbę na dwie części, które łatwo podzielić, i dodaj wyniki.');
const zeros = makeNumberTopic('md-zeros', 'Mnożenie: pomnóż bez zer i dopisz wszystkie zera. Dzielenie: skreśl po tyle samo zer w obu liczbach.');
const parts = makeNumberTopic('md-parts', 'Rozbij większą liczbę na setki, dziesiątki i jedności. Policz każdą część osobno i dodaj.');
const word = makeNumberTopic('md-word', '„Razy więcej” to mnożenie, „razy mniej” to dzielenie. „O ile więcej” to odejmowanie, „o tyle więcej” to dodawanie.');

const SINGLE_PAIRS = [[7, 8], [6, 9], [8, 8], [9, 7], [6, 7], [8, 6], [9, 9], [7, 7], [9, 4], [8, 9], [6, 6], [4, 7]];

const SWAP_TASKS = [
  ['7 × 4 = 4 × ?', 7, 'Zmiana kolejności nie zmienia wyniku: 7 × 4 = 4 × 7.', [4, 28]],
  ['5 × 9 = ? × 5', 9, 'Zmiana kolejności nie zmienia wyniku: 5 × 9 = 9 × 5.', [5, 45]],
  ['3 × 8 = 24, więc 8 × 3 = ?', 24, 'To te same czynniki w innej kolejności, więc wynik jest ten sam: 24.', [11, 32]],
  ['2 × 7 × 5 = ?', 70, 'Najpierw 2 × 5 = 10, potem 10 × 7 = 70.', [60, 35]],
  ['5 × 8 × 2 = ?', 80, 'Najpierw 5 × 2 = 10, potem 10 × 8 = 80.', [70, 40]],
  ['4 × 6 × 5 = ?', 120, 'Najpierw 4 × 5 = 20, potem 20 × 6 = 120.', [100, 110]],
  ['5 × 13 × 2 = ?', 130, 'Najpierw 5 × 2 = 10, potem 10 × 13 = 130.', [65, 26]],
  ['25 × 7 × 4 = ?', 700, 'Najpierw 25 × 4 = 100, potem 100 × 7 = 700.', [175, 600]],
  ['2 × 9 × 50 = ?', 900, 'Najpierw 2 × 50 = 100, potem 100 × 9 = 900.', [450, 180]],
  ['20 × 6 × 5 = ?', 600, 'Najpierw 20 × 5 = 100, potem 100 × 6 = 600.', [120, 500]],
];

const DIVIDE_PAIRS = [[84, 4], [96, 8], [72, 6], [91, 7], [65, 5], [78, 6], [96, 6], [85, 5], [68, 4], [54, 3], [57, 3], [92, 4], [48, 3], [98, 7], [75, 5], [64, 4]];

const ZERO_PRODUCTS = [[30, 40], [600, 7], [50, 80], [200, 90], [70, 300], [8, 500], [60, 60], [400, 20]];
const ZERO_QUOTIENTS = [[2400, 60], [4500, 9], [3600, 400], [5600, 70], [800, 20], [6300, 900], [42000, 600], [2000, 50]];

const PART_PRODUCTS = [[123, 4], [214, 3], [46, 7], [58, 6], [132, 5], [27, 8], [315, 3], [64, 9]];
// [dzielna, dzielnik, części, na które łatwo rozbić dzielną]
const PART_QUOTIENTS = [
  [648, 6, [600, 48]], [848, 4, [800, 48]], [369, 3, [300, 60, 9]], [525, 5, [500, 25]],
  [936, 3, [900, 36]], [484, 4, [400, 80, 4]], [714, 7, [700, 14]], [168, 8, [160, 8]],
];

const WORD_TASKS = [
  ['Ola ma 8 naklejek, a Kuba 4 razy więcej. Ile naklejek ma Kuba?', 32, '4 razy więcej, czyli 8 × 4 = 32.', [12, 2]],
  ['Tata ma 36 lat, a Natan jest 4 razy młodszy. Ile lat ma Natan?', 9, '4 razy młodszy, czyli 36 : 4 = 9.', [32, 40]],
  ['Książka kosztuje 45 zł, a zeszyt jest 9 razy tańszy. Ile złotych kosztuje zeszyt?', 5, '9 razy tańszy, czyli 45 : 9 = 5.', [36, 54]],
  ['Kasia ma 24 kredki, a Ania 6. Ile razy więcej kredek ma Kasia?', 4, '„Ile razy więcej” to dzielenie: 24 : 6 = 4.', [18, 30]],
  ['Kasia ma 24 kredki, a Ania 6. O ile więcej kredek ma Kasia?', 18, '„O ile więcej” to odejmowanie: 24 − 6 = 18.', [4, 30]],
  ['Rower kosztuje 800 zł, a hulajnoga 200 zł. Ile razy droższy jest rower?', 4, '800 : 200 = 4.', [600, 1000]],
  ['Pies waży 18 kg, a kot jest o 12 kg lżejszy. Ile kilogramów waży kot?', 6, '„O 12 kg lżejszy” to odejmowanie: 18 − 12 = 6.', [30, 216]],
  ['W klasie jest 7 ławek, w każdej siedzi 2 uczniów, a 3 uczniów stoi. Ilu uczniów jest w klasie?', 17, '7 × 2 = 14, a potem 14 + 3 = 17.', [12, 14]],
  ['Mama kupiła 5 paczek po 6 jogurtów. Zjedliśmy 8. Ile jogurtów zostało?', 22, '5 × 6 = 30, a potem 30 − 8 = 22.', [30, 38]],
  ['Bilet dla dorosłego kosztuje 30 zł, a bilet dla dziecka jest 2 razy tańszy. Ile złotych zapłacą 2 dorośli i 1 dziecko?', 75, 'Dziecko: 30 : 2 = 15. Dorośli: 2 × 30 = 60. Razem 60 + 15 = 75.', [45, 90]],
  ['Wojtek zebrał 15 kasztanów, a Staś 3 razy więcej. Ile kasztanów zebrali razem?', 60, 'Staś: 15 × 3 = 45. Razem 15 + 45 = 60.', [45, 18]],
  ['96 cukierków rozdzielono po równo między 8 dzieci. Ile cukierków dostało każde dziecko?', 12, '96 : 8 = 12, bo 80 : 8 = 10 i 16 : 8 = 2.', [88, 104]],
  ['Ile razy liczba 56 jest większa od 7?', 8, '56 : 7 = 8.', [49, 63]],
  ['Jaka liczba jest o 25 większa od 48?', 73, '„O 25 większa” to dodawanie: 48 + 25 = 73.', [23, 63]],
  ['Jaka liczba jest 6 razy mniejsza od 54?', 9, '„6 razy mniejsza” to dzielenie: 54 : 6 = 9.', [48, 60]],
  ['Jaka liczba jest 7 razy większa od 12?', 84, '„7 razy większa” to mnożenie: 12 × 7 = 84.', [19, 74]],
];

function withoutZeros(value) {
  return Number(String(value).replace(/0+$/, ''));
}

function zerosOf(value) {
  return String(value).length - String(withoutZeros(value)).length;
}

function zerosText(count) {
  if (count === 1) return '1 zero';
  return `${count} ${count < 5 ? 'zera' : 'zer'}`;
}

/** Podpowiedź do dzielenia: rozbicie na pełne dziesiątki dzielnika i resztę. */
function divideHint(number, divisor) {
  const tens = Math.floor(number / divisor / 10) * 10 * divisor;
  const rest = number - tens;
  return `${number} = ${tens} + ${rest}. ${tens} : ${divisor} = ${tens / divisor} i ${rest} : ${divisor} = ${rest / divisor}, razem ${number / divisor}.`;
}

function productPartsHint(number, factor) {
  const digits = String(number).split('').map(Number);
  const places = digits.map((digit, index) => digit * 10 ** (digits.length - 1 - index)).filter((part) => part > 0);
  return `${places.map((part) => `${part} × ${factor} = ${part * factor}`).join(', ')}. Razem ${number * factor}.`;
}

function zeroProductHint(first, second) {
  const count = zerosOf(first) + zerosOf(second);
  return `${withoutZeros(first)} × ${withoutZeros(second)} = ${withoutZeros(first) * withoutZeros(second)}, dopisz ${zerosText(count)}: ${first * second}.`;
}

function zeroQuotientHint(number, divisor) {
  const cut = Math.min(zerosOf(number), zerosOf(divisor));
  if (cut === 0) return `${withoutZeros(number)} : ${divisor} = ${withoutZeros(number) / divisor}, dopisz ${zerosText(zerosOf(number))}: ${number / divisor}.`;
  return `Skreśl ${zerosText(cut)} w obu liczbach: ${number / 10 ** cut} : ${divisor / 10 ** cut} = ${number / divisor}.`;
}

export const MULDIV_QUESTIONS = [
  ...SINGLE_PAIRS.flatMap(([first, second]) => single.ask(`${first} × ${second} = ?`, first * second, `${first} × ${second} = ${first * second}`, [first * (second - 1), (first + 1) * second])),
  ...SWAP_TASKS.flatMap((task) => swap.ask(...task)),
  ...DIVIDE_PAIRS.flatMap(([number, divisor]) => divide.ask(`${number} : ${divisor} = ?`, number / divisor, divideHint(number, divisor))),
  ...ZERO_PRODUCTS.flatMap(([first, second]) => zeros.ask(`${first} × ${second} = ?`, first * second, zeroProductHint(first, second), [first * second * 10, (first * second) / 10])),
  ...ZERO_QUOTIENTS.flatMap(([number, divisor]) => zeros.ask(`${number} : ${divisor} = ?`, number / divisor, zeroQuotientHint(number, divisor), [(number / divisor) * 10, number / divisor / 10])),
  ...PART_PRODUCTS.flatMap(([number, factor]) => parts.ask(`${number} × ${factor} = ?`, number * factor, productPartsHint(number, factor), [number * factor - factor, number * factor + 10])),
  ...PART_QUOTIENTS.flatMap(([number, divisor, pieces]) => parts.ask(
    `${number} : ${divisor} = ?`,
    number / divisor,
    `${number} = ${pieces.join(' + ')}. ${pieces.map((piece) => `${piece} : ${divisor} = ${piece / divisor}`).join(', ')}. Razem ${number / divisor}.`,
  )),
  ...WORD_TASKS.flatMap((task) => word.ask(...task)),
];
