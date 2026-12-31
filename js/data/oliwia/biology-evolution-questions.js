// Biologia kl. 8 – kartkówka 12.01.2027: źródła wiedzy o ewolucji i mechanizmy ewolucji.
// Pytania z podręcznika „Puls życia 8” (Nowa Era), dział II: lekcja 1 „Źródła wiedzy o ewolucji” (s. 55–61)
// i lekcja 2 „Mechanizmy ewolucji” (s. 62–65). Bez ramek „Dowiedz się więcej”.
import { makeTopic } from '../builders/nature-builders.js';

// testCount: ile pytań z tematu trafia do testu (razem 20).
const EVO_TOPICS = [
  { id: 'ev-evidence', label: 'Ewolucja i jej dowody', icon: '🔍', testCount: 4 },
  { id: 'ev-fossils', label: 'Skamieniałości', icon: '🦴', testCount: 3 },
  { id: 'ev-transitional', label: 'Formy pośrednie', icon: '🪶', testCount: 3 },
  { id: 'ev-homology', label: 'Struktury homologiczne i analogiczne', icon: '🦇', testCount: 4 },
  { id: 'ev-darwin', label: 'Darwin, Galapagos i nowe gatunki', icon: '🐢', testCount: 3 },
  { id: 'ev-selection', label: 'Dobór naturalny i sztuczny', icon: '🐕', testCount: 3 },
];

const evidence = makeTopic('ev-evidence', 'Ewolucja to stopniowe zmiany organizmów prowadzące do powstania nowych gatunków. Dowody bezpośrednie (skamieniałości, formy pośrednie, żywe skamieniałości) pokazują kolejność pojawiania się organizmów. Dowody pośrednie (jedność budowy, narządy szczątkowe, rozmieszczenie organizmów, struktury homologiczne i analogiczne) opierają się na podobieństwach i różnicach w budowie.');
const fossils = makeTopic('ev-fossils', 'Skamieniałości to szczątki i ślady działalności organizmów zachowane w osadach skorupy ziemskiej (kości, muszle amonitów, mamut w zmarzlinie, owady w bursztynie, gniazda, tropy). Żywe skamieniałości to gatunki, które przetrwały, choć ich bliscy krewni wymarli: kolczatka i dziobak (stekowce), latimeria, łodzik.');
const transitional = makeTopic('ev-transitional', 'Forma pośrednia łączy cechy dwóch różnych grup organizmów. Archeopteryks: cechy ptaków – skrzydła i pióra; cechy gadów – szczęki z zębami, długi ogon i pazury na przednich kończynach.');
const homology = makeTopic('ev-homology', 'Homologiczne: wspólne pochodzenie i podobna budowa wewnętrzna, choć inny wygląd (kończyna konia i skrzydło nietoperza – te same kości). Analogiczne: podobny wygląd i funkcja, ale inna budowa i pochodzenie (skrzydło owada i ptaka). Upodabnianie się niespokrewnionych organizmów pod wpływem środowiska to konwergencja (rekin i delfin).');
const darwin = makeTopic('ev-darwin', 'Karol Darwin – twórca teorii ewolucji; w 1831 r. popłynął statkiem Beagle dookoła świata, m.in. na wyspy Galapagos. Izolacja geograficzna oddziela grupę osobników i z czasem powstaje nowy gatunek (darwinki). Endemity żyją tylko na ograniczonym obszarze (żółw słoniowy, legwan morski, pingwin równikowy).');
const selection = makeTopic('ev-selection', 'Dobór naturalny: o przeżyciu decydują warunki środowiska, to proces przypadkowy i prowadzi do nowych gatunków; konkurencja o zasoby to walka o byt. Dobór sztuczny: wybiera człowiek, to proces celowy i prowadzi do ras i odmian (psy pochodzą od wilka).');

const EVIDENCE = [
  evidence.pick('Ewolucja to…', 'proces stopniowych zmian organizmów prowadzący do powstania nowych gatunków', ['nagłe wymarcie wielu gatunków naraz', 'rozwój jednego osobnika od zarodka do dorosłości', 'przenoszenie się zwierząt na nowe tereny']),
  evidence.pick('Gatunek wyjściowy, z którego z czasem powstaje kilka gatunków potomnych, nazywamy…', 'przodkiem', ['endemitem', 'formą pośrednią', 'żywą skamieniałością']),
  evidence.pick('Które dowody ewolucji pozwalają śledzić kolejność pojawiania się form organizmów?', 'bezpośrednie', ['pośrednie', 'analogiczne', 'szczątkowe']),
  evidence.pick('Który zestaw to wyłącznie dowody BEZPOŚREDNIE ewolucji?', 'skamieniałości, formy pośrednie, żywe skamieniałości', ['narządy szczątkowe, struktury homologiczne, rozmieszczenie organizmów', 'skamieniałości, narządy szczątkowe, jedność budowy', 'struktury analogiczne, formy pośrednie, rozmieszczenie organizmów']),
  evidence.pick('Który zestaw to wyłącznie dowody POŚREDNIE ewolucji?', 'jedność budowy, narządy szczątkowe, struktury homologiczne', ['skamieniałości, formy pośrednie, żywe skamieniałości', 'żywe skamieniałości, narządy szczątkowe, skamieniałości', 'formy pośrednie, struktury analogiczne, skamieniałości']),
  evidence.pick('Co oznacza „jedność planu budowy” organizmów?', 'wszystkie są zbudowane z komórek o takich samych związkach chemicznych', ['wszystkie organizmy wyglądają tak samo', 'wszystkie żyją w tym samym środowisku', 'wszystkie mają szkielet z kości']),
  evidence.pick('Przykładem narządu szczątkowego u człowieka jest…', 'kość ogonowa', ['kość ramienna', 'serce', 'płuco']),
  evidence.pick('Liczne gatunki torbaczy żyją tylko w Australii. To dowód ewolucji związany z…', 'rozmieszczeniem organizmów na kuli ziemskiej', ['narządami szczątkowymi', 'strukturami analogicznymi', 'formami pośrednimi']),
  evidence.write('Proces stopniowych zmian organizmów prowadzący do powstania nowych gatunków to…', ['ewolucja']),
  evidence.write('Skamieniałości, formy pośrednie i żywe skamieniałości to … dowody ewolucji', ['bezpośrednie']),
  evidence.write('Narządy szczątkowe i struktury homologiczne to … dowody ewolucji', ['pośrednie']),
  evidence.write('Zęby mądrości i kość ogonowa to u człowieka narządy…', ['szczątkowe']),
  evidence.write('Gatunek wyjściowy, z którego powstają gatunki potomne, to…', ['przodek']),
  evidence.write('Wszystkie organizmy wywodzą się od jednego wspólnego…', ['praprzodka', 'praprzodek']),
  evidence.write('Liczne gatunki torbaczy żyją tylko w…', ['Australii', 'Australia']),
];

const FOSSILS = [
  fossils.pick('Skamieniałości to…', 'szczątki i ślady działalności organizmów zachowane w osadach skorupy ziemskiej', ['gatunki, które przetrwały do dziś bez zmian', 'minerały powstałe bez udziału organizmów', 'narządy, które przestały pełnić swoją funkcję']),
  fossils.pick('Gdzie odkryto zachowane w całości mamucie niemowlę?', 'w wiecznej zmarzlinie na Syberii', ['w bursztynie nad Bałtykiem', 'w skałach Gór Świętokrzyskich', 'na wyspach Galapagos']),
  fossils.pick('Dzięki czemu owady sprzed milionów lat przetrwały do dziś?', 'dzięki konserwującym właściwościom bursztynu', ['dzięki wiecznej zmarzlinie', 'dzięki zamianie w węgiel kamienny', 'dzięki życiu w głębokim morzu']),
  fossils.pick('Który przykład to ślad działalności organizmu, a nie jego szczątek?', 'tropy (odciski stóp)', ['muszla amonita', 'kość dinozaura', 'skamieniały liść paproci']),
  fossils.pick('W rejonie Gór Świętokrzyskich zachowały się tropy…', 'najstarszego znanego czworonoga', ['mamuta', 'archeopteryksa', 'żółwia słoniowego']),
  fossils.pick('Żywe skamieniałości to…', 'gatunki, które przetrwały do dziś, choć ich bliscy krewni dawno wymarli', ['skamieniałe szczątki wymarłych zwierząt', 'zwierzęta zamknięte w bursztynie', 'gatunki żyjące tylko na jednej wyspie']),
  fossils.pick('Która grupa to same żywe skamieniałości?', 'kolczatka, dziobak, latimeria, łodzik', ['archeopteryks, mamut, amonit, dinozaur', 'żółw słoniowy, legwan morski, pingwin równikowy, darwinka', 'koń, nietoperz, rekin, delfin']),
  fossils.pick('Łodzik jest wyjątkowy, ponieważ…', 'jest jedynym żyjącym dziś głowonogiem z muszlą zewnętrzną', ['jest ssakiem, którego młode wykluwają się z jaj', 'ma płetwy osadzone na umięśnionych trzonach', 'łączy cechy gadów i ptaków']),
  fossils.pick('Jaką gadzią cechę mają kolczatka i dziobak?', 'ich młode wykluwają się z jaj', ['mają płetwy na umięśnionych trzonach', 'mają muszlę zewnętrzną', 'mają ciało pokryte łuską i skrzela']),
  fossils.write('Szczątki i ślady działalności organizmów zachowane w osadach skorupy ziemskiej to…', ['skamieniałości', 'skamieniałość']),
  fossils.write('Owady sprzed milionów lat zachowały się uwięzione w…', ['bursztynie', 'bursztyn', 'żywicy']),
  fossils.write('Mamucie niemowlę zachowało się w wiecznej…', ['zmarzlinie', 'zmarzlina']),
  fossils.write('Gatunki, które przetrwały do dziś, choć ich bliscy krewni wymarli, to żywe…', ['skamieniałości', 'skamieniałość']),
  fossils.write('Ryba trzonopłetwa, którą nazywamy żywą skamieniałością, to…', ['latimeria']),
  fossils.write('Jedyny żyjący dziś głowonóg z muszlą zewnętrzną to…', ['łodzik']),
  fossils.write('Kolczatka i dziobak należą do ssaków zwanych…', ['stekowcami', 'stekowce']),
];

const TRANSITIONAL = [
  transitional.pick('Forma pośrednia to organizm, który…', 'łączy w sobie cechy dwóch różnych grup systematycznych', ['przetrwał do dziś bez zmian', 'żyje tylko na jednej wyspie', 'ma narządy bez żadnej funkcji']),
  transitional.pick('Przykładem formy pośredniej (przejściowej) jest…', 'archeopteryks', ['łodzik', 'latimeria', 'dziobak']),
  transitional.pick('Cechy których dwóch gromad kręgowców łączył archeopteryks?', 'gadów i ptaków', ['ryb i płazów', 'ssaków i ptaków', 'płazów i gadów']),
  transitional.pick('Która cecha archeopteryksa była typowo PTASIA?', 'ciało pokryte piórami', ['szczęki z zębami', 'długi ogon', 'pazury na przednich kończynach']),
  transitional.pick('Która cecha archeopteryksa była typowo GADZIA?', 'szczęki uzbrojone w zęby', ['skrzydła', 'ciało pokryte piórami', 'kończyny przednie przekształcone w skrzydła']),
  transitional.pick('Przednie kończyny archeopteryksa były przekształcone w…', 'skrzydła', ['płetwy', 'kopyta', 'czułki']),
  transitional.pick('Co potwierdzają szczątki form pośrednich?', 'że duże grupy organizmów, np. ryby, płazy, gady, ptaki i ssaki, są spokrewnione', ['że każda grupa powstała osobno', 'że gatunki nigdy się nie zmieniają', 'że ptaki są starsze od gadów']),
  transitional.write('Organizm łączący cechy dwóch różnych grup systematycznych to forma…', ['pośrednia', 'przejściowa']),
  transitional.write('Forma pośrednia między gadami a ptakami to…', ['archeopteryks']),
  transitional.write('Ciało archeopteryksa było pokryte…', ['piórami', 'pióra']),
  transitional.write('Archeopteryks miał gadzie szczęki uzbrojone w…', ['zęby']),
  transitional.write('Archeopteryks miał długi, gadzi…', ['ogon']),
  transitional.write('Na przednich kończynach archeopteryks miał gadzie…', ['pazury']),
];

const HOMOLOGY = [
  homology.pick('Struktury homologiczne mają…', 'wspólne pochodzenie i podobną budowę wewnętrzną', ['różne pochodzenie, ale podobny wygląd', 'różną budowę i różne pochodzenie', 'tylko tę samą funkcję, bez wspólnego pochodzenia']),
  homology.pick('Struktury analogiczne mają…', 'podobny wygląd, ale różną budowę wewnętrzną i pochodzenie', ['wspólne pochodzenie i podobną budowę wewnętrzną', 'zawsze inną funkcję i wspólnego przodka', 'zbudowane są z tych samych kości']),
  homology.pick('Kończyna konia i skrzydło nietoperza to struktury…', 'homologiczne', ['analogiczne', 'szczątkowe', 'pośrednie']),
  homology.pick('Skrzydło owada i skrzydło ptaka to struktury…', 'analogiczne', ['homologiczne', 'szczątkowe', 'pośrednie']),
  homology.pick('Skąd wiadomo, że kończyna konia i skrzydło nietoperza mają wspólne pochodzenie?', 'składają się z tych samych kości', ['obie służą do lotu', 'wyglądają identycznie', 'oba zwierzęta żyją w wodzie']),
  homology.pick('Drobne żyłki w skrzydle owada to głównie…', 'tchawki, czyli rurki układu oddechowego', ['kości', 'pióra', 'kości przedramienia']),
  homology.pick('Konwergencja to…', 'upodabnianie się niespokrewnionych organizmów pod wpływem podobnych warunków środowiska', ['powstawanie nowego gatunku na wyspie', 'zanikanie nieużywanych narządów', 'krzyżowanie ras przez hodowców']),
  homology.pick('Przykładem konwergencji jest opływowy kształt ciała…', 'rekina i delfina', ['konia i nietoperza', 'psa i wilka', 'kolczatki i dziobaka']),
  homology.write('Narządy o wspólnym pochodzeniu i podobnej budowie wewnętrznej to struktury…', ['homologiczne']),
  homology.write('Narządy o podobnym wyglądzie, ale innym pochodzeniu to struktury…', ['analogiczne']),
  homology.write('Upodabnianie się niespokrewnionych organizmów pod wpływem podobnego środowiska to…', ['konwergencja']),
  homology.write('Rusztowanie ptasiego skrzydła stanowią…', ['kości']),
  homology.write('Kończyna konia i skrzydło nietoperza: homologiczne czy analogiczne?', ['homologiczne']),
  homology.write('Skrzydło owada i skrzydło ptaka: homologiczne czy analogiczne?', ['analogiczne']),
  homology.write('Opływowy kształt ciała rekina i delfina to przykład…', ['konwergencji', 'konwergencja']),
];

const DARWIN = [
  darwin.pick('Kto jest twórcą teorii ewolucji?', 'Karol Darwin', ['Gregor Mendel', 'Francis Crick', 'James Watson']),
  darwin.pick('Na jakim statku Darwin wyruszył w podróż dookoła świata?', 'Beagle', ['Titanic', 'Santa Maria', 'Victoria']),
  darwin.pick('W którym roku Darwin wyruszył w podróż dookoła świata?', '1831', ['1931', '1731', '1866']),
  darwin.pick('Gdzie Darwin przeprowadził najważniejsze ze swoich obserwacji?', 'na wyspach Galapagos', ['na Wyspach Kanaryjskich', 'na Wyspach Brytyjskich', 'na Syberii']),
  darwin.pick('Endemity to gatunki, które…', 'żyją tylko na ograniczonym obszarze', ['żyją na wszystkich kontynentach', 'dawno wymarły', 'powstały w wyniku doboru sztucznego']),
  darwin.pick('Który z tych gatunków jest endemitem wysp Galapagos?', 'legwan morski', ['kolczatka', 'latimeria', 'łodzik']),
  darwin.pick('Co się stanie, gdy część osobników gatunku przeniesie się na wyspę i straci kontakt z resztą?', 'powstanie izolacja geograficzna i z czasem może powstać nowy gatunek', ['osobniki od razu wymrą', 'staną się żywymi skamieniałościami', 'będą się częściej krzyżować z resztą gatunku']),
  darwin.pick('Dlaczego darwinki z różnych wysp mają różne dzioby?', 'przystosowały się do innego pokarmu na różnych wyspach', ['hodowcy wybierali ptaki o ładnych dziobach', 'dziób rośnie z wiekiem ptaka', 'wszystkie jedzą to samo, a dzioby różnią się przypadkiem']),
  darwin.pick('Darwinka wielkodzioba ma masywny dziób, bo żywi się…', 'nasionami o bardzo twardych łupinach', ['kwiatami i miąższem kaktusów', 'rybami', 'liśćmi palm']),
  darwin.pick('Pingwin równikowy jest wyjątkowy, bo…', 'jako jedyny pingwin żyje na półkuli północnej', ['jest największym pingwinem na Ziemi', 'zdobywa pokarm tylko na lądzie', 'jest jedyną jaszczurką żerującą w wodzie']),
  darwin.write('Twórca teorii ewolucji to Karol…', ['Darwin']),
  darwin.write('Darwin podróżował dookoła świata na statku…', ['Beagle']),
  darwin.write('Najważniejsze obserwacje Darwin prowadził na wyspach…', ['Galapagos']),
  darwin.write('Gatunki żyjące tylko na ograniczonym obszarze to…', ['endemity', 'endemit']),
  darwin.write('Oddzielenie grupy osobników od reszty gatunku, np. przez ocean, to izolacja…', ['geograficzna']),
  darwin.write('Ptaki z Galapagos o różnych dziobach, pochodzące od wspólnego przodka, to…', ['darwinki', 'darwinka']),
  darwin.write('Największy żółw występujący na Ziemi to żółw…', ['słoniowy']),
];

const SELECTION = [
  selection.pick('Konkurencję organizmów o pokarm, wodę, miejsce do życia i partnera Darwin nazwał…', 'walką o byt', ['doborem sztucznym', 'izolacją geograficzną', 'konwergencją']),
  selection.pick('Kto wygrywa walkę o byt?', 'osobniki najlepiej przystosowane do warunków środowiska', ['zawsze osobniki najstarsze', 'osobniki wybrane przez człowieka', 'osobniki o najładniejszym ubarwieniu']),
  selection.pick('W doborze NATURALNYM o selekcji osobników decydują…', 'warunki środowiska', ['ludzie', 'hodowcy', 'rolnicy']),
  selection.pick('W doborze SZTUCZNYM o selekcji osobników decyduje…', 'człowiek', ['warunki środowiska', 'drapieżnik', 'klimat']),
  selection.pick('Który opis pasuje do doboru sztucznego?', 'proces celowy, prowadzi do powstania ras i odmian', ['proces przypadkowy, prowadzi do nowych gatunków', 'działa tylko na wyspach', 'zachodzi zawsze bez udziału człowieka']),
  selection.pick('Który opis pasuje do doboru naturalnego?', 'proces przypadkowy, prowadzi do powstania nowych gatunków', ['proces celowy, prowadzi do ras hodowlanych', 'o wyborze osobników decyduje człowiek', 'do rozrodu trafiają zwierzęta o cechach wybranych przez hodowcę']),
  selection.pick('Od jakiego zwierzęcia pochodzą wszystkie psy?', 'od wilka', ['od lisa', 'od kota', 'od szakala']),
  selection.pick('Który przykład z podręcznika pokazuje działanie doboru NATURALNEGO?', 'szybki i silny rybołów ma największą szansę zdobyć pokarm', ['hodowla krów dających więcej mleka', 'powstanie różnych ras psów', 'odmiany roślin odpornych na choroby']),
  selection.pick('Dzięki doborowi sztucznemu hodowcy uzyskali m.in.…', 'rasy krów dających więcej mleka', ['nowe gatunki darwinek', 'tropy czworonogów', 'żywe skamieniałości']),
  selection.write('Mechanizm, dzięki któremu przeżywają osobniki najlepiej przystosowane do środowiska, to dobór…', ['naturalny']),
  selection.write('Wybieranie przez człowieka do rozrodu osobników o pożądanych cechach to dobór…', ['sztuczny']),
  selection.write('Konkurencja organizmów o ograniczone zasoby środowiska to walka o…', ['byt']),
  selection.write('Wszystkie psy pochodzą od…', ['wilka', 'wilk']),
  selection.write('Dobór sztuczny prowadzi do powstania nowych ras zwierząt i nowych … roślin', ['odmian', 'odmiany']),
  selection.write('W doborze sztucznym o tym, które osobniki się rozmnażają, decyduje…', ['człowiek', 'hodowca', 'hodowcy']),
];

const EVO_QUESTIONS = [...EVIDENCE, ...FOSSILS, ...TRANSITIONAL, ...HOMOLOGY, ...DARWIN, ...SELECTION];

/** Biologia (klasa 8): źródła wiedzy o ewolucji i mechanizmy ewolucji. */
export const BIOLOGY_EVOLUTION_SUBJECT = {
  id: 'bio-evolution',
  label: 'Biologia – ewolucja',
  icon: '🦕',
  description: 'Dowody ewolucji, skamieniałości, formy pośrednie, struktury homologiczne, Darwin i dobór naturalny',
  topics: EVO_TOPICS,
  questions: EVO_QUESTIONS,
};
