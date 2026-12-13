// Angielski – Unit 3 „Our things”. Zakres sprawdzianu: podręcznik str. 44–45 (My words, My grammar).
import { makeTopic } from '../builders/nature-builders.js';
import { buildGapPair, buildWordQuestions } from '../builders/question-builders.js';

// testCount: ile pytań z tematu trafia do testu (razem 20).
export const UNIT3_TOPICS = [
  { id: 'u3-things', label: 'Moje rzeczy (Possessions 1 i 2)', icon: '🎸', testCount: 4 },
  { id: 'u3-home', label: 'Meble i przedmioty w domu', icon: '🛋️', testCount: 3 },
  { id: 'u3-place', label: 'Przyimki miejsca', icon: '📦', testCount: 3 },
  { id: 'u3-phrases', label: 'Real English i ceny', icon: '💷', testCount: 3 },
  { id: 'u3-my', label: 'my, your, his, her, its, our, their', icon: '🙋', testCount: 3 },
  { id: 'u3-whose', label: "Whose…? i 's", icon: '🔑', testCount: 2 },
  { id: 'u3-this', label: 'this, that, these, those', icon: '👉', testCount: 2 },
];

// ---------- Słownictwo (str. 44) ----------
const POSSESSIONS = [
  ['board game', 'gra planszowa'],
  ['electric toothbrush', 'elektryczna szczoteczka do zębów'],
  ['games console', 'konsola do gier'],
  ['guitar', 'gitara'],
  ['laptop', 'laptop'],
  ['skateboard', 'deskorolka'],
  ['charger', 'ładowarka'],
  ['hairbrush', 'szczotka do włosów'],
  ['helmet', 'kask'],
  ['sketchbook', 'szkicownik'],
  ['smartwatch', 'smartwatch'],
  ['sunglasses', 'okulary przeciwsłoneczne'],
  ['tablet', 'tablet'],
  ['water bottle', 'butelka na wodę'],
];

const HOUSEHOLD = [
  ['armchair', 'fotel'],
  ['bed', 'łóżko'],
  ['bookcase', 'regał na książki'],
  ['box', 'pudełko'],
  ['cupboard', 'szafka'],
  ['lamp', 'lampa'],
  ['mirror', 'lustro'],
  ['plant', 'roślina'],
  ['poster', 'plakat'],
  ['rug', 'chodnik, dywanik'],
  ['shelf', 'półka'],
  ['sofa', 'sofa'],
  ['table', 'stół'],
  ['wardrobe', 'szafa na ubrania'],
];

const PREPOSITIONS = [
  ['behind', 'za'],
  ['in', 'w'],
  ['in front of', 'przed'],
  ['next to', 'obok'],
  ['on', 'na'],
  ['under', 'pod'],
];

const PHRASES = [
  ['Help me, please.', 'Pomóż mi, proszę.'],
  ["What's happening?", 'Co się dzieje?'],
  ["It's my fault.", 'To moja wina.'],
  ['What a great idea!', 'Cóż za świetny pomysł!'],
  ['How much is this skateboard?', 'Ile kosztuje ta deskorolka?'],
  ['How much is it?', 'Ile to kosztuje?'],
  ['Can I have the helmet, please?', 'Poproszę kask.'],
  ["That's 50p change.", 'Proszę, 50 pensów reszty.'],
  ['Anything else?', 'Czy coś jeszcze?'],
  ['No, thank you!', 'Nie, dziękuję!'],
];

// Laptop, tablet, smartwatch i sofa brzmią tak samo po polsku, więc nie pytamy o nie „Co to znaczy?”.
const SAME_IN_POLISH = new Set(['laptop', 'tablet', 'smartwatch', 'sofa']);
const words = (list, topic) =>
  buildWordQuestions(list, topic).filter(
    (question) => !(question.id.includes('-mean-') && SAME_IN_POLISH.has(question.text)),
  );

// ---------- Moje rzeczy: zdania i litery ----------
const things = makeTopic('u3-things', 'Possessions: board game, games console, guitar, laptop, skateboard, charger, hairbrush, helmet, sketchbook, smartwatch, sunglasses, tablet, water bottle.');
const thingQuestions = [
  things.pick('I wear my ___ on my head when I ride my bike.', 'helmet', ['hairbrush', 'charger', 'sketchbook']),
  things.pick("My phone is dead. Where's my ___?", 'charger', ['helmet', 'skateboard', 'guitar']),
  things.pick("It's sunny. Where are my ___?", 'sunglasses', ['sketchbook', 'board game', 'water bottle']),
  things.pick('I draw pictures in my ___.', 'sketchbook', ['smartwatch', 'charger', 'helmet']),
  things.pick('I drink water from my ___.', 'water bottle', ['hairbrush', 'tablet', 'guitar']),
  things.pick('I play music on my ___.', 'guitar', ['charger', 'helmet', 'hairbrush']),
  things.pick('I brush my teeth with my ___.', 'electric toothbrush', ['hairbrush', 'games console', 'smartwatch']),
  things.pick('My hair is a mess! Where is my ___?', 'hairbrush', ['helmet', 'tablet', 'charger']),
  things.pick('I play this game with my family on the table. It is a ___.', 'board game', ['games console', 'skateboard', 'laptop']),
  things.pick('It shows the time on my arm. It is my ___.', 'smartwatch', ['tablet', 'helmet', 'sketchbook']),
  things.write('h_lm_t', ['helmet'], 'Wpisz całe słowo (kask)'),
  things.write('ch_rg_r', ['charger'], 'Wpisz całe słowo (ładowarka)'),
  things.write('s_ngl_ss_s', ['sunglasses'], 'Wpisz całe słowo (okulary przeciwsłoneczne)'),
  things.write('sk_t_b_ard', ['skateboard'], 'Wpisz całe słowo (deskorolka)'),
  things.write('h_irbr_sh', ['hairbrush'], 'Wpisz całe słowo (szczotka do włosów)'),
  things.write('sk_tchb_ok', ['sketchbook'], 'Wpisz całe słowo (szkicownik)'),
];

// ---------- Dom: zdania i rozsypanki z podręcznika ----------
const home = makeTopic('u3-home', 'Household objects: armchair, bed, bookcase, box, cupboard, lamp, mirror, plant, poster, rug, shelf, sofa, table, wardrobe.');
const homeQuestions = [
  home.pick('I sleep in my ___.', 'bed', ['lamp', 'rug', 'shelf']),
  home.pick('My clothes are in the ___.', 'wardrobe', ['mirror', 'lamp', 'plant']),
  home.pick('I look at my face in the ___.', 'mirror', ['poster', 'rug', 'box']),
  home.pick('All my books are in the ___.', 'bookcase', ['armchair', 'mirror', 'bed']),
  home.pick("It's dark. Turn on the ___, please.", 'lamp', ['rug', 'sofa', 'box']),
  home.pick('The ___ is green. It needs water.', 'plant', ['poster', 'mirror', 'lamp']),
  home.pick('There is a ___ of my favourite band on the wall.', 'poster', ['rug', 'wardrobe', 'sofa']),
  home.pick('Dad sits in his ___ and reads.', 'armchair', ['shelf', 'mirror', 'poster']),
  home.pick('There is a small ___ on the floor under the table.', 'rug', ['shelf', 'lamp', 'poster']),
  home.write('a r e d w b r o', ['wardrobe'], 'Ułóż litery w słowo (szafa na ubrania)'),
  home.write('r c a h r m i a', ['armchair'], 'Ułóż litery w słowo (fotel)'),
  home.write('u c r p b o d a', ['cupboard'], 'Ułóż litery w słowo (szafka)'),
  home.write('f s e h l', ['shelf'], 'Ułóż litery w słowo (półka)'),
  home.write('r o r i m r', ['mirror'], 'Ułóż litery w słowo (lustro)'),
  home.write('c b o o k s a e', ['bookcase'], 'Ułóż litery w słowo (regał na książki)'),
];

// ---------- Przyimki miejsca ----------
const place = makeTopic('u3-place', 'behind = za • in = w • in front of = przed • next to = obok • on = na • under = pod');
// [zdanie, poprawny przyimek, podpowiedź po polsku]
const PLACE_SENTENCES = [
  ['The cat is ___ the box.', 'in', 'Kot jest W pudełku.'],
  ['The book is ___ the table.', 'on', 'Książka jest NA stole.'],
  ['The ball is ___ the bed.', 'under', 'Piłka jest POD łóżkiem.'],
  ['The plant is ___ the sofa.', 'next to', 'Roślina jest OBOK sofy.'],
  ['The rug is ___ the TV.', 'in front of', 'Dywanik jest PRZED telewizorem.'],
  ['The box is ___ the door.', 'behind', 'Pudełko jest ZA drzwiami.'],
  ['My shoes are ___ the wardrobe.', 'in', 'Moje buty są W szafie.'],
  ['The poster is ___ the wall.', 'on', 'Plakat jest NA ścianie.'],
  ['The charger is ___ the table.', 'under', 'Ładowarka jest POD stołem.'],
  ['The lamp is ___ the bed.', 'next to', 'Lampa jest OBOK łóżka.'],
  ['The armchair is ___ the window.', 'in front of', 'Fotel jest PRZED oknem.'],
  ['The guitar is ___ the armchair.', 'behind', 'Gitara jest ZA fotelem.'],
];
const ALL_PREPS = PREPOSITIONS.map(([english]) => english);
const placeQuestions = PLACE_SENTENCES.flatMap(([text, answer, polish], index) => [
  { ...place.pick(`${text} (${polish})`, answer, ALL_PREPS.filter((prep) => prep !== answer), 'Wybierz przyimek'), id: `u3-place-pick-s${index}` },
  { ...place.write(`${text} (${polish})`, [answer], 'Wpisz przyimek'), id: `u3-place-write-s${index}` },
]);

// ---------- Real English i ceny ----------
const shop = makeTopic('u3-phrases', 'How much is it? – Ile to kosztuje? • Anything else? – Czy coś jeszcze? • Here you are. – Proszę. • That’s 50p change. – Proszę, 50 pensów reszty.');
const phraseQuestions = [
  shop.pick('Anything else?', 'No, thank you!', ["It's £5.50.", 'Hi! It’s great.', "That's £3.50 change."], 'Wybierz właściwą reakcję'),
  shop.pick('How much is this pencil?', "It's £5.50.", ['No, thank you!', 'Hi! It’s great.', 'See you!'], 'Wybierz właściwą reakcję'),
  shop.pick("Here's £10.", "Thank you. That's £3.50 change.", ['No, thank you!', 'How much is it?', 'Hi! It’s great.'], 'Wybierz właściwą reakcję'),
  shop.pick('Welcome to my garage sale!', "Hi! It's great.", ['No, thank you!', "It's £5.50.", "That's 50p change."], 'Wybierz właściwą reakcję'),
  shop.pick('Can I have the pencil and the notebook, please?', "Sure, that's £4.50.", ['See you!', 'Anything else?', "It's my fault."], 'Wybierz właściwą reakcję'),
  shop.pick('How much is that sketchbook?', "It's £3.99.", ['Here you are.', 'What a great idea!', 'Help me, please.'], 'Wybierz właściwą reakcję'),
  shop.pick("Here's 30p change.", 'Thanks!', ['Anything else?', 'How much is it?', "It's £3.99."], 'Wybierz właściwą reakcję'),
  shop.pick("That's £10.99.", "Here's £15.", ['How much is it?', 'What a great idea!', 'Help me, please.'], 'Wybierz właściwą reakcję'),
  shop.pick('Robbie, let’s put the things in the cupboard!', 'What a great idea!', ["It's my fault.", 'How much is it?', 'Anything else?'], 'Wybierz właściwą reakcję'),
  shop.pick('Oh no! The children are sad!', "I'm really sorry. It's my fault.", ['What a great idea!', "That's £9.50.", 'Anything else?'], 'Wybierz właściwą reakcję'),
  shop.write('___ much is this skateboard?', ['How'], 'Wpisz brakujące słowo'),
  shop.write("___ else? – No, thank you!", ['Anything'], 'Wpisz brakujące słowo'),
  shop.write("Can I ___ the helmet, please?", ['have'], 'Wpisz brakujące słowo'),
  shop.write("That's 50p ___.", ['change'], 'Wpisz brakujące słowo (reszta)'),
  shop.write("It's my ___. (To moja wina.)", ['fault'], 'Wpisz brakujące słowo'),
  shop.write("What's ___? (Co się dzieje?)", ['happening'], 'Wpisz brakujące słowo'),
];
const PRICE_ORDER = ['How much is this skateboard?', 'How much are these earphones?', 'Can I have the helmet, please?'];
const priceOrder = PRICE_ORDER.map((sentence, index) => ({
  id: `u3-phrases-order-${index}`,
  topic: 'u3-phrases',
  type: 'order',
  prompt: 'Ułóż pytanie z wyrazów',
  text: '',
  answers: [sentence],
  hint: 'How much is…? – o jedną rzecz • How much are…? – o kilka rzeczy',
}));

// ---------- my, your, his, her, its, our, their ----------
const MY_HINT = 'I → my • you → your • he → his • she → her • it → its • we → our • they → their';
const MY_WORDS = ['my', 'your', 'his', 'her', 'its', 'our', 'their'];
// [zdanie z luką, odpowiedź]
const MY_SENTENCES = [
  ['John is very sporty. This is ___ new bike.', 'his'],
  ['Ana and Mickey are in class 4B. Mr Jones is ___ English teacher.', 'their'],
  ["It's your desk and my desk. It's ___ desk.", 'our'],
  ['My cat is funny. ___ favourite toy is my old earphones.', 'Its'],
  ["It's Mr Brown's tablet. It's ___ tablet.", 'his'],
  ["They are the children's things. They are ___ things.", 'their'],
  ["They are Mrs Brown's sunglasses. They're ___ sunglasses.", 'her'],
  ["Mickey: Ana, it's ___ water bottle!", 'your'],
  ['I love ___ new skateboard!', 'my'],
  ['Lily has got a new phone. ___ phone is pink.', 'Her'],
  ['We are in the classroom. This is ___ classroom.', 'our'],
  ['The dog is in ___ bed.', 'its'],
  ['Tom and Kate, are these ___ bags?', 'your'],
  ['My sister and I have a cat. ___ cat is black.', 'Our'],
];
const myQuestions = MY_SENTENCES.flatMap(([text, answer], index) =>
  buildGapPair({
    id: `u3-my-${index}`,
    topic: 'u3-my',
    text,
    answer,
    distractors: MY_WORDS.filter((word) => word !== answer.toLowerCase()).map((word) =>
      answer[0] === answer[0].toUpperCase() ? word[0].toUpperCase() + word.slice(1) : word),
    hint: MY_HINT,
    typePrompt: 'Wpisz my, your, his, her, its, our lub their',
  }),
);
const myMeaning = makeTopic('u3-my', MY_HINT).classify('Co to znaczy po polsku?', [
  ['my', 'mój / moja / moje'],
  ['your', 'twój / wasz'],
  ['his', 'jego (chłopaka)'],
  ['her', 'jej'],
  ['its', 'jego (zwierzęcia lub rzeczy)'],
  ['our', 'nasz'],
  ['their', 'ich'],
]).map((question) => ({ ...question, id: `u3-my-mean-${question.text}` }));

// ---------- Whose…? i 's ----------
const WHOSE_HINT = "Whose…? = Czyj…? • Odpowiadamy z 's: It's Ana's bottle. They're Mr Brown's sunglasses.";
const whose = makeTopic('u3-whose', WHOSE_HINT);
const whoseQuestions = [
  whose.pick("___ guitar is it? It's Mrs Brown's.", 'Whose', ['Who', 'What', 'Where']),
  whose.pick("___ sunglasses are they? They're Mr Brown's.", 'Whose', ['Who', 'What', 'How']),
  whose.pick("Whose water bottle is it? It's ___.", "Ana's", ['Ana', 'Whose', 'Who']),
  whose.pick("Whose sketchbook is it? It's ___ sketchbook.", "Jo's", ['Jo', 'Whose', 'Who']),
  whose.pick('Whose bed is it? It’s our ___ bed.', "cat's", ['cat', 'Whose', 'it']),
  whose.pick("Is that ___ helmet over there?", "John's", ['John', 'Whose', 'Who']),
  whose.pick("___ phone is it? It's my phone, Ana!", 'Whose', ['Who', 'What', 'Where']),
  whose.pick("Whose books are they? They're ___.", "Sue's", ['Sue', 'Whose', 'Who']),
  whose.write("___ charger is it? It's Ana's charger.", ['Whose'], 'Wpisz brakujące słowo'),
  whose.write("Whose tablet is it? It's Emily___ tablet.", ["'s"], "Wpisz końcówkę (np. 's)"),
  whose.write("Whose skateboard is it? It's ___ skateboard. (Tom)", ["Tom's"], 'Wpisz imię z końcówką'),
  whose.write("Whose sunglasses are they? They're ___ sunglasses. (Karina)", ["Karina's"], 'Wpisz imię z końcówką'),
];
const WHOSE_ORDER = ['Whose sketchbook is it?', 'Whose sunglasses are they?', 'Whose water bottle is it?'];
const whoseOrder = WHOSE_ORDER.map((sentence, index) => ({
  id: `u3-whose-order-${index}`,
  topic: 'u3-whose',
  type: 'order',
  prompt: 'Ułóż pytanie z wyrazów',
  text: '',
  answers: [sentence],
  hint: 'Whose + rzecz + is it? (jedna) • Whose + rzeczy + are they? (kilka)',
}));

// ---------- this, that, these, those ----------
const THIS_HINT = 'blisko: this (jedna rzecz), these (kilka) • daleko: that (jedna), those (kilka)';
const near = '👇 blisko';
const far = '👉 daleko';
// [zdanie, odpowiedź, gdzie]
const THIS_SENTENCES = [
  ['___ is my new helmet.', 'This', near],
  ['___ are my sunglasses.', 'These', near],
  ['___ is my sketchbook.', 'That', far],
  ['___ are my books.', 'Those', far],
  ['___ is a mirror.', 'This', near],
  ['___ are mirrors.', 'Those', far],
  ['___ is our teacher and that is her desk.', 'This', near],
  ['___ are our pictures!', 'Those', far],
  ['___ is my armchair.', 'That', far],
  ['___ are my plants.', 'These', near],
];
const THIS_WORDS = ['This', 'That', 'These', 'Those'];
const thisQuestions = THIS_SENTENCES.flatMap(([text, answer, where], index) =>
  buildGapPair({
    id: `u3-this-${index}`,
    topic: 'u3-this',
    text: `${text}  (${where})`,
    answer,
    distractors: THIS_WORDS.filter((word) => word !== answer),
    hint: THIS_HINT,
    typePrompt: 'Wpisz this, that, these lub those',
  }),
);
const thisVerb = makeTopic('u3-this', THIS_HINT);
const thisVerbQuestions = [
  thisVerb.pick('These ___ my books.', 'are', ['is', 'am']),
  thisVerb.pick('That ___ my bed.', 'is', ['are', 'am']),
  thisVerb.pick('Those ___ my plants.', 'are', ['is', 'am']),
  thisVerb.pick('This ___ my tablet.', 'is', ['are', 'am']),
];

export const UNIT3_QUESTIONS = [
  ...words(POSSESSIONS, 'u3-things'),
  ...thingQuestions,
  ...words(HOUSEHOLD, 'u3-home'),
  ...homeQuestions,
  ...words(PREPOSITIONS, 'u3-place'),
  ...placeQuestions,
  ...words(PHRASES, 'u3-phrases'),
  ...phraseQuestions,
  ...priceOrder,
  ...myQuestions,
  ...myMeaning,
  ...whoseQuestions,
  ...whoseOrder,
  ...thisQuestions,
  ...thisVerbQuestions,
];
