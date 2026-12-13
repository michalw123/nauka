import { makeTopic } from '../builders/nature-builders.js';

const home = makeTopic(
  'home',
  'Rośliny w domu zdobią, nawilżają i oczyszczają powietrze, produkują tlen. Pająki zwalczają muchy i komary. Wołki zbożowe, karaczany, mole i pluskwy to szkodniki.',
);
const local = makeTopic(
  'local',
  'Rośliny: lipa drobnolistna, brzoza brodawkowata, śnieguliczka biała, róża dzika, babka lancetowata, koniczyna biała. Ptaki: gawron, sroka, szpak. Owady: biedronka siedmiokropka, motyl rusałka pokrzywnik.',
);

const HOME_QUESTIONS = [
  home.pick('Co robią rośliny w domu?', 'nawilżają i oczyszczają powietrze', ['niszczą rzeczy', 'zwalczają muchy i komary', 'zagrażają zdrowiu ludzi']),
  home.pick('Rośliny produkują…', 'tlen', ['dym', 'kurz', 'hałas']),
  home.pick('Która roślina domowa jest przyprawą?', 'bazylia', ['dracena', 'fikus', 'storczyk']),
  home.pick('Która z nich to roślina domowa?', 'paprotka', ['lipa drobnolistna', 'brzoza brodawkowata', 'koniczyna biała']),
  home.pick('Która z nich to roślina domowa?', 'storczyk', ['babka lancetowata', 'śnieguliczka biała', 'róża dzika']),
  home.pick('Która z nich to roślina domowa?', 'dracena', ['koniczyna biała', 'lipa drobnolistna', 'róża dzika']),
  home.pick('Które zwierzęta pomagają zwalczać muchy i komary?', 'pająki', ['mole', 'karaczany', 'pluskwy']),
  home.pick('Udomowione zwierzęta to na przykład…', 'koty, psy i ryby', ['mole i pluskwy', 'lisy i jeże', 'gawrony i sroki']),
  home.pick('O jakie zwierzęta ludzie muszą dbać?', 'o udomowione', ['o karaczany', 'o mole', 'o pluskwy']),
  ...home.classify('Pożyteczne czy szkodnik?', [
    ['pająk', 'pożyteczny – zwalcza muchy i komary'],
    ['wołek zbożowy', 'szkodnik – niszczy rzeczy'],
    ['karaczan', 'szkodnik – niszczy rzeczy'],
    ['mól', 'szkodnik – niszczy rzeczy'],
    ['pluskwa', 'szkodnik – niszczy rzeczy'],
  ]),
  home.write('Rośliny produkują ___.', ['tlen']),
  home.write('Rośliny w domu nawilżają i oczyszczają ___.', ['powietrze']),
  home.write('Muchy i komary pomagają zwalczać ___.', ['pająki', 'pająk']),
  home.write('Roślina domowa, która jest przyprawą, to ___.', ['bazylia']),
  home.write('Koty, psy i ryby to zwierzęta ___.', ['udomowione']),
  home.write('Dracena, fikus, paprotka i storczyk to ___ domowe.', ['rośliny']),
];

const LOCAL_QUESTIONS = [
  local.pick('Które zwierzęta można zaobserwować nocą?', 'jeże i lisy', ['sroki i gawrony', 'biedronki', 'szpaki']),
  local.pick('Rusałka pokrzywnik to…', 'motyl', ['ptak', 'roślina', 'pająk']),
  local.pick('Rośliny sadzone w miastach i na wsiach przyciągają…', 'dzikie zwierzęta', ['udomowione zwierzęta', 'tylko ludzi', 'szkodniki domowe']),
  local.pick('Który z nich to ptak?', 'szpak', ['jeż', 'rusałka pokrzywnik', 'babka lancetowata']),
  local.pick('Który z nich to ptak?', 'gawron', ['lis', 'biedronka siedmiokropka', 'śnieguliczka biała']),
  local.pick('Które z nich to owad?', 'biedronka siedmiokropka', ['sroka', 'lis', 'koniczyna biała']),
  local.pick('Która z nich to roślina?', 'babka lancetowata', ['rusałka pokrzywnik', 'szpak', 'gawron']),
  local.pick('Która z nich to roślina?', 'śnieguliczka biała', ['sroka', 'biedronka siedmiokropka', 'jeż']),
  ...local.classify('Co to jest?', [
    ['lipa drobnolistna', 'roślina'],
    ['brzoza brodawkowata', 'roślina'],
    ['śnieguliczka biała', 'roślina'],
    ['róża dzika', 'roślina'],
    ['babka lancetowata', 'roślina'],
    ['koniczyna biała', 'roślina'],
    ['gawron', 'ptak'],
    ['sroka', 'ptak'],
    ['szpak', 'ptak'],
    ['biedronka siedmiokropka', 'owad'],
    ['rusałka pokrzywnik', 'owad'],
  ]),
  local.write('Gawron, sroka i szpak to ___.', ['ptaki']),
  local.write('Biedronka siedmiokropka i rusałka pokrzywnik to ___.', ['owady']),
  local.write('Rusałka pokrzywnik to ___.', ['motyl', 'owad']),
  local.write('Jeże i lisy można zaobserwować ___.', ['nocą', 'w nocy']),
  local.write('Lipa ___.', ['drobnolistna'], 'Dokończ nazwę rośliny'),
  local.write('Brzoza ___.', ['brodawkowata'], 'Dokończ nazwę rośliny'),
  local.write('Babka ___.', ['lancetowata'], 'Dokończ nazwę rośliny'),
  local.write('Koniczyna ___.', ['biała'], 'Dokończ nazwę rośliny'),
  local.write('Róża ___.', ['dzika'], 'Dokończ nazwę rośliny'),
  local.write('Biedronka ___.', ['siedmiokropka'], 'Dokończ nazwę owada'),
];

export const NATURE_LIFE_QUESTIONS = [...HOME_QUESTIONS, ...LOCAL_QUESTIONS];
