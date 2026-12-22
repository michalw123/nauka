// Chemia kl. 8 – „Szereg homologiczny alkanów” (kartkówka 19.01.2027).
// Zakres z Librusa: tabelka od metanu do dekanu – liczba atomów węgla, nazwa, wzór sumaryczny, półstrukturalny i grupowy.
// Źródło: Chemia Nowej Ery 8 (Nowa Era), rozdział 18, s. 103–109 (tabela 8, wzór ogólny CnH2n+2, nazwy z liczebników greckich).
import { makeTopic } from '../builders/nature-builders.js';

// testCount: ile pytań z tematu trafia do testu (razem 20).
const ALKANE_TOPICS = [
  { id: 'al-basics', label: 'Co to są alkany', icon: '🔗', testCount: 4 },
  { id: 'al-names', label: 'Nazwy: od metanu do dekanu', icon: '🔤', testCount: 4 },
  { id: 'al-molecular', label: 'Wzór sumaryczny', icon: '🧮', testCount: 4 },
  { id: 'al-semi', label: 'Wzór półstrukturalny', icon: '➖', testCount: 4 },
  { id: 'al-group', label: 'Wzór grupowy', icon: '📦', testCount: 4 },
];

// Tabelka z zeszytu: liczba atomów węgla → nazwa (dopełniacz = nazwa + „u”).
const NAMES = ['metan', 'etan', 'propan', 'butan', 'pentan', 'heksan', 'heptan', 'oktan', 'nonan', 'dekan'];
const ALKANES = NAMES.map((name, index) => ({ n: index + 1, name, of: `${name}u` }));
const byCarbons = (n) => ALKANES[n - 1];
/** „1 atom”, „3 atomy”, „5 atomów” (węgla). */
const atoms = (n) => `${n} ${n === 1 ? 'atom' : n <= 4 ? 'atomy' : 'atomów'}`;

const SUB = '₀₁₂₃₄₅₆₇₈₉';
const sub = (number) => String(number).replace(/\d/g, (digit) => SUB[digit]);
/** Wzór sumaryczny z indeksami dolnymi (do wyświetlania) i zwykłymi cyframi (do wpisywania). */
const molecular = (n, h = 2 * n + 2) => `C${n > 1 ? sub(n) : ''}H${sub(h)}`;
const molecularPlain = (n) => `C${n > 1 ? n : ''}H${2 * n + 2}`;
/** Wzór półstrukturalny: CH₃–CH₂–…–CH₃. */
const semi = (n) => (n === 1 ? 'CH₄' : ['CH₃', ...Array(n - 2).fill('CH₂'), 'CH₃'].join('–'));
/** Wzór grupowy: CH₃CH₃, CH₃CH₂CH₃, potem CH₃(CH₂)ₖCH₃. */
const group = (n) => {
  if (n === 2) return 'CH₃CH₃';
  if (n === 3) return 'CH₃CH₂CH₃';
  return `CH₃(CH₂)${sub(n - 2)}CH₃`;
};
const groupWithInner = (k) => `CH₃(CH₂)${sub(k)}CH₃`;
const neighbours = (n, count, max = 10) => [n + 1, n - 1, n + 2, n - 2, n + 3, n - 3].filter((m) => m >= 1 && m <= max).slice(0, count);
const greekRule = (n) => (n <= 4
  ? 'Cztery pierwsze alkany mają nazwy zwyczajowe. Wyrecytuj je po kolei od 1 atomu węgla: met-, et-, prop-, but- i doklej -an.'
  : `Weź liczebnik grecki oznaczający liczbę ${n} i doklej końcówkę -an.`);

const basics = makeTopic('al-basics', 'Alkany to węglowodory nasycone: wszystkie atomy węgla łączą się wiązaniami pojedynczymi. Nazwy kończą się na -an. Szereg homologiczny to zbiór związków o podobnej budowie i właściwościach; każdy kolejny alkan ma o 1 atom węgla i 2 atomy wodoru więcej (grupa –CH₂–). Wzór ogólny: CₙH₂ₙ₊₂.');
const names = makeTopic('al-names', 'Metan 1, etan 2, propan 3, butan 4 – to nazwy zwyczajowe. Od 5 atomów węgla nazwa = liczebnik grecki + -an: pentan 5, heksan 6, heptan 7, oktan 8, nonan 9, dekan 10.');
const molecularTopic = makeTopic('al-molecular', 'Wzór sumaryczny alkanu: CₙH₂ₙ₊₂, gdzie n to liczba atomów węgla. Liczba wodorów = 2 · n + 2, np. 3 węgle → 2 · 3 + 2 = 8 → C₃H₈.');
const semiTopic = makeTopic('al-semi', 'Wzór półstrukturalny pokazuje atomy i wiązania węgiel–węgiel. Na obu końcach łańcucha jest grupa CH₃, w środku grupy CH₂ – jest ich o 2 mniej niż atomów węgla, np. butan: CH₃–CH₂–CH₂–CH₃.');
const groupTopic = makeTopic('al-group', 'Wzór grupowy pomija wiązania. Od butanu powtarzające się grupy CH₂ zapisuje się w nawiasie z liczbą: CH₃(CH₂)ₖCH₃, gdzie k = liczba atomów węgla − 2, np. butan CH₃(CH₂)₂CH₃.');

const BASICS = [
  basics.pick('Alkany to węglowodory…', 'nasycone', ['nienasycone', 'zawierające tlen', 'nieorganiczne']),
  basics.pick('Jakimi wiązaniami są połączone atomy węgla w cząsteczkach alkanów?', 'wyłącznie pojedynczymi', ['wyłącznie podwójnymi', 'wyłącznie potrójnymi', 'pojedynczymi i podwójnymi']),
  basics.pick('Jaką końcówkę mają nazwy wszystkich alkanów?', '-an', ['-en', '-yn', '-ol']),
  basics.pick('Szereg homologiczny to…', 'zbiór związków organicznych o podobnej budowie i podobnych właściwościach chemicznych', ['mieszanina węglowodorów wydobywana z ziemi', 'zbiór pierwiastków z jednej grupy układu okresowego', 'zbiór wszystkich związków nieorganicznych']),
  basics.pick('O jaką grupę atomów różnią się dwa kolejne alkany w szeregu homologicznym?', '–CH₂–', ['–CH₃', '–CH₄', '–C₂H₆–']),
  basics.pick('Kolejny alkan w szeregu ma w cząsteczce o jeden atom węgla i…', 'dwa atomy wodoru więcej', ['jeden atom wodoru więcej', 'cztery atomy wodoru więcej', 'tyle samo atomów wodoru']),
  basics.pick('Wzór ogólny alkanów to…', 'CₙH₂ₙ₊₂', ['CₙH₂ₙ', 'CₙH₂ₙ₋₂', 'CₙHₙ₊₂']),
  basics.pick('Związki należące do szeregu homologicznego alkanów to…', 'homologi', ['izotopy', 'polimery', 'tlenki']),
  basics.write('Alkany to węglowodory…, bo wszystkie wiązania między atomami węgla są pojedyncze', ['nasycone', 'nasycony']),
  basics.write('Nazwy wszystkich alkanów kończą się na „-…”', ['an', '-an']),
  basics.write('Związki należące do jednego szeregu homologicznego to…', ['homologi', 'homolog']),
  { ...basics.write('Każdy kolejny alkan ma o … atomy wodoru więcej niż poprzedni (wpisz liczbę)', ['2', 'dwa']), rule: 'Porównaj etan C₂H₆ i propan C₃H₈: o ile wzrosła liczba przy H?' },
  basics.write('W cząsteczkach alkanów atomy węgla łączą się wyłącznie wiązaniami…', ['pojedynczymi', 'pojedyncze']),
  { ...basics.write('Wzór ogólny alkanów: CₙH…  (wpisz to, co stoi przy H, np. 3n)', ['2n+2', '2n + 2', '2·n+2', '2*n+2']), rule: 'Policz dla propanu C₃H₈: jak z liczby 3 dostać 8? Pomnóż i coś dodaj.' },
];

const NAMES_QUESTIONS = [
  ...ALKANES.map(({ n, name }) => ({ ...names.pick(`Jak nazywa się alkan, który ma ${atoms(n)} węgla w cząsteczce?`, name, neighbours(n, 3).map((m) => byCarbons(m).name)), rule: greekRule(n) })),
  ...[2, 4, 5, 6, 7, 8, 9, 10].map((n) => ({ ...names.write(`Alkan o ${n} atomach węgla w cząsteczce to…`, [byCarbons(n).name]), rule: greekRule(n) })),
  ...[3, 6, 8, 10].map((n) => ({ ...names.write(`Ile atomów węgla ma cząsteczka ${byCarbons(n).of}? (wpisz liczbę)`, [String(n)]), rule: n <= 4 ? 'Wyrecytuj od początku: metan 1, etan 2… i licz dalej.' : `Odczytaj liczebnik grecki z początku nazwy „${byCarbons(n).name}”.` })),
];

const MOLECULAR = [
  ...[2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => ({
    ...molecularTopic.pick(`Wzór sumaryczny ${byCarbons(n).of} to…`, molecular(n), [molecular(n, 2 * n), molecular(n, 2 * n + 1), molecular(n, 2 * n + 4)]),
    rule: `${byCarbons(n).name} ma ${atoms(n)} węgla. Wodorów: 2 · ${n} + 2.`,
  })),
  molecularTopic.pick('Który wzór jest wzorem alkanu?', 'C₇H₁₆', ['C₂H₂', 'C₆H₁₂', 'C₅H₈']),
  molecularTopic.pick('Który wzór jest wzorem alkanu?', 'C₈H₁₈', ['C₃H₆', 'C₄H₈', 'C₆H₆']),
  molecularTopic.pick('Wzór sumaryczny pokazuje…', 'tylko rodzaj i liczbę atomów w cząsteczce', ['wszystkie wiązania w cząsteczce', 'tylko wiązania węgiel–węgiel', 'kształt cząsteczki']),
  ...[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => ({
    ...molecularTopic.write(`Wpisz wzór sumaryczny ${byCarbons(n).of} (zwykłymi cyframi, np. C2H6)`, [molecularPlain(n), molecular(n)], 'Wpisz wzór'),
    rule: `${byCarbons(n).name}: ${atoms(n)} węgla. Wodorów: 2 · ${n} + 2.`,
  })),
];

const SEMI = [
  semiTopic.pick('Wzór półstrukturalny pokazuje…', 'rodzaj i liczbę atomów oraz wiązania węgiel–węgiel', ['tylko rodzaj i liczbę atomów', 'tylko wiązania węgiel–wodór', 'tylko liczbę atomów węgla']),
  ...[3, 4, 5, 6, 7].map((n) => ({
    ...semiTopic.pick(`Wzór półstrukturalny ${byCarbons(n).of} to…`, semi(n), [semi(n - 1), semi(n + 1), group(n)]),
    rule: `${byCarbons(n).name} ma ${atoms(n)} węgla: 2 grupy CH₃ na końcach, a w środku ${n} − 2 grup CH₂, połączone kreskami.`,
  })),
  ...[2, 4, 6, 8].map((n) => ({
    ...semiTopic.pick(`Którego alkanu to wzór półstrukturalny: ${semi(n)}?`, byCarbons(n).name, neighbours(n, 3).map((m) => byCarbons(m).name)),
    rule: 'Policz wszystkie grupy CH₃ i CH₂ – każda to jeden atom węgla.',
  })),
  ...[3, 5, 6, 7, 9, 10].map((n) => ({
    ...semiTopic.write(`Ile grup CH₂ jest we wzorze półstrukturalnym ${byCarbons(n).of}? (wpisz liczbę)`, [String(n - 2)], 'Wpisz liczbę'),
    rule: `${byCarbons(n).name} ma ${atoms(n)} węgla. Dwa z nich są w grupach CH₃ na końcach – odejmij je.`,
  })),
  { ...semiTopic.write('Na obu końcach łańcucha we wzorze półstrukturalnym alkanu stoi grupa CH… (wpisz cyfrę)', ['3', 'trzy']), rule: 'Skrajny atom węgla łączy się tylko z jednym innym węglem. Węgiel tworzy 4 wiązania – ile zostaje dla wodorów?' },
  semiTopic.write('Wzór, który pokazuje atomy i wiązania węgiel–węgiel, to wzór…', ['półstrukturalny']),
];

const GROUP = [
  groupTopic.pick('Czym wzór grupowy różni się od półstrukturalnego?', 'pomija wiązania między atomami', ['pomija atomy wodoru', 'pokazuje wszystkie wiązania C–H', 'nie pokazuje liczby atomów']),
  groupTopic.pick('Wzór grupowy etanu to…', 'CH₃CH₃', ['CH₃–CH₃', 'C₂H₆', 'CH₃CH₂CH₃']),
  groupTopic.pick('Wzór grupowy propanu to…', 'CH₃CH₂CH₃', ['CH₃–CH₂–CH₃', 'C₃H₈', 'CH₃(CH₂)₂CH₃']),
  ...[4, 5, 6, 7, 8, 9, 10].map((n) => ({
    ...groupTopic.pick(`Wzór grupowy ${byCarbons(n).of} to…`, group(n), [groupWithInner(n - 1), groupWithInner(n), n - 3 >= 2 ? groupWithInner(n - 3) : groupWithInner(n + 1)]),
    rule: `${byCarbons(n).name}: ${atoms(n)} węgla. Dwa są w CH₃ na końcach, reszta idzie do nawiasu (CH₂).`,
  })),
  ...[4, 5, 6, 7, 8, 9, 10].map((n) => ({
    ...groupTopic.write(`Wzór grupowy ${byCarbons(n).of}: CH₃(CH₂)…CH₃ – jaka liczba stoi przy nawiasie?`, [String(n - 2)], 'Wpisz liczbę'),
    rule: `${byCarbons(n).name} ma ${atoms(n)} węgla. Odejmij dwa z grup CH₃ na końcach.`,
  })),
  groupTopic.write('Wzór, który pomija wiązania i pokazuje tylko grupy atomów, to wzór…', ['grupowy']),
];

const ALKANE_QUESTIONS = [...BASICS, ...NAMES_QUESTIONS, ...MOLECULAR, ...SEMI, ...GROUP];

/** Chemia (klasa 8): szereg homologiczny alkanów, od metanu do dekanu. */
export const CHEMISTRY_ALKANES_SUBJECT = {
  id: 'chem-alkanes',
  label: 'Chemia – alkany od metanu do dekanu',
  icon: '🔗',
  description: 'Nazwy alkanów, wzory sumaryczne, półstrukturalne i grupowe, szereg homologiczny',
  topics: ALKANE_TOPICS,
  questions: ALKANE_QUESTIONS,
};

