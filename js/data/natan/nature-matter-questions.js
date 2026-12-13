import { makeTopic } from '../builders/nature-builders.js';

const matter = makeTopic(
  'matter',
  'Materia to wszystko, co można zważyć i co zajmuje miejsce. Stany skupienia: stały, ciekły i gazowy.',
);
const solids = makeTopic(
  'solids',
  'kruche – rozpadają się na kawałki  •  plastyczne – trwale zmieniają kształt  •  sprężyste – wracają do dawnej postaci  •  twarde – nie zmieniają kształtu',
);

const MATTER_QUESTIONS = [
  matter.pick('Materia to wszystko, co można zważyć i co…', 'zajmuje określoną ilość miejsca', ['można zobaczyć', 'jest twarde', 'wydaje dźwięk']),
  matter.pick('Co NIE jest materią?', 'dźwięk gitary', ['wata cukrowa', 'hel w balonie', 'wafel do lodów']),
  matter.pick('Co NIE jest materią?', 'cień piłki', ['piłka', 'piasek', 'woda']),
  matter.pick('Co NIE jest materią?', 'ciepło', ['powietrze', 'plastik', 'tkanina']),
  matter.pick('Co NIE jest materią?', 'szum morza', ['woda morska', 'piasek na plaży', 'powietrze w piłce']),
  matter.pick('Co jest materią?', 'powietrze', ['cień', 'ciepło', 'dźwięk']),
  matter.pick('Co jest materią?', 'woda', ['szum morza', 'cień', 'okrzyk']),
  matter.pick('Czy powietrze jest materią?', 'Tak, bo można je zważyć i zajmuje miejsce', ['Nie, bo jest niewidoczne', 'Nie, bo nie ma kształtu']),
  matter.pick('Ile jest stanów skupienia materii?', 'trzy', ['dwa', 'cztery', 'pięć']),
  ...matter.classify('Jaki to stan skupienia?', [
    ['sok', 'ciecz'],
    ['mleko', 'ciecz'],
    ['woda', 'ciecz'],
    ['kreda', 'ciało stałe'],
    ['metal', 'ciało stałe'],
    ['plastelina', 'ciało stałe'],
    ['powietrze', 'gaz'],
    ['para wodna', 'gaz'],
    ['gaz ziemny', 'gaz'],
  ]),
  matter.write('Materia to wszystko, co można ___ i co zajmuje określoną ilość miejsca.', ['zważyć']),
  matter.write('Trzy stany skupienia materii: stały, ciekły i ___.', ['gazowy']),
  matter.write('Trzy stany skupienia materii: stały, ___ i gazowy.', ['ciekły']),
  matter.write('Trzy stany skupienia materii: ___, ciekły i gazowy.', ['stały']),
  matter.write('Sok, woda i mleko to ___.', ['ciecze', 'ciecz']),
  matter.write('Powietrze, para wodna i gaz ziemny to ___.', ['gazy', 'gaz']),
  matter.write('Plastelina, metal i kreda to ciała ___.', ['stałe']),
  matter.write('Cień i dźwięk nie są ___.', ['materią']),
  matter.write('Powietrze jest materią, bo można je ___.', ['zważyć']),
];

const SOLIDS_QUESTIONS = [
  solids.pick('Ciała stałe mają określony…', 'kształt', ['kolor', 'zapach', 'smak']),
  solids.pick('Kiedy ciało stałe zmienia kształt?', 'Gdy ktoś je złamie lub zgniecie', ['Samo, bez powodu', 'Gdy włożymy je do naczynia']),
  solids.pick('Najtwardszy naturalny minerał na Ziemi to…', 'diament', ['granit', 'węgiel', 'szkło']),
  solids.pick('Rozpadają się na kawałki i nie można ich ponownie złożyć. To ciała…', 'kruche', ['plastyczne', 'sprężyste', 'twarde']),
  solids.pick('Trwale się odkształcają – można im nadać dowolny kształt. To ciała…', 'plastyczne', ['kruche', 'sprężyste', 'twarde']),
  solids.pick('Po zgnieceniu wracają do dawnej postaci. To ciała…', 'sprężyste', ['kruche', 'plastyczne', 'twarde']),
  solids.pick('Mimo uderzania i ściskania nie zmieniają kształtu. To ciała…', 'twarde', ['kruche', 'plastyczne', 'sprężyste']),
  ...solids.classify('Jakie to ciało stałe?', [
    ['kreda', 'kruche'],
    ['cegła', 'kruche'],
    ['szkło', 'kruche'],
    ['plastelina', 'plastyczne'],
    ['modelina', 'plastyczne'],
    ['mokra glina', 'plastyczne'],
    ['gumka do ścierania', 'sprężyste'],
    ['metalowa sprężyna', 'sprężyste'],
    ['drewniany klocek', 'twarde'],
    ['metalowa kulka', 'twarde'],
    ['diament', 'twarde'],
  ]),
  solids.write('Ciała stałe mają określony ___.', ['kształt']),
  solids.write('Najtwardszy naturalny minerał na Ziemi to ___.', ['diament']),
  solids.write('Rozpadają się na kawałki i nie można ich złożyć. To ciała ___.', ['kruche']),
  solids.write('Można im nadać dowolny kształt i go zachowują. To ciała ___.', ['plastyczne']),
  solids.write('Po zgnieceniu wracają do dawnej postaci. To ciała ___.', ['sprężyste']),
  solids.write('Mimo uderzania i ściskania nie zmieniają kształtu. To ciała ___.', ['twarde']),
  solids.write('Kreda, cegła i szkło to ciała ___.', ['kruche']),
  solids.write('Plastelina i modelina to ciała ___.', ['plastyczne']),
  solids.write('Gumka do ścierania i sprężyna to ciała ___.', ['sprężyste']),
  solids.write('Drewniany klocek i diament to ciała ___.', ['twarde']),
];

export const NATURE_MATTER_QUESTIONS = [...MATTER_QUESTIONS, ...SOLIDS_QUESTIONS];
