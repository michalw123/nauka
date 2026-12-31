// Angielski kl. 8 – Unit 11 „Zdrowie” (test 21.12.2026).
// Pytania z podręcznika Repetytorium ósmoklasisty cz. 2 (Macmillan), Unit 11, s. 38–43 i 48–49:
// słownictwo (części ciała, dolegliwości, leczenie, zdrowy styl życia), prośby, past perfect,
// powtórka czasów przeszłych i verb patterns.
import { makeTopic } from '../builders/nature-builders.js';

// testCount: ile pytań z tematu trafia do testu (razem 20).
const ENG_TOPICS = [
  { id: 'en11-body', label: 'Części ciała', icon: '🦵', testCount: 3 },
  { id: 'en11-illness', label: 'Choroby i urazy', icon: '🤒', testCount: 4 },
  { id: 'en11-treatment', label: 'Leczenie i zdrowe nawyki', icon: '🩹', testCount: 3 },
  { id: 'en11-request', label: 'Prośby: zgoda i odmowa', icon: '🙋', testCount: 3 },
  { id: 'en11-pastperf', label: 'Past perfect', icon: '⏪', testCount: 3 },
  { id: 'en11-pasttenses', label: 'Czasy przeszłe – powtórka', icon: '🕰️', testCount: 2 },
  { id: 'en11-verbs', label: 'Verb patterns (to / -ing)', icon: '🔀', testCount: 2 },
];

const WORD = 'Wpisz brakujące słowo po angielsku';
const VERB = 'Wpisz właściwą formę czasownika';

const body = makeTopic('en11-body', 'Części ciała: cheek – policzek, ankle – kostka, wrist – nadgarstek, elbow – łokieć, neck – szyja, forehead – czoło, knee – kolano, stomach – brzuch, shoulder – ramię (bark), waist – talia, chin – podbródek.');
const illness = makeTopic('en11-illness', 'Dolegliwości: headache – ból głowy, sore throat – ból gardła, high temperature – wysoka gorączka, runny nose – katar, broken leg – złamana noga, sprained ankle – skręcona kostka, stomach ache – ból brzucha, sting – użądlenie, bruises – siniaki, flu – grypa, nosebleed – krwawienie z nosa, hay fever – katar sienny, spots – pryszcze, acne – trądzik.');
const treatment = makeTopic('en11-treatment', 'Leczenie: cream – krem, bandage – bandaż, first-aid kit – apteczka, pills/tablets – tabletki, thermometer – termometr, plaster – plaster, syrup – syrop (pije się łyżką), antibiotics – walczą z bakteriami, nie z wirusami. Zdrowe nawyki: don\'t skip meals, avoid sugary drinks, go to bed at a regular time, 8 hours of sleep, be active 60 minutes a day, limit TV.');
const request = makeTopic('en11-request', 'Prośba: Can you help me with this? Could I speak to a doctor? I\'d like to make an appointment. Would it be OK if I stayed…? Zgoda: Yes, of course. / Sure! / No problem. Odmowa: I\'m afraid I can\'t. / I\'m afraid not. / I\'m sorry, you can\'t. / That\'s not possible.');
const pastPerf = makeTopic('en11-pastperf', 'Past perfect = had + 3. forma czasownika (had learnt, hadn\'t tried). Mówi o czymś, co stało się WCZEŚNIEJ niż inna przeszła czynność. Pytanie: Had he practised…? – Yes, he had. / No, he hadn\'t.');
const pastTenses = makeTopic('en11-pasttenses', 'Past simple – czynność zakończona (Sue went to see a dentist yesterday). Past continuous – was/were + -ing, coś trwało, gdy zdarzyło się coś innego (I was running in the park when I met…). Past perfect – had + 3. forma, coś wcześniej niż inna przeszła czynność.');
const verbs = makeTopic('en11-verbs', 'to + bezokolicznik: po want, decide, offer, ask, promise, plan, would like, po przymiotnikach (happy to get) i dla celu (We went to the cinema to see a film). Forma -ing: po like, love, enjoy, hate, (not) mind, prefer i po przyimkach (good at, fond of, thinking of, looking forward to).');

const BODY = [
  body.pick('Jak po angielsku jest „łokieć”?', 'elbow', ['wrist', 'ankle', 'knee']),
  body.pick('Jak po angielsku jest „nadgarstek”?', 'wrist', ['ankle', 'elbow', 'waist']),
  body.pick('Jak po angielsku jest „kostka” (u nogi)?', 'ankle', ['wrist', 'knee', 'chin']),
  body.pick('Jak po angielsku jest „czoło”?', 'forehead', ['cheek', 'chin', 'neck']),
  body.pick('Co znaczy „shoulder”?', 'ramię (bark)', ['kolano', 'talia', 'szyja']),
  body.pick('Co znaczy „waist”?', 'talia', ['nadgarstek', 'policzek', 'brzuch']),
  body.write('„Policzek” po angielsku to…', ['cheek'], WORD),
  body.write('„Kolano” po angielsku to…', ['knee'], WORD),
  body.write('„Szyja” po angielsku to…', ['neck'], WORD),
  body.write('„Podbródek” po angielsku to…', ['chin'], WORD),
  body.write('„Brzuch” po angielsku to…', ['stomach'], WORD),
  body.write('My … hurt really badly after I had spent the whole day in front of the computer. (szyja)', ['neck'], WORD),
];

const ILLNESS = [
  illness.pick('„It really hurts to swallow and I can\'t talk properly!” This person has a…', 'sore throat', ['headache', 'broken leg', 'runny nose']),
  illness.pick('„My forehead is really hot!” This person has a…', 'high temperature', ['sprained ankle', 'sore throat', 'runny nose']),
  illness.pick('„I think I ate something bad.” This person has…', 'stomach ache', ['a runny nose', 'a broken leg', 'a sore throat']),
  illness.pick('„I need another tissue!” This person has a…', 'runny nose', ['broken leg', 'sprained ankle', 'headache']),
  illness.pick('„Do you want to write something on the plaster cast on my leg?” This person has a…', 'broken leg', ['sprained ankle', 'headache', 'sore throat']),
  illness.pick('If you hit or bang a part of your body hard, you will get these.', 'bruises', ['spots', 'stings', 'acne']),
  illness.pick('People who are allergic to flowers sneeze and have a runny nose because of this.', 'hay fever', ['flu', 'acne', 'nosebleed']),
  illness.pick('This virus usually causes a fever, cough, sore throat and headache.', 'flu', ['hay fever', 'bruises', 'a sting']),
  illness.write('„Krwawienie z nosa” po angielsku to…', ['nosebleed', 'a nosebleed'], WORD),
  illness.write('This is caused by a bee or a wasp and can give you red skin or pain: a …', ['sting'], WORD),
  illness.write('Teenagers often get these on their cheeks or forehead (pryszcze): …', ['spots'], WORD),
  illness.write('„Ból głowy” po angielsku to…', ['headache', 'a headache'], WORD),
  illness.write('I fell while I was running. Now I can\'t walk properly – I have a sprained … (kostka)', ['ankle'], WORD),
  illness.write('„Grypa” po angielsku to…', ['flu', 'the flu'], WORD),
  illness.write('„Katar” po angielsku to a runny …', ['nose'], WORD),
];

const TREATMENT = [
  treatment.pick('Jak po angielsku jest „apteczka”?', 'first-aid kit', ['bandage', 'thermometer', 'plaster']),
  treatment.pick('You use this to check if you have a high temperature.', 'thermometer', ['syrup', 'cream', 'bandage']),
  treatment.pick('Antibiotics are used to fight off…', 'bacteria', ['viruses', 'allergies', 'bruises']),
  treatment.pick('This will help stop your cough. Drink it with a spoon.', 'syrup', ['bandage', 'cream', 'plaster']),
  treatment.pick('How to be a health champion: Don\'t … meals.', 'skip', ['take', 'limit', 'sleep']),
  treatment.pick('How to be a health champion: Avoid … drinks.', 'sugary', ['regular', 'active', 'healthcare']),
  treatment.pick('How to be a health champion: Try to get at least … hours of sleep each night.', '8', ['5', '6', '12']),
  treatment.write('After the doctor had stitched up the wound, the nurse wrapped a … around it. (bandaż)', ['bandage'], WORD),
  treatment.write('You should always have … in your first-aid kit for small cuts. (plastry)', ['plasters', 'plaster'], WORD),
  treatment.write('I was given this … to put on the spots. (krem)', ['cream'], WORD),
  treatment.write('Go to bed at a … time. (stała, regularna)', ['regular'], WORD),
  treatment.write('Be physically … for at least 60 minutes a day.', ['active'], WORD),
  treatment.write('Try to … TV and computer game time. (ograniczać)', ['limit'], WORD),
  treatment.write('Talk to a … professional. (opieka zdrowotna)', ['healthcare', 'health care'], WORD),
];

const REQUEST = [
  request.pick('Can you help me … this?', 'with', ['for', 'about', 'on']),
  request.pick('Could I … to a doctor?', 'speak', ['tell', 'say', 'ask']),
  request.pick('I\'d like to … an appointment.', 'make', ['do', 'play', 'go']),
  request.pick('Która odpowiedź ODMAWIA prośbie?', 'I\'m afraid not.', ['No problem.', 'Sure!', 'Yes, of course.']),
  request.pick('Która odpowiedź ZGADZA SIĘ na prośbę?', 'No problem.', ['I\'m afraid I can\'t.', 'That\'s not possible.', 'I\'m sorry, you can\'t.']),
  request.pick('Twoja ciocia jest przeziębiona i prosi, żebyś poszedł/poszła do apteki. Co odpowiesz?', 'Yes, of course.', ['That sounds nice.', 'Yes, thank you.', 'I\'m afraid you can\'t.']),
  request.pick('Masz uraz kostki. Jak poprosisz lekarza, żeby ją zbadał?', 'Could you look at my ankle?', ['I\'m afraid you can\'t look at my ankle.', 'How did you hurt your ankle?', 'Where is my ankle?']),
  request.pick('Koleżanka źle się czuje. Co jej doradzisz?', 'Why don\'t you lie down?', ['When did you last lie down?', 'Where do you usually lie down?', 'Why did you lie down?']),
  request.write('Zgoda: Yes, … course.', ['of'], WORD),
  request.write('Odmowa: I\'m afraid … .', ['not'], WORD),
  request.write('Would it be OK if I … at home today? (stay)', ['stayed'], WORD),
  request.write('I\'d like to make an … with the doctor today. (wizyta)', ['appointment'], WORD),
  request.write('Odmowa: I\'m afraid I … . (nie mogę)', ['can\'t', 'cannot', 'can not'], WORD),
  request.write('Odmowa: That\'s not … . (To niemożliwe)', ['possible'], WORD),
];

const PAST_PERF = [
  pastPerf.pick('Peter couldn\'t dance at my party because a week earlier he … his leg.', 'had broken', ['has broken', 'had broke', 'was breaking']),
  pastPerf.pick('She didn\'t know how to play tennis because she … it before.', 'hadn\'t tried', ['didn\'t tried', 'hasn\'t tried', 'hadn\'t try']),
  pastPerf.pick('… he practised this sport? – Yes, he had.', 'Had', ['Has', 'Did', 'Was']),
  pastPerf.pick('Had they won any match before James joined the team? – No, they …', 'hadn\'t', ['didn\'t', 'haven\'t', 'weren\'t']),
  pastPerf.pick('After my little brother … too much chocolate, he had a terrible stomachache.', 'had eaten', ['has eaten', 'had ate', 'was eating']),
  pastPerf.pick('By the time we arrived at the cinema, the film … .', 'had started', ['has started', 'starts', 'was start']),
  pastPerf.write('When I joined the gym, I felt unfit because I (not do) … any sports for a few years.', ['hadn\'t done', 'had not done'], VERB),
  pastPerf.write('Tom didn\'t play basketball any longer. He (give) … it up a few weeks earlier.', ['had given'], VERB),
  pastPerf.write('Mr Jenkins couldn\'t see the doctor because the doctor (leave) … his office an hour earlier.', ['had left'], VERB),
  pastPerf.write('Ann did not go cycling with us because someone (steal) … her bicycle.', ['had stolen'], VERB),
  pastPerf.write('After Peter (stay) … all week in bed, he felt better.', ['had stayed'], VERB),
  pastPerf.write('Past perfect tworzymy tak: … + 3. forma czasownika', ['had'], WORD),
];

const PAST_TENSES = [
  pastTenses.pick('Mark hurt his leg badly while he … basketball last week.', 'was playing', ['had played', 'plays', 'has played']),
  pastTenses.pick('Mike … his arm while he was skiing in the Tatras.', 'broke', ['was breaking', 'has broken', 'breaks']),
  pastTenses.pick('I … met a famous person before, so I didn\'t know what to say.', 'had never', ['have never', 'was never', 'did never']),
  pastTenses.pick('What … when I called? You did not answer the phone.', 'were you doing', ['had you done', 'did you doing', 'are you doing']),
  pastTenses.pick('Sue felt much better after she … her mother about her problem.', 'had told', ['was telling', 'has told', 'tells']),
  pastTenses.write('Sue (go) … to see a dentist yesterday.', ['went'], VERB),
  pastTenses.write('I was (run) … in the park when I met my English teacher.', ['running'], VERB),
  pastTenses.write('Wayne (sit) … alone in the canteen because he had started that school only two days earlier. (past continuous)', ['was sitting'], VERB),
  pastTenses.write('Gareth, the captain of the football team, (come) … over to his table. (past simple)', ['came'], VERB),
  pastTenses.write('Jessica felt unwell because she (stay) … out in the sun for too long. (past perfect)', ['had stayed', 'had been staying'], VERB),
];

const VERBS = [
  verbs.pick('I don\'t enjoy … horror films.', 'watching', ['to watch', 'watch', 'watched']),
  verbs.pick('I asked my mother … me write an essay.', 'to help', ['helping', 'help', 'helped']),
  verbs.pick('Are you thinking of … Oxford when you go to England?', 'visiting', ['to visit', 'visit', 'visited']),
  verbs.pick('My brother decided … mathematics.', 'to study', ['studying', 'study', 'studied']),
  verbs.pick('I\'m really looking forward … to my new school.', 'to going', ['to go', 'go', 'going to']),
  verbs.pick('Are you fond of … historical books?', 'reading', ['to read', 'read', 'readed']),
  verbs.write('I\'m not very good at (play) … the piano.', ['playing'], VERB),
  verbs.write('The teacher wants us (write) … a short story for next week.', ['to write'], VERB),
  verbs.write('She offered (buy) … the cinema tickets for us.', ['to buy'], VERB),
  verbs.write('I don\'t mind (listen) … to blues.', ['listening'], VERB),
  verbs.write('We went to the cinema (see) … a film. (cel)', ['to see'], VERB),
  verbs.write('Mrs Jory was very happy (get) … some flowers from her students.', ['to get'], VERB),
];

const ENG_QUESTIONS = [...BODY, ...ILLNESS, ...TREATMENT, ...REQUEST, ...PAST_PERF, ...PAST_TENSES, ...VERBS];

export const ENGLISH_UNIT11_SUBJECT = {
  id: 'english-unit11',
  label: 'Angielski – Unit 11 Zdrowie',
  icon: '🩺',
  description: 'Części ciała, choroby i leczenie, prośby, past perfect, czasy przeszłe i verb patterns',
  topics: ENG_TOPICS,
  questions: ENG_QUESTIONS,
};
