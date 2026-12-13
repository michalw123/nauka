// Język polski – test z lektury „Opowieści z Narnii. Lew, czarownica i stara szafa” (14.12).
// Pytania z treści książki, bez materiałów od nauczyciela.
import { makeTopic } from '../builders/nature-builders.js';

// testCount: ile pytań z tematu trafia do testu (razem 20).
export const NARNIA_TOPICS = [
  { id: 'nr-people', label: 'Bohaterowie', icon: '🧒', testCount: 5 },
  { id: 'nr-start', label: 'Szafa i pierwsze wyprawy', icon: '🚪', testCount: 4 },
  { id: 'nr-world', label: 'Narnia i jej mieszkańcy', icon: '❄️', testCount: 4 },
  { id: 'nr-aslan', label: 'Aslan i zwycięstwo', icon: '🦁', testCount: 5 },
  { id: 'nr-book', label: 'Autor i książka', icon: '📚', testCount: 2 },
];

const people = makeTopic('nr-people', 'Rodzeństwo Pevensie od najstarszego: Piotr, Zuzanna, Edmund, Łucja. Mieszkają u Profesora, a domem zarządza pani Macready.');
const start = makeTopic('nr-start', 'Pierwsza do Narnii trafia Łucja i poznaje fauna Tumnusa. Potem Edmund spotyka Białą Czarownicę, która częstuje go ptasim mleczkiem.');
const world = makeTopic('nr-world', 'W Narnii przez czary Białej Czarownicy trwa zima bez Bożego Narodzenia. Dzieciom pomagają państwo Bobrowie. Zamek królów to Ker-Paravel.');
const aslan = makeTopic('nr-aslan', 'Aslan oddaje życie za Edmunda na Kamiennym Stole i o świcie wraca do życia. Ożywia posągi, pokonuje Czarownicę, a dzieci zostają królami.');
const book = makeTopic('nr-book', 'Autorem jest C.S. Lewis. To powieść fantastyczna (fantasy) z cyklu „Opowieści z Narnii”.');

const PEOPLE = [
  people.pick('Kto jest najmłodszy z rodzeństwa Pevensie?', 'Łucja', ['Edmund', 'Zuzanna', 'Piotr']),
  people.pick('Kto jest najstarszy z rodzeństwa?', 'Piotr', ['Edmund', 'Zuzanna', 'Łucja']),
  people.pick('Dlaczego dzieci wyjechały z Londynu?', 'Z powodu wojny i nalotów', ['Na wakacje nad morze', 'Bo zachorowała ich mama', 'Bo zmieniły szkołę']),
  people.pick('U kogo zamieszkały dzieci?', 'U starego Profesora', ['U babci', 'U wujka w Londynie', 'U pani Bobrowej']),
  people.pick('Kim jest pani Macready?', 'Gospodynią w domu Profesora', ['Nauczycielką dzieci', 'Ciotką rodzeństwa', 'Czarownicą']),
  people.pick('Kto zdradził rodzeństwo i poszedł do Białej Czarownicy?', 'Edmund', ['Piotr', 'Zuzanna', 'Łucja']),
  people.pick('Kim jest Tumnus?', 'Faunem', ['Bobrem', 'Karłem', 'Wilkiem']),
  people.pick('Kim jest Aslan?', 'Lwem, prawdziwym królem Narnii', ['Faunem, przyjacielem Łucji', 'Wilkiem, sługą Czarownicy', 'Starym Profesorem']),
  people.pick('Kim jest Maugrim?', 'Wilkiem, dowódcą tajnej policji Czarownicy', ['Karłem, woźnicą Czarownicy', 'Bobrem, przyjacielem dzieci', 'Olbrzymem z armii Aslana']),
  people.pick('Jak Biała Czarownica karała swoich wrogów?', 'Zamieniała ich w kamień', ['Zamykała ich w szafie', 'Zamieniała ich w lód', 'Wypędzała ich z Narnii']),
  people.pick('Kto z rodzeństwa na początku dokuczał Łucji i udawał, że Narnii nie ma?', 'Edmund', ['Piotr', 'Zuzanna', 'Nikt']),
  people.pick('Jaki przydomek otrzymał Edmund jako król?', 'Sprawiedliwy', ['Mężny', 'Łagodny', 'Zdrajca']),
  people.pick('Jaki przydomek otrzymała Łucja jako królowa?', 'Mężna', ['Łagodna', 'Sprawiedliwa', 'Mała']),
  people.pick('Jaki przydomek otrzymała Zuzanna jako królowa?', 'Łagodna', ['Mężna', 'Sprawiedliwa', 'Wielka']),
  people.write('Najmłodsza z rodzeństwa ma na imię…', ['Łucja']),
  people.write('Najstarszy z rodzeństwa ma na imię…', ['Piotr']),
  people.write('Rodzeństwo zdradził…', ['Edmund']),
  people.write('Starsza siostra Łucji ma na imię…', ['Zuzanna']),
  people.write('Faun, którego spotkała Łucja, nazywa się…', ['Tumnus', 'pan Tumnus']),
  people.write('Lew, prawdziwy król Narnii, ma na imię…', ['Aslan']),
  people.write('Dzieci mieszkały w domu starego…', ['Profesora', 'Profesor']),
];

const START = [
  start.pick('Kto pierwszy trafił do Narnii?', 'Łucja', ['Edmund', 'Piotr', 'Zuzanna']),
  start.pick('Którędy dzieci weszły do Narnii?', 'Przez starą szafę', ['Przez lustro', 'Przez piwnicę', 'Przez okno na strychu']),
  start.pick('Co wisiało w szafie?', 'Futra', ['Suknie balowe', 'Zbroje', 'Nic, była pusta']),
  start.pick('Co Łucja zobaczyła w lesie zaraz po wyjściu z szafy?', 'Latarnię', ['Zamek', 'Sanie', 'Kamienny Stół']),
  start.pick('Co niósł Tumnus, gdy spotkał Łucję?', 'Parasol i paczki', ['Miecz i tarczę', 'Latarnię', 'Kosz z rybami']),
  start.pick('Dokąd Tumnus zaprosił Łucję?', 'Do swojej groty na podwieczorek', ['Do zamku Czarownicy', 'Do domu Bobrów', 'Do Ker-Paravelu']),
  start.pick('Co Tumnus wyznał Łucji z płaczem?', 'Że miał ją wydać Białej Czarownicy', ['Że zgubił drogę do domu', 'Że jest zaczarowanym chłopcem', 'Że boi się ludzi']),
  start.pick('Ile czasu minęło w naszym świecie, gdy Łucja wróciła z pierwszej wyprawy?', 'Prawie nic, tylko chwila', ['Cały dzień', 'Tydzień', 'Rok']),
  start.pick('Kogo spotkał Edmund, gdy pierwszy raz trafił do Narnii?', 'Białą Czarownicę', ['Tumnusa', 'Aslana', 'pana Bobra']),
  start.pick('Czym Czarownica poczęstowała Edmunda?', 'Ptasim mleczkiem i gorącym napojem', ['Chlebem i rybą', 'Jabłkami i miodem', 'Herbatą i sardynkami']),
  start.pick('Co Czarownica obiecała Edmundowi?', 'Że zostanie księciem, a potem królem', ['Że odeśle go do domu', 'Że da mu miecz', 'Że uwolni Tumnusa']),
  start.pick('Czego Czarownica zażądała od Edmunda?', 'Żeby przyprowadził do niej rodzeństwo', ['Żeby oddał jej futro', 'Żeby zabił Aslana', 'Żeby został w jej zamku']),
  start.pick('Dlaczego cała czwórka schowała się w szafie?', 'Uciekali przed panią Macready i zwiedzającymi', ['Bawili się w chowanego', 'Szukali kota', 'Chcieli sprawdzić, czy Łucja kłamie']),
  start.pick('Co dzieci znalazły w grocie Tumnusa, gdy przyszły tam razem?', 'Zniszczone mieszkanie i list o aresztowaniu', ['Tumnusa przy herbacie', 'Białą Czarownicę', 'Skarb królów Narnii']),
  start.write('Dzieci weszły do Narnii przez starą…', ['szafę', 'szafa']),
  start.write('Pierwsza do Narnii trafiła…', ['Łucja']),
  start.write('W lesie, zaraz za szafą, stała…', ['latarnia', 'latarnię']),
  start.write('Edmund dostał od Czarownicy ptasie…', ['mleczko']),
  start.write('W szafie wisiały ciepłe…', ['futra', 'futro']),
  start.write('Tumnus grał Łucji na…', ['flecie', 'flet', 'fujarce']),
];

const WORLD = [
  world.pick('Jaka pora roku trwała w Narnii przez czary Czarownicy?', 'Zima', ['Jesień', 'Lato', 'Wiosna']),
  world.pick('Czego brakowało w Narnii, choć ciągle była zima?', 'Bożego Narodzenia', ['Śniegu', 'Lodu', 'Nocy']),
  world.pick('Kto zaprowadził dzieci do pana Bobra?', 'Mały ptak (rudzik)', ['Tumnus', 'Karzeł', 'Wilk']),
  world.pick('Kto ugościł dzieci obiadem i opowiedział im o Aslanie?', 'Państwo Bobrowie', ['Faun Tumnus', 'Profesor', 'Święty Mikołaj']),
  world.pick('Ile tronów czeka w Ker-Paravelu według przepowiedni?', 'Cztery', ['Dwa', 'Trzy', 'Jeden']),
  world.pick('Jak mieszkańcy Narnii nazywają ludzi?', 'Synami Adama i Córkami Ewy', ['Dziećmi Zimy', 'Olbrzymami', 'Królami Lasu']),
  world.pick('Co oznaczało pojawienie się Świętego Mikołaja?', 'Że czary Czarownicy słabną', ['Że nadchodzi wojna', 'Że dzieci muszą wracać', 'Że Aslan odszedł']),
  world.pick('Co Piotr dostał od Świętego Mikołaja?', 'Miecz i tarczę', ['Łuk i róg', 'Flakonik i sztylet', 'Maszynę do szycia']),
  world.pick('Co Zuzanna dostała od Świętego Mikołaja?', 'Łuk ze strzałami i róg', ['Miecz i tarczę', 'Flakonik i sztylet', 'Koronę']),
  world.pick('Co Łucja dostała od Świętego Mikołaja?', 'Flakonik z leczniczym płynem i sztylet', ['Miecz i tarczę', 'Łuk i róg', 'Ptasie mleczko']),
  world.pick('Czym podróżowała Biała Czarownica?', 'Saniami zaprzężonymi w renifery', ['Na białym koniu', 'Karetą', 'Na miotle']),
  world.pick('Co stało na dziedzińcu zamku Czarownicy?', 'Posągi zamienionych w kamień', ['Cztery trony', 'Kamienny Stół', 'Latarnia']),
  world.pick('Dlaczego sanie Czarownicy w końcu utknęły?', 'Bo śnieg stopniał i przyszła wiosna', ['Bo uciekły renifery', 'Bo złamała się płoza', 'Bo zatrzymał je Piotr']),
  world.write('W Narnii przez sto lat trwała…', ['zima']),
  world.write('Zamek, w którym stoją cztery trony, to Ker-…', ['Paravel', 'Ker-Paravel', 'Ker Paravel']),
  world.write('Prezenty przyniósł dzieciom Święty…', ['Mikołaj']),
  world.write('Piotr dostał w prezencie tarczę i…', ['miecz']),
  world.write('Sanie Czarownicy ciągnęły…', ['renifery', 'renifer']),
  world.write('Dzieci ugościli pan Bóbr i pani…', ['Bobrowa']),
];

const ASLAN = [
  aslan.pick('Gdzie Aslan czekał na dzieci?', 'Przy Kamiennym Stole', ['W zamku Czarownicy', 'W grocie Tumnusa', 'Przy latarni']),
  aslan.pick('Kogo zabił Piotr w swojej pierwszej walce?', 'Wilka Maugrima', ['Białą Czarownicę', 'Karła', 'Olbrzyma']),
  aslan.pick('Dlaczego Czarownica twierdziła, że Edmund należy do niej?', 'Bo każdy zdrajca należy do niej według dawnego prawa', ['Bo zjadł jej jedzenie', 'Bo sam ją o to poprosił', 'Bo wszedł do jej zamku']),
  aslan.pick('Co zrobił Aslan, żeby uratować Edmunda?', 'Oddał za niego własne życie', ['Zapłacił Czarownicy złotem', 'Oddał jej tron Narnii', 'Uwięził Czarownicę']),
  aslan.pick('Gdzie Czarownica zabiła Aslana?', 'Na Kamiennym Stole', ['W swoim zamku', 'W Ker-Paravelu', 'Na polu bitwy']),
  aslan.pick('Kto widział śmierć Aslana z ukrycia?', 'Zuzanna i Łucja', ['Piotr i Edmund', 'Państwo Bobrowie', 'Tumnus']),
  aslan.pick('Co zrobiono Aslanowi przed śmiercią, żeby go upokorzyć?', 'Związano go i ostrzyżono mu grzywę', ['Zamieniono go w kamień', 'Zamknięto go w klatce', 'Odebrano mu koronę']),
  aslan.pick('Kto przegryzł sznury, którymi związano Aslana?', 'Myszy', ['Bobry', 'Wilki', 'Ptaki']),
  aslan.pick('Co się stało z Kamiennym Stołem o świcie?', 'Pękł na pół', ['Zniknął', 'Pokrył się lodem', 'Zamienił się w złoto']),
  aslan.pick('Dlaczego Aslan wrócił do życia?', 'Bo niewinny dobrowolnie oddał życie za zdrajcę', ['Bo Łucja podała mu lekarstwo', 'Bo Czarownica się pomyliła', 'Bo nadeszła wiosna']),
  aslan.pick('Jak Aslan ożywił posągi w zamku Czarownicy?', 'Swoim oddechem', ['Dotknięciem łapy', 'Rykiem', 'Wodą ze źródła']),
  aslan.pick('Co zrobił Edmund w czasie bitwy?', 'Rozbił różdżkę Czarownicy', ['Zabił Czarownicę', 'Uciekł z pola walki', 'Uwolnił Tumnusa']),
  aslan.pick('Kto pokonał Białą Czarownicę?', 'Aslan', ['Piotr', 'Edmund', 'Pan Bóbr']),
  aslan.pick('Jak Łucja uratowała rannego Edmunda?', 'Podała mu krople ze swojego flakonika', ['Opatrzyła go bandażem', 'Zaniosła go do Aslana', 'Zawołała Tumnusa']),
  aslan.pick('Gdzie koronowano rodzeństwo?', 'W zamku Ker-Paravel', ['Przy Kamiennym Stole', 'W zamku Czarownicy', 'W domu Profesora']),
  aslan.pick('Na jakie zwierzę polowali dorośli królowie, gdy znów trafili do latarni?', 'Na Białego Jelenia', ['Na wilka', 'Na dzika', 'Na renifera']),
  aslan.pick('Co okazało się po powrocie przez szafę?', 'Że znów są dziećmi i nie minął żaden czas', ['Że minęło wiele lat', 'Że Profesor zniknął', 'Że szafa spłonęła']),
  aslan.pick('Jak Profesor przyjął opowieść dzieci?', 'Uwierzył im', ['Wyśmiał je', 'Ukarał je', 'Wezwał lekarza']),
  aslan.write('Aslan zginął na Kamiennym…', ['Stole', 'Stół']),
  aslan.write('Sznury Aslana przegryzły…', ['myszy', 'mysz', 'myszki']),
  aslan.write('Posągi ożywił swoim oddechem…', ['Aslan']),
  aslan.write('Różdżkę Czarownicy rozbił…', ['Edmund']),
  aslan.write('Rannego Edmunda uleczyła…', ['Łucja']),
  aslan.write('Wilka Maugrima zabił…', ['Piotr']),
  aslan.write('Dorośli królowie polowali na Białego…', ['Jelenia', 'Jeleń']),
];

const BOOK = [
  book.pick('Kto napisał „Opowieści z Narnii”?', 'C.S. Lewis', ['J.R.R. Tolkien', 'J.K. Rowling', 'Astrid Lindgren']),
  book.pick('Jaki to rodzaj książki?', 'Powieść fantastyczna (fantasy)', ['Powieść historyczna', 'Baśń ludowa', 'Reportaż']),
  book.pick('Które miejsce akcji należy do świata rzeczywistego?', 'Dom Profesora w Anglii', ['Ker-Paravel', 'Kamienny Stół', 'Zamek Czarownicy']),
  book.pick('W jakim czasie zaczyna się akcja książki?', 'Podczas II wojny światowej', ['W średniowieczu', 'W czasach współczesnych', 'W starożytności']),
  book.pick('Kto jest głównym bohaterem zbiorowym książki?', 'Rodzeństwo Pevensie', ['Państwo Bobrowie', 'Karły Czarownicy', 'Uczniowie Profesora']),
  book.pick('Co w książce zwycięża?', 'Dobro, odwaga i poświęcenie', ['Spryt i bogactwo', 'Zima i czary', 'Siła Czarownicy']),
  book.pick('Jak czas w Narnii ma się do czasu w naszym świecie?', 'W Narnii mijają lata, u nas tylko chwila', ['Płynie tak samo', 'W Narnii czas stoi w miejscu', 'U nas mija szybciej']),
  book.write('Nazwisko autora „Opowieści z Narnii” to…', ['Lewis', 'C.S. Lewis', 'CS Lewis', 'Clive Staples Lewis']),
  book.write('Kraina, do której trafiają dzieci, nazywa się…', ['Narnia']),
  book.write('Pełny tytuł: „Lew, czarownica i stara…”', ['szafa']),
];

export const NARNIA_QUESTIONS = [...PEOPLE, ...START, ...WORLD, ...ASLAN, ...BOOK];
