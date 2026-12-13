import { ALL_TOPICS, MISTAKES, STAGE_PICK, STAGE_WRITE } from '../logic/build-session.js';
import { RULES } from '../logic/rewards.js';
import { el, show } from './dom.js';

/**
 * result: wynik ostatniej ukończonej rundy ćwiczeń z tematu ({ correct, total }) albo brak;
 * isPassedToday: dział już dziś zaliczony do monet.
 */
function topicCard(topic, result, isPassedToday, onPractice) {
  const percent = result ? `${Math.round((result.correct / result.total) * 100)}%` : 'nowe';
  return el('button', { class: 'topic-card', onClick: () => onPractice(topic.id) }, [
    el('span', { class: 'topic-icon', text: topic.icon }),
    el('span', { class: 'topic-label', text: topic.label }),
    el('span', { class: result ? 'topic-score' : 'topic-score is-new', text: percent }),
    ...(isPassedToday ? [el('span', { class: 'topic-today', text: '✅ dziś' })] : []),
  ]);
}

/** Postęp rat przy przycisku testu, np. „🪙 Gotowy na sprawdzian: 1/2 × 30”. */
function testCoinsLine(test) {
  return el('p', { class: 'coins-line', text: `🪙 Gotowy na sprawdzian: ${test.done}/${test.steps} × ${test.coins}` });
}

function stageSwitch(stage, onStageChange) {
  const option = (value, text) => el('button', {
    class: value === stage ? 'stage is-active' : 'stage',
    'aria-pressed': String(value === stage),
    text,
    onClick: () => onStageChange(value),
  });
  return el('div', { class: 'stage-switch' }, [
    option(STAGE_PICK, 'Etap I – wybieram'),
    option(STAGE_WRITE, 'Etap II – wpisuję'),
  ]);
}

/**
 * Ekran startowy jednego przedmiotu.
 * props: { subject, lastRounds, mistakeCount, stage, onStageChange(stage),
 *          onPractice(topicId), onTest(), onParent(), onBack()?, onNotes()?, topBar?, coins? }
 * topBar: pasek skarbonki nad nagłówkiem.
 * coins: za co dziś są monety (patrz subjectCoins) – tylko w aplikacji dziecka.
 * onBack: powrót do listy przedmiotów; onNotes: otwiera ściągę – oba tylko, gdy podane.
 */
export function showHome(root, props) {
  const { subject, lastRounds, mistakeCount, stage, onStageChange, onPractice, onTest, onParent, onBack, onNotes, topBar, coins } = props;
  const isPassedToday = (topicId) => Boolean(coins && (coins.passed.isWhole || coins.passed.topics.has(topicId)));
  const mistakesButton = el('button', {
    class: 'button button-warn',
    text: `Powtórz moje błędy (${mistakeCount})`,
    onClick: () => onPractice(MISTAKES),
  });

  show(root, [
    ...(onBack ? [el('button', { class: 'link', text: '← Przedmioty', onClick: onBack })] : []),
    ...(topBar ? [topBar] : []),
    el('header', { class: 'hero' }, [
      el('h1', { text: `${subject.icon} ${subject.label}` }),
      el('p', { text: `${subject.description}. Poćwicz, a potem zrób test!` }),
    ]),
    el('section', { class: 'stack' }, [
      ...(onNotes ? [el('button', { class: 'button', text: '📖 Ściąga – zacznij od niej', onClick: onNotes })] : []),
      el('button', { class: 'button button-primary', text: '📝 Zrób test (20 pytań)', onClick: onTest }),
      ...(coins?.test ? [testCoinsLine(coins.test)] : []),
      ...(mistakeCount > 0 ? [mistakesButton] : []),
    ]),
    el('h2', { text: 'Ćwiczenia – wybierz etap i temat' }),
    ...(coins ? [el('p', { class: 'muted', text: `🪙 Każdy dział na ${RULES.topicMinPercent}% = kawałek dziennych ${RULES.dayMaxCoins} monet.` })] : []),
    stageSwitch(stage, onStageChange),
    el('section', { class: 'topic-grid' }, [
      ...subject.topics.map((topic) => topicCard(topic, lastRounds[topic.id], isPassedToday(topic.id), onPractice)),
      el('button', { class: 'topic-card', onClick: () => onPractice(ALL_TOPICS) }, [
        el('span', { class: 'topic-icon', text: '🎲' }),
        el('span', { class: 'topic-label', text: 'Wszystko po trochu' }),
      ]),
    ]),
    el('footer', {}, [
      el('button', { class: 'link', text: 'Dla rodzica: statystyki', onClick: onParent }),
    ]),
  ]);
}
