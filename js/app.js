import {
  MISTAKES,
  STAGE_PICK,
  buildMistakesSession,
  buildPracticeSession,
  buildTestSession,
  filterByStage,
  pickMistakes,
} from './logic/build-session.js';
import { dayKey } from './logic/days.js';
import { gradeOf, isRepeatRound } from './logic/game-time.js';
import { CHILDREN, RULES, roundTopicOf } from './logic/rewards.js';
import { loadRewards, recordRound, subjectCoins } from './logic/rewards-store.js';
import { syncChild } from './logic/rewards-sync.js';
import { loadSessions, saveSession } from './logic/session-store.js';
import { lastRoundByTopic, sessionsOfSubject, summarizeSessions } from './logic/stats.js';
import { showHome } from './ui/home-view.js';
import { showNotes } from './ui/notes-view.js';
import { showParent } from './ui/parent-view.js';
import { showQuiz } from './ui/quiz-view.js';
import { showResult } from './ui/result-view.js';
import { openRewards, roundRewardBox, walletBar } from './ui/rewards-view.js';
import { startStudyClock } from './ui/study-clock.js';
import { showSubjects } from './ui/subject-view.js';

const MILLISECONDS_IN_SECOND = 1000;

let root;
let storage;
let subjects;
let child = null;
let hubUrl = null;
let currentStage = STAGE_PICK;

/** Pasek skarbonki (tylko gdy aplikacja wie, czyja jest). */
function topBar(onBack) {
  return child ? walletBar(storage, child, () => openRewards(root, storage, child, onBack)) : null;
}

/** Wynik rundy do monet i oceny: odpowiedzi „na szybko” nie liczą się jako dobre. */
function countAnswers(session) {
  return {
    correct: session.answers.filter((answer) => answer.isCorrect && !answer.isFast).length,
    fast: session.answers.filter((answer) => answer.isFast).length,
    total: session.answers.length,
  };
}

/** Zapisuje ukończoną rundę w skarbonce (grade: ocena albo null, gdy dziecko nie ma minut grania); zwraca ramkę z monetami albo null. */
function rewardRound(subject, session, grade) {
  if (!child) return null;
  const isFullTest = session.answers.length >= session.plannedCount;
  const kind = session.mode === 'test' && isFullTest ? 'test' : 'practice';
  const round = {
    kind,
    ...countAnswers(session),
    label: subject.label,
    subjectId: subject.id,
    topic: roundTopicOf(session),
    topicCount: subject.topics.length,
    ...(grade === null ? {} : { activeSeconds: session.activeSeconds, grade, stage: session.stage }),
  };
  try {
    const result = recordRound(storage, child, round);
    syncChild(storage, child);
    return roundRewardBox(result);
  } catch (error) {
    // Np. pełna pamięć telefonu: wynik rundy i tak się pokaże, a błąd trafia do konsoli.
    globalThis.reportError?.(error);
    return null;
  }
}

function loadSubjectSessions(subject) {
  return sessionsOfSubject(loadSessions(storage), subject.id);
}

function pickQuestions(subject, mode, topic, stage, lastResults) {
  if (mode === 'test') return buildTestSession(subject.questions, subject.topics);
  if (topic === MISTAKES) return buildMistakesSession(subject.questions, lastResults);
  return buildPracticeSession(filterByStage(subject.questions, stage), topic, lastResults);
}

/** Czy to powtórka działu już dziś zaliczonego w tym etapie (mniej minut grania). Sprawdzać przed zapisaniem rundy. */
function isRepeatToday(subject, session) {
  const today = dayKey(new Date());
  const earlier = loadRewards(storage, child).activity.filter((entry) => entry.day === today);
  return isRepeatRound(earlier, { subjectId: subject.id, topic: roundTopicOf(session), stage: session.stage });
}

function finishSession(subject, session, questionsById, onAgain) {
  const { correct, total } = countAnswers(session);
  const grade = CHILDREN[child]?.hasGameTime ? gradeOf(correct, total) : null;
  const isRepeat = grade !== null && isRepeatToday(subject, session);
  showResult(root, {
    session,
    questionsById,
    grade,
    isRepeat,
    extra: rewardRound(subject, session, grade),
    onAgain,
    onHome: () => goHome(subject),
  });
}

function startSession(subject, mode, topic) {
  const { lastResults } = summarizeSessions(loadSubjectSessions(subject));
  const isStaged = mode === 'practice' && topic !== MISTAKES;
  const stage = isStaged ? currentStage : null;
  const questions = pickQuestions(subject, mode, topic, stage, lastResults);
  const questionsById = new Map(subject.questions.map((question) => [question.id, question]));
  const startedAtMs = Date.now();
  const session = {
    id: String(startedAtMs),
    subject: subject.id,
    mode,
    topic,
    stage,
    startedAt: new Date(startedAtMs).toISOString(),
    durationSeconds: 0,
    plannedCount: questions.length,
    answers: [],
  };
  const clock = CHILDREN[child]?.hasGameTime ? startStudyClock() : null;

  const handleAnswer = (question, given, isCorrect, hasUsedHint, elapsedMs) => {
    // Odpowiedź z wyboru kliknięta szybciej, niż da się przeczytać pytanie, nie liczy się do monet.
    const isFast = question.type === 'choice' && elapsedMs < RULES.fastAnswerMs;
    session.answers.push({ questionId: question.id, topic: question.topic, isCorrect, given, hasUsedHint, isFast });
    session.durationSeconds = Math.round((Date.now() - startedAtMs) / MILLISECONDS_IN_SECOND);
    if (clock) session.activeSeconds = clock.answer(isFast);
    saveSession(storage, session);
  };
  const handleFinish = () => {
    clock?.stop();
    finishSession(subject, session, questionsById, () => startSession(subject, mode, topic));
  };
  const handleQuit = () => {
    clock?.stop();
    goHome(subject);
  };

  showQuiz(root, {
    title: mode === 'test' ? 'Test' : 'Ćwiczenia',
    questions,
    hasFeedback: mode === 'practice',
    onAnswer: handleAnswer,
    onFinish: handleFinish,
    onQuit: handleQuit,
    clock: clock?.node,
  });
}

function goParent(subject) {
  const sessions = loadSubjectSessions(subject);
  showParent(root, {
    title: `Statystyki – ${subject.label}`,
    sessions,
    summary: summarizeSessions(sessions),
    topics: subject.topics,
    questionsById: new Map(subject.questions.map((question) => [question.id, question])),
    onHome: () => goHome(subject),
  });
}

function goHome(subject) {
  const sessions = loadSubjectSessions(subject);
  const summary = summarizeSessions(sessions);
  showHome(root, {
    subject,
    lastRounds: lastRoundByTopic(sessions),
    ...(child ? { coins: subjectCoins(storage, child, subject.id) } : {}),
    mistakeCount: pickMistakes(subject.questions, summary.lastResults).length,
    stage: currentStage,
    onStageChange: (stage) => {
      currentStage = stage;
      goHome(subject);
    },
    onPractice: (topic) => startSession(subject, 'practice', topic),
    onTest: () => startSession(subject, 'test', 'all'),
    onParent: () => goParent(subject),
    ...(subjects.length > 1 ? { onBack: goSubjects } : hubUrl ? { onBack: () => { window.location.href = hubUrl; } } : {}),
    ...(subject.notes ? { onNotes: () => showNotes(root, { notes: subject.notes, onHome: () => goHome(subject) }) } : {}),
  });
}

function goSubjects() {
  showSubjects(root, { subjects, onPick: goHome, topBar: topBar(goSubjects) });
}

/**
 * Uruchamia aplikację. Przy jednym przedmiocie pomija ekran wyboru przedmiotu.
 * Przedmiot może mieć notes (ściągę) – wtedy na ekranie startowym pojawia się do niej przycisk.
 * appChild ('natan' / 'oliwia'): czyja to aplikacja – wtedy działa skarbonka z monetami.
 * appHubUrl: adres strony dziecka z listą przedmiotów (przycisk powrotu przy jednym przedmiocie).
 */
export function startApp(appRoot, appStorage, appSubjects, appChild = null, appHubUrl = null) {
  root = appRoot;
  hubUrl = appHubUrl;
  child = appChild;
  storage = appStorage;
  subjects = appSubjects;
  if (subjects.length > 1) goSubjects();
  else goHome(subjects[0]);
  if (child) syncChild(storage, child);
}
