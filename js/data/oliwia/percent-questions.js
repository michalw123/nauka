// Matematyka kl. 8 – procenty, powtórzenie do egzaminu (test 17.12).
import { formatNumber, makeNumberTopic } from '../builders/number-builders.js';
import { PERCENT_BOOK_QUESTIONS, PERCENT_BOOK_TOPIC } from './percent-book-questions.js';

// testCount: ile pytań z tematu trafia do testu (razem 20).
const PERCENT_TOPICS = [
  { id: 'pc-convert', label: 'Ułamek i procent', icon: '🔁', testCount: 2 },
  { id: 'pc-of', label: 'Procent z liczby', icon: '🍰', testCount: 3 },
  { id: 'pc-find', label: 'Liczba z danego procentu', icon: '🔍', testCount: 3 },
  { id: 'pc-what', label: 'Jakim procentem jest liczba', icon: '❓', testCount: 3 },
  { id: 'pc-change', label: 'Podwyżki i obniżki', icon: '🏷️', testCount: 3 },
  { id: 'pc-word', label: 'Zadania egzaminacyjne', icon: '🎓', testCount: 2 },
  PERCENT_BOOK_TOPIC,
];

const convert = makeNumberTopic('pc-convert', 'Procent to setna część. Żeby zamienić liczbę na procent, pomnóż ją przez 100%.');
const of = makeNumberTopic('pc-of', 'p% liczby to p/100 tej liczby. Wygodnie zacząć od 10% (dzielenie przez 10) albo 1%.');
const find = makeNumberTopic('pc-find', 'Policz, ile to 1%, a potem pomnóż przez 100.');
const what = makeNumberTopic('pc-what', 'Podziel część przez całość i pomnóż przez 100%.');
const change = makeNumberTopic('pc-change', 'Obniżka o p% zostawia (100 − p)% ceny, podwyżka daje (100 + p)%. Zmianę zawsze liczymy od ceny początkowej.');
const word = makeNumberTopic('pc-word', 'Ustal, co jest całością (100%). Punkty procentowe to zwykła różnica procentów.');

// [zapis liczby, ile to procent, wyjaśnienie]
const CONVERT_TASKS = [
  ['0,4', 40, '0,4 · 100% = 40%'], ['0,07', 7, '0,07 · 100% = 7%'], ['1,5', 150, '1,5 · 100% = 150%'],
  ['3/5', 60, '3/5 = 6/10 = 60%'], ['1/4', 25, '1/4 = 25/100 = 25%'], ['3/4', 75, '3/4 = 75/100 = 75%'],
  ['7/20', 35, '7/20 = 35/100 = 35%'], ['1/8', 12.5, '1/8 = 0,125 = 12,5%'], ['9/10', 90, '9/10 = 90/100 = 90%'],
  ['1/20', 5, '1/20 = 5/100 = 5%'], ['0,6', 60, '0,6 · 100% = 60%'], ['2', 200, '2 · 100% = 200%'],
];
const OF_TASKS = [[15, 80], [20, 45], [25, 160], [10, 370], [5, 240], [30, 90], [75, 48], [150, 60], [1, 700], [12, 50], [40, 35], [8, 250], [120, 45]];
// [procent, jego wartość] → szukana liczba
const FIND_TASKS = [[20, 12], [25, 9], [10, 7], [50, 23], [75, 60], [5, 4], [40, 18], [150, 90], [30, 24], [12, 6], [60, 45], [125, 100]];
// [część, całość]
const WHAT_TASKS = [[12, 48], [9, 45], [30, 40], [7, 35], [18, 60], [45, 30], [3, 60], [21, 84], [36, 90], [8, 200], [50, 40], [27, 36]];
const DROPS = [[80, 25], [120, 15], [250, 20], [60, 5], [400, 35]];
const RISES = [[50, 20], [200, 8], [90, 10], [140, 25]];
const CHANGE_TASKS = [
  ['Cena wzrosła z 40 zł do 50 zł. O ile procent wzrosła?', 25, 'Wzrost o 10 zł, a 10 z 40 to 25%.', [20, 10]],
  ['Cena spadła z 80 zł do 60 zł. O ile procent spadła?', 25, 'Spadek o 20 zł, a 20 z 80 to 25%.', [20, 33]],
  ['Cena wzrosła z 200 zł do 230 zł. O ile procent wzrosła?', 15, 'Wzrost o 30 zł, a 30 z 200 to 15%.', [30, 13]],
  ['Cena spadła z 50 zł do 35 zł. O ile procent spadła?', 30, 'Spadek o 15 zł, a 15 z 50 to 30%.', [15, 70]],
  ['Po obniżce o 20% buty kosztują 160 zł. Ile złotych kosztowały przed obniżką?', 200, '160 zł to 80% dawnej ceny. 1% = 2 zł, więc 100% = 200 zł.', [192, 180]],
  ['Po podwyżce o 25% bilet kosztuje 50 zł. Ile złotych kosztował wcześniej?', 40, '50 zł to 125% dawnej ceny. 1% = 0,40 zł, więc 100% = 40 zł.', [37.5, 25]],
  ['Po obniżce o 30% kurtka kosztuje 210 zł. Ile złotych kosztowała przed obniżką?', 300, '210 zł to 70% dawnej ceny. 1% = 3 zł, więc 100% = 300 zł.', [273, 240]],
  ['Cenę 100 zł podniesiono o 10%, a potem nową cenę obniżono o 10%. Ile złotych kosztuje teraz towar?', 99, 'Po podwyżce 110 zł. 10% ze 110 zł to 11 zł, więc 110 − 11 = 99 zł.', [100, 101]],
  ['Bluzkę za 120 zł przeceniono o 25%, a potem jeszcze o 10%. Ile złotych kosztuje teraz?', 81, 'Po pierwszej obniżce 90 zł. 10% z 90 zł to 9 zł, więc 81 zł.', [78, 85]],
];
const WORD_TASKS = [
  ['W klasie jest 25 uczniów, 40% to chłopcy. Ile jest dziewcząt?', 15, 'Chłopców jest 40% z 25, czyli 10. Dziewcząt 25 − 10 = 15.', [10, 60]],
  ['W klasie jest 30 osób, 12 z nich dojeżdża rowerem. Jaki to procent klasy?', 40, '12 : 30 = 0,4 = 40%.', [12, 36]],
  ['Poparcie wzrosło z 20% do 25%. O ile punktów procentowych wzrosło?', 5, 'Punkty procentowe to różnica: 25 − 20 = 5.', [25, 20]],
  ['Poparcie wzrosło z 20% do 25%. O ile procent wzrosło?', 25, 'Wzrost o 5 punktów, a 5 z 20 to 25%.', [5, 20]],
  ['W 200 g roztworu jest 30 g soli. Jakie jest stężenie procentowe roztworu?', 15, '30 : 200 = 0,15 = 15%.', [30, 17]],
  ['Ile gramów cukru jest w 250 g roztworu o stężeniu 8%?', 20, '8% z 250 g = 0,08 · 250 = 20 g.', [8, 31.25]],
  ['Na lokatę wpłacono 2000 zł. Oprocentowanie wynosi 5% w skali roku. Ile złotych odsetek będzie po roku (bez podatku)?', 100, '5% z 2000 zł = 100 zł.', [2100, 10]],
  ['Cena netto to 300 zł, a VAT wynosi 23%. Ile złotych wynosi cena brutto?', 369, '23% z 300 zł = 69 zł, więc 300 + 69 = 369 zł.', [323, 69]],
  ['Na teście można było zdobyć 40 punktów. Oliwia zdobyła 34. Ile to procent?', 85, '34 : 40 = 0,85 = 85%.', [34, 74]],
  ['Do zaliczenia potrzeba 30% z 50 punktów. Ile to punktów?', 15, '30% z 50 = 0,3 · 50 = 15.', [30, 20]],
  ['Z 60 zadań rozwiązano już 45. Ile procent zadań zostało do rozwiązania?', 25, 'Zostało 15 zadań, a 15 z 60 to 25%.', [75, 15]],
  ['Rower kosztował 1200 zł. W promocji jest o 15% tańszy. Ile złotych można zaoszczędzić?', 180, '15% z 1200 zł = 180 zł.', [1020, 150]],
];

const percentOf = (percent, number) => (percent * number) / 100;

const PERCENT_QUESTIONS = [
  ...CONVERT_TASKS.flatMap(([form, percent, hint]) => convert.ask(`Ile to procent: ${form}?`, percent, hint, [percent * 10, percent / 10])),
  ...OF_TASKS.flatMap(([percent, number]) => of.ask(
    `${percent}% liczby ${number} to…`,
    percentOf(percent, number),
    `${percent}% z ${number} = ${formatNumber(percent / 100)} · ${number} = ${formatNumber(percentOf(percent, number))}`,
    [percent + number, Math.abs(number - percent)],
  )),
  ...FIND_TASKS.flatMap(([percent, value]) => find.ask(
    `${percent}% pewnej liczby to ${value}. Jaka to liczba?`,
    (value * 100) / percent,
    `${percent}% to ${value}, więc 1% to ${formatNumber(value / percent)}, a 100% to ${formatNumber((value * 100) / percent)}.`,
    [percentOf(percent, value), value + percent],
  )),
  ...WHAT_TASKS.flatMap(([part, whole]) => what.ask(
    `Jakim procentem liczby ${whole} jest liczba ${part}?`,
    (part * 100) / whole,
    `${part} : ${whole} = ${formatNumber(part / whole)} = ${formatNumber((part * 100) / whole)}%`,
    [Math.round((whole * 1000) / part) / 10, Math.abs(whole - part)],
  )),
  ...DROPS.flatMap(([price, percent]) => change.ask(
    `Cenę ${price} zł obniżono o ${percent}%. Ile złotych wynosi nowa cena?`,
    price - percentOf(percent, price),
    `${percent}% z ${price} zł = ${formatNumber(percentOf(percent, price))} zł, więc ${price} − ${formatNumber(percentOf(percent, price))} = ${formatNumber(price - percentOf(percent, price))} zł.`,
    [price - percent, percentOf(percent, price)],
  )),
  ...RISES.flatMap(([price, percent]) => change.ask(
    `Cenę ${price} zł podniesiono o ${percent}%. Ile złotych wynosi nowa cena?`,
    price + percentOf(percent, price),
    `${percent}% z ${price} zł = ${formatNumber(percentOf(percent, price))} zł, więc ${price} + ${formatNumber(percentOf(percent, price))} = ${formatNumber(price + percentOf(percent, price))} zł.`,
    [price + percent, percentOf(percent, price)],
  )),
  ...CHANGE_TASKS.flatMap((task) => change.ask(...task)),
  ...WORD_TASKS.flatMap((task) => word.ask(...task)),
  ...PERCENT_BOOK_QUESTIONS,
];

/** Procenty (klasa 8): osobna strona z jednym przedmiotem. */
export const PERCENT_SUBJECT = {
  id: 'percent',
  label: 'Procenty – powtórzenie do egzaminu',
  icon: '💯',
  description: 'Procent z liczby, liczba z procentu, podwyżki, obniżki i zadania egzaminacyjne',
  topics: PERCENT_TOPICS,
  questions: PERCENT_QUESTIONS,
};
