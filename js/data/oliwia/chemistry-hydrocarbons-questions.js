// Chemia kl. 8 – „Naturalne źródła węglowodorów” (test 15.12, karta pracy z podręcznikiem i zeszytem).
// Pytania z podręcznika, rozdział 17, s. 98–102 (zdjęcia od Oliwii, 13.12.2026).
import { makeTopic } from '../builders/nature-builders.js';

// testCount: ile pytań z tematu trafia do testu (razem 20).
const CHEM_TOPICS = [
  { id: 'ch-organic', label: 'Związki organiczne', icon: '🧬', testCount: 4 },
  { id: 'ch-structure', label: 'Budowa węglowodorów', icon: '🔗', testCount: 3 },
  { id: 'ch-fuels', label: 'Paliwa kopalne', icon: '⛽', testCount: 5 },
  { id: 'ch-distill', label: 'Destylacja ropy naftowej', icon: '🏭', testCount: 5 },
  { id: 'ch-cycle', label: 'Obieg węgla', icon: '🔄', testCount: 3 },
];

const organic = makeTopic('ch-organic', 'Związki organiczne są zbudowane głównie z atomów węgla i wodoru (mogą zawierać też tlen, azot, siarkę, fosfor). Węglowodory – wyłącznie z węgla i wodoru.');
const structure = makeTopic('ch-structure', 'Węgiel w związkach organicznych jest zawsze czterowartościowy, czyli tworzy 4 wiązania. Atomy węgla łączą się w łańcuchy proste, rozgałęzione lub w pierścienie.');
const fuels = makeTopic('ch-fuels', 'Paliwa kopalne: gaz ziemny (mieszanina gazowych węglowodorów), ropa naftowa (ciekła mieszanina jednorodna węglowodorów) i węgle kopalne (stałe, dużo węgla – węgiel kamienny ma 75–92% węgla).');
const distill = makeTopic('ch-distill', 'Destylacja: ropę ogrzewa się do ok. 400°C. Na górze kolumny (najzimniej) skraplają się małe cząsteczki, na dole (najcieplej) duże. Od góry: gaz rafineryjny, benzyny, nafty, oleje napędowe, mazut.');
const cycle = makeTopic('ch-cycle', 'Obieg węgla: rośliny pobierają tlenek węgla(IV) w fotosyntezie, zwierzęta biorą węgiel z pokarmem, a oddychanie i spalanie oddają tlenek węgla(IV) do atmosfery. Szczątki rozkładają się i węgiel trafia do gleby.');

const ORGANIC = [
  organic.pick('Związki organiczne są zbudowane głównie z atomów…', 'węgla i wodoru', ['tlenu i wodoru', 'węgla i tlenu', 'azotu i siarki']),
  organic.pick('Węglowodory to związki zbudowane…', 'wyłącznie z atomów węgla i wodoru', ['głównie z węgla, tlenu i azotu', 'wyłącznie z atomów węgla', 'z węgla, wodoru i tlenu']),
  organic.pick('Do której grupy należą tlenki, wodorotlenki, kwasy i sole?', 'związki nieorganiczne', ['węglowodory', 'pochodne węglowodorów', 'paliwa kopalne']),
  organic.pick('Do której grupy należą alkany, alkeny i alkiny?', 'węglowodory', ['pochodne węglowodorów', 'związki nieorganiczne', 'sole']),
  organic.pick('Do której grupy należą alkohole, kwasy karboksylowe i estry?', 'pochodne węglowodorów', ['węglowodory', 'związki nieorganiczne', 'paliwa kopalne']),
  organic.pick('Jakie pierwiastki, oprócz węgla i wodoru, mogą zawierać niektóre związki organiczne?', 'tlen, azot, siarkę, fosfor', ['sód, potas, wapń', 'żelazo, miedź, cynk', 'hel, neon, argon']),
  organic.write('Związki zbudowane głównie z atomów węgla i wodoru to związki…', ['organiczne']),
  organic.write('Związki zbudowane wyłącznie z atomów węgla i wodoru to…', ['węglowodory', 'węglowodór']),
  organic.write('Tlenki, wodorotlenki, kwasy i sole to związki…', ['nieorganiczne']),
  organic.write('Alkohole, kwasy karboksylowe i estry to … węglowodorów', ['pochodne']),
  organic.write('Alkany, alkeny i alkiny to…', ['węglowodory']),
];

const STRUCTURE = [
  structure.pick('Ile wiązań tworzy atom węgla w związkach organicznych?', '4', ['2', '3', '1']),
  structure.pick('Jaką wartościowość ma węgiel w związkach organicznych?', 'IV', ['II', 'I', 'III']),
  structure.pick('Jak mogą łączyć się atomy węgla w cząsteczkach węglowodorów?', 'w łańcuchy proste, rozgałęzione lub pierścienie', ['tylko w łańcuchy proste', 'tylko w pierścienie', 'nie łączą się ze sobą, tylko z wodorem']),
  structure.pick('Cząsteczka C₄H₈ z podręcznika ma budowę…', 'w formie pierścienia', ['łańcucha prostego', 'łańcucha rozgałęzionego', 'kulistą bez wiązań']),
  structure.pick('Ile atomów węgla ma cząsteczka C₄H₁₀?', '4', ['10', '14', '2']),
  structure.write('Atom węgla w związkach organicznych zawsze tworzy … wiązania (wpisz liczbę)', ['4', 'cztery']),
  structure.write('Łańcuch węglowy może być prosty albo…', ['rozgałęziony']),
  structure.write('Atomy węgla mogą też tworzyć zamknięty…', ['pierścień']),
  structure.write('Węgiel w związkach organicznych jest zawsze cztero…', ['wartościowy']),
];

const FUELS = [
  fuels.pick('Co zalicza się przede wszystkim do paliw kopalnych?', 'gaz ziemny, ropa naftowa i węgle kopalne', ['drewno, słoma i biogaz', 'benzyna, nafta i asfalt', 'wodór, tlen i azot']),
  fuels.pick('Gaz ziemny to…', 'mieszanina gazowych węglowodorów', ['czysty wodór', 'ciekła mieszanina węglowodorów', 'mieszanina związków w stanie stałym']),
  fuels.pick('Ropa naftowa to…', 'ciekła mieszanina jednorodna węglowodorów', ['mieszanina gazów o małych cząsteczkach', 'skała zawierająca 75–92% węgla', 'czysty związek chemiczny']),
  fuels.pick('Węgle kopalne to mieszaniny o dużej zawartości węgla w stanie…', 'stałym', ['ciekłym', 'gazowym', 'plazmy']),
  fuels.pick('Ile procent węgla pierwiastkowego zawiera węgiel kamienny?', '75–92%', ['5–10%', '30–40%', 'dokładnie 100%']),
  fuels.pick('Gdzie najczęściej występują złoża gazu ziemnego?', 'razem ze złożami ropy naftowej', ['w lodowcach', 'w górnych warstwach atmosfery', 'w wodzie morskiej']),
  fuels.pick('Od czego zależy barwa ropy naftowej?', 'od pochodzenia, głębokości i wieku złoża', ['od temperatury powietrza', 'od pory roku', 'od sposobu transportu']),
  fuels.pick('Skąd pochodzi większość energii elektrycznej?', 'ze spalania paliw kopalnych', ['z elektrowni wiatrowych', 'z baterii', 'z paneli słonecznych']),
  fuels.write('Mieszanina gazowych węglowodorów, często towarzysząca ropie, to gaz…', ['ziemny']),
  fuels.write('Ciekła mieszanina jednorodna węglowodorów wydobywana spod ziemi to ropa…', ['naftowa']),
  fuels.write('Węgiel kamienny to przykład węgla…', ['kopalnego', 'kopalny']),
  fuels.write('Węgle kopalne występują w … stanie skupienia', ['stałym', 'stały']),
  fuels.write('Gaz ziemny, ropa naftowa i węgle kopalne to paliwa…', ['kopalne']),
  fuels.write('Ropę naftową wydobywa się spod powierzchni lądu lub dna…', ['morskiego', 'morza']),
];

const DISTILL = [
  distill.pick('Do jakiej temperatury ogrzewa się ropę naftową przed destylacją?', 'ok. 400°C', ['ok. 100°C', 'ok. 40°C', 'ok. 1000°C']),
  distill.pick('Gdzie w kolumnie destylacyjnej skraplają się składniki o małych cząsteczkach?', 'w górnej części, gdzie jest najzimniej', ['w dolnej części, gdzie jest najcieplej', 'w piecu', 'nie skraplają się wcale']),
  distill.pick('Który produkt destylacji ma najmniej atomów węgla w cząsteczce (1–4)?', 'gaz rafineryjny', ['benzyna', 'olej napędowy', 'mazut']),
  distill.pick('Do czego używa się benzyny?', 'paliwo do silników z zapłonem iskrowym i rozpuszczalnik', ['paliwo do silników Diesla', 'pokrywanie dróg', 'produkcja świec']),
  distill.pick('Paliwem do silników Diesla (z zapłonem samoczynnym) jest…', 'olej napędowy', ['benzyna', 'gaz rafineryjny', 'parafina']),
  distill.pick('Paliwem do silników odrzutowych i turbośmigłowych są…', 'nafty', ['oleje napędowe', 'asfalty', 'gazy rafineryjne']),
  distill.pick('Gęsta, oleista pozostałość po destylacji ropy naftowej to…', 'mazut', ['benzyna', 'nafta', 'gaz rafineryjny']),
  distill.pick('Co otrzymuje się m.in. z mazutu?', 'oleje smarowe, wazelinę, parafinę i asfalty', ['benzynę i gaz rafineryjny', 'naftę lotniczą', 'gaz ziemny']),
  distill.pick('Do czego stosuje się asfalt?', 'do pokrywania nawierzchni dróg i wyrobu papy', ['jako kosmetyk', 'do produkcji świec', 'jako paliwo do zapalniczek']),
  distill.pick('Z czego produkuje się świece?', 'z parafiny', ['z asfaltu', 'z mazutu', 'z gazu rafineryjnego']),
  distill.pick('W procesie destylacji ropy naftowej uzyskuje się m.in.:', 'benzyny, nafty, oleje napędowe, asfalt', ['benzyny, oleje napędowe, gaz ziemny, nafty', 'benzyny, oleje napędowe, węgiel kamienny, oleje silnikowe', 'benzyny, nafty, oleje silnikowe, węgiel kamienny']),
  distill.pick('Gaz rafineryjny (głównie propan i butan) stosuje się jako…', 'paliwo w butlach turystycznych', ['paliwo do samolotów', 'smar do maszyn', 'materiał na drogi']),
  distill.write('Rozdzielanie ropy naftowej na składniki o różnych temperaturach wrzenia to…', ['destylacja', 'destylacja ropy naftowej']),
  distill.write('Pozostałość po destylacji ropy naftowej to…', ['mazut']),
  distill.write('Paliwo do silników samochodowych z zapłonem iskrowym to…', ['benzyna', 'benzyny']),
  distill.write('Paliwo do silników odrzutowych i turbośmigłowych to…', ['nafta', 'nafty']),
  distill.write('Mieszanina stałych alkanów, z której robi się świece, to…', ['parafina']),
  distill.write('Substancja do pokrywania dróg, otrzymywana z mazutu, to…', ['asfalt', 'asfalty']),
  distill.write('Ropę rozdziela się w kolumnie…', ['destylacyjnej', 'destylacyjna']),
];

const CYCLE = [
  cycle.pick('W jakim procesie rośliny pochłaniają tlenek węgla(IV)?', 'fotosynteza', ['oddychanie', 'spalanie', 'wietrzenie']),
  cycle.pick('Jak zwierzęta pobierają węgiel?', 'wraz z pożywieniem', ['z powietrza w fotosyntezie', 'ze skał', 'z wody morskiej']),
  cycle.pick('Które procesy oddają tlenek węgla(IV) do atmosfery?', 'oddychanie, spalanie paliw, wybuchy wulkanów', ['fotosynteza i pobieranie pokarmu', 'tylko rozkład szczątków', 'tylko wietrzenie skał']),
  cycle.pick('Obieg węgla to…', 'ciągły cykl przemian węgla i jego związków', ['jednorazowe spalenie węgla', 'wydobycie węgla z kopalni', 'przemiana węgla w diament']),
  cycle.pick('Czym są diament, grafit, grafen i fulereny?', 'odmianami węgla pierwiastkowego', ['związkami organicznymi', 'rodzajami ropy naftowej', 'solami węgla']),
  cycle.write('Rośliny pochłaniają tlenek węgla(IV) w procesie…', ['fotosyntezy', 'fotosynteza']),
  cycle.write('Węgiel trafia do gleby w wyniku … szczątków roślin i zwierząt', ['rozkładu', 'rozkład']),
  cycle.write('Spalanie, transport i przemysł oddają do atmosfery tlenek węgla(…)', ['IV', '4']),
  cycle.write('Oszlifowane diamenty to…', ['brylanty', 'brylant']),
];

const CHEM_QUESTIONS = [...ORGANIC, ...STRUCTURE, ...FUELS, ...DISTILL, ...CYCLE];

/** Chemia (klasa 8): naturalne źródła węglowodorów. */
export const CHEMISTRY_SUBJECT = {
  id: 'chem-hydrocarbons',
  label: 'Chemia – naturalne źródła węglowodorów',
  icon: '🛢️',
  description: 'Związki organiczne, paliwa kopalne, destylacja ropy naftowej i obieg węgla',
  topics: CHEM_TOPICS,
  questions: CHEM_QUESTIONS,
};
