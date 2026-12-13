import { makeTopic } from '../builders/nature-builders.js';

const landforms = makeTopic(
  'landforms',
  'wypukłe: góry (powyżej 300 m), wzgórza (50–300 m), pagórki (do 50 m)  •  wklęsłe: doliny (wydłużone), kotliny (zaokrąglone)  •  płaskie: równiny',
);
const rocks = makeTopic(
  'rocks',
  'luźne – osobne ziarna  •  zwięzłe – suche da się pokruszyć w dłoniach, wilgotne są plastyczne  •  lite – twarde, nie da się ich rozkruszyć w dłoniach',
);
const soil = makeTopic(
  'soil',
  'Nieożywione: próchnica, okruchy skał, woda, powietrze. Ożywione: korzenie roślin, bakterie, grzyby, zwierzęta. Dobra gleba: gruby poziom próchniczny, ciemna barwa, struktura gruzełkowa, wiele organizmów.',
);

const LANDFORM_QUESTIONS = [
  landforms.pick('Formy terenu dzielimy na wypukłe, wklęsłe i…', 'płaskie', ['wysokie', 'okrągłe', 'luźne']),
  landforms.pick('Formy wypukłe to inaczej…', 'wzniesienia', ['zagłębienia', 'równiny', 'doliny']),
  landforms.pick('Formy wklęsłe to inaczej…', 'zagłębienia', ['wzniesienia', 'równiny', 'pagórki']),
  landforms.pick('Wzniesienie powyżej 300 metrów wysokości to…', 'góra', ['wzgórze', 'pagórek', 'kotlina']),
  landforms.pick('Wzniesienie od 50 do 300 metrów wysokości to…', 'wzgórze', ['góra', 'pagórek', 'dolina']),
  landforms.pick('Wzniesienie do 50 metrów wysokości to…', 'pagórek', ['góra', 'wzgórze', 'równina']),
  landforms.pick('Zagłębienie o wydłużonym kształcie to…', 'dolina', ['kotlina', 'równina', 'pagórek']),
  landforms.pick('Zagłębienie o zaokrąglonym kształcie to…', 'kotlina', ['dolina', 'równina', 'wzgórze']),
  landforms.pick('Teren płaski lub lekko falisty to…', 'równina', ['kotlina', 'dolina', 'pagórek']),
  landforms.pick('Wzniesienie ma 200 metrów wysokości. To…', 'wzgórze', ['góra', 'pagórek']),
  landforms.pick('Wzniesienie ma 30 metrów wysokości. To…', 'pagórek', ['góra', 'wzgórze']),
  landforms.pick('Wzniesienie ma 800 metrów wysokości. To…', 'góra', ['wzgórze', 'pagórek']),
  landforms.pick('Góry mają wysokość powyżej…', '300 metrów', ['50 metrów', '100 metrów', '1000 metrów']),
  ...landforms.classify('Jaka to forma terenu?', [
    ['góry', 'wypukła'],
    ['wzgórza', 'wypukła'],
    ['pagórki', 'wypukła'],
    ['doliny', 'wklęsła'],
    ['kotliny', 'wklęsła'],
    ['równiny', 'płaska'],
  ]),
  landforms.write('Formy terenu dzielimy na wypukłe, wklęsłe i ___.', ['płaskie']),
  landforms.write('Wzniesienie powyżej 300 metrów wysokości to ___.', ['góra', 'góry']),
  landforms.write('Wzniesienie od 50 do 300 metrów wysokości to ___.', ['wzgórze', 'wzgórza']),
  landforms.write('Wzniesienie do 50 metrów wysokości to ___.', ['pagórek', 'pagórki']),
  landforms.write('Zagłębienie o wydłużonym kształcie to ___.', ['dolina', 'doliny']),
  landforms.write('Zagłębienie o zaokrąglonym kształcie to ___.', ['kotlina', 'kotliny']),
  landforms.write('Teren płaski lub lekko falisty to ___.', ['równina', 'równiny']),
  landforms.write('Góry mają powyżej ___ metrów wysokości.', ['300'], 'Wpisz liczbę'),
  landforms.write('Pagórki mają do ___ metrów wysokości.', ['50'], 'Wpisz liczbę'),
  landforms.write('Góry, wzgórza i pagórki to formy ___.', ['wypukłe']),
  landforms.write('Doliny i kotliny to formy ___.', ['wklęsłe']),
];

const ROCK_QUESTIONS = [
  rocks.pick('Skały dzielimy na luźne, zwięzłe i…', 'lite', ['twarde', 'miękkie', 'sypkie']),
  rocks.pick('Składają się z odrębnych, niepołączonych ze sobą ziaren. To skały…', 'luźne', ['zwięzłe', 'lite']),
  rocks.pick('Suche są twarde, ale można je pokruszyć w dłoniach. Wilgotne stają się plastyczne. To skały…', 'zwięzłe', ['luźne', 'lite']),
  rocks.pick('Są twarde i nie można ich rozkruszyć w dłoniach. To skały…', 'lite', ['luźne', 'zwięzłe']),
  rocks.pick('Która skała po zmoczeniu staje się plastyczna?', 'glina', ['granit', 'piasek', 'węgiel']),
  rocks.pick('Której skały nie da się rozkruszyć w dłoniach?', 'granit', ['piasek', 'glina', 'less']),
  rocks.pick('Która skała składa się z osobnych ziaren?', 'żwir', ['wapień', 'glina', 'węgiel']),
  ...rocks.classify('Jaka to skała?', [
    ['piasek', 'luźna'],
    ['żwir', 'luźna'],
    ['glina', 'zwięzła'],
    ['less', 'zwięzła'],
    ['węgiel', 'lita'],
    ['granit', 'lita'],
    ['wapień', 'lita'],
  ]),
  rocks.write('Skały dzielimy na luźne, zwięzłe i ___.', ['lite']),
  rocks.write('Skały dzielimy na ___, zwięzłe i lite.', ['luźne']),
  rocks.write('Składają się z odrębnych, niepołączonych ziaren. To skały ___.', ['luźne']),
  rocks.write('Są twarde i nie można ich rozkruszyć w dłoniach. To skały ___.', ['lite']),
  rocks.write('Piasek i żwir to skały ___.', ['luźne']),
  rocks.write('Glina i less to skały ___.', ['zwięzłe']),
  rocks.write('Węgiel, granit i wapień to skały ___.', ['lite']),
  rocks.write('Skały zwięzłe, gdy są wilgotne, stają się ___.', ['plastyczne']),
];

const SOIL_QUESTIONS = [
  soil.pick('Gleba to naturalna warstwa przykrywająca…', 'skały na powierzchni Ziemi', ['dno mórz', 'korony drzew', 'chmury']),
  soil.pick('Co świadczy o dużej przydatności gleby do uprawy roślin?', 'gruby poziom próchniczny', ['cienki poziom próchniczny', 'jasna barwa', 'brak organizmów']),
  soil.pick('Co świadczy o dużej przydatności gleby do uprawy roślin?', 'ciemna barwa', ['jasna barwa', 'dużo kamieni', 'brak wody']),
  soil.pick('Co świadczy o dużej przydatności gleby do uprawy roślin?', 'struktura gruzełkowa', ['brak organizmów glebowych', 'jasna barwa', 'cienki poziom próchniczny']),
  soil.pick('Co świadczy o dużej przydatności gleby do uprawy roślin?', 'wiele organizmów glebowych', ['brak próchnicy', 'jasna barwa', 'dużo kamieni']),
  soil.pick('Ciemna barwa gleby oznacza, że gleba zawiera dużo…', 'próchnicy glebowej', ['piasku', 'kamieni', 'powietrza']),
  soil.pick('Przydatność gleby do uprawy roślin określamy na podstawie…', 'badań właściwości gleby', ['pogody', 'wysokości terenu', 'koloru nieba']),
  ...soil.classify('Jaki to składnik gleby?', [
    ['próchnica glebowa', 'nieożywiony'],
    ['okruchy skał', 'nieożywiony'],
    ['woda', 'nieożywiony'],
    ['powietrze', 'nieożywiony'],
    ['korzenie roślin', 'ożywiony'],
    ['bakterie', 'ożywiony'],
    ['grzyby', 'ożywiony'],
    ['zwierzęta', 'ożywiony'],
  ]),
  soil.write('Gleba to naturalna warstwa przykrywająca ___ na powierzchni Ziemi.', ['skały']),
  soil.write('Gleba zawiera składniki ożywione i ___.', ['nieożywione']),
  soil.write('Bakterie, grzyby i zwierzęta to składniki ___ gleby.', ['ożywione']),
  soil.write('Okruchy skał, woda i powietrze to składniki ___ gleby.', ['nieożywione']),
  soil.write('Ciemna gleba zawiera dużo ___ glebowej.', ['próchnicy']),
  soil.write('Dobra gleba ma gruby poziom ___.', ['próchniczny']),
  soil.write('Dobra gleba ma strukturę ___.', ['gruzełkową', 'gruzełkowata']),
  soil.write('Gleba dobra do uprawy roślin ma ___ barwę.', ['ciemną']),
];

export const NATURE_LAND_QUESTIONS = [...LANDFORM_QUESTIONS, ...ROCK_QUESTIONS, ...SOIL_QUESTIONS];
