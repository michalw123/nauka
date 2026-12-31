/**
 * Minuty grania za naukę (decyzja Michała z 31.12.2026) – osobny licznik, nie rusza monet.
 * Liczone z ukończonych rund w skarbonce (state.activity): { day, at, subjectId, topic, stage?, correct, total, activeSeconds? }.
 * Minuty z dnia przepadają o północy, więc każdy dzień liczy się sam.
 */
import { MISTAKES } from './build-session.js';
import { addDays, isWeekend } from './days.js';
import { RULES } from './reward-rules.js';

export const GAME_TIME_RULES = {
  gamePerStudy: 3, // 1 min aktywnej nauki = 3 min gry × mnożnik oceny
  repeatShare: 0.25, // część minut za powtórkę działu zaliczonego już tego dnia (patrz isRepeatRound)
  minStudyMinutes: 10, // mniej nauki w ciągu dnia = 0 min gry
  weekdayCapMinutes: 90,
  weekendCapMinutes: 120,
};

const SECONDS_IN_MINUTE = 60;
const LOWEST_GRADE = 1;
/** Najniższy procent na ocenę, od najwyższej; 6 tylko za komplet dobrych odpowiedzi. */
const GRADE_STEPS = [
  { grade: 5, minPercent: 90 },
  { grade: 4, minPercent: 75 },
  { grade: 3, minPercent: 60 },
  { grade: 2, minPercent: 50 },
];

/** Rundy spoza jednego działu (mieszanka, pełny test, „błędy”) – zawsze liczą się w całości. */
const NOT_SINGLE_TOPICS = ['mix', 'test', MISTAKES];

function percentOf(correct, total) {
  return total === 0 ? 0 : Math.round((correct / total) * 100);
}

/**
 * Czy runda jest powtórką działu zaliczonego (topicMinPercent) we wcześniejszych rundach tego samego dnia.
 * Inaczej niż w monetach etap I (wybieram) i etap II (wpisuję) liczą się osobno, żeby wpisywanie się opłacało.
 */
export function isRepeatRound(earlierRounds, { subjectId, topic, stage }) {
  if (!topic || NOT_SINGLE_TOPICS.includes(topic)) return false;
  return earlierRounds.some((entry) => entry.subjectId === subjectId && entry.topic === topic && entry.stage === stage
    && percentOf(entry.correct, entry.total) >= RULES.topicMinPercent);
}

/** Ocena szkolna rundy; correct bez odpowiedzi „na szybko”. Procent zaokrąglony tak jak na ekranie wyniku. */
export function gradeOf(correct, total) {
  if (total === 0) return LOWEST_GRADE;
  if (correct === total) return 6;
  const percent = percentOf(correct, total);
  return GRADE_STEPS.find((step) => percent >= step.minPercent)?.grade ?? LOWEST_GRADE;
}

function multiplierOf(grade) {
  if (grade >= 5) return 1;
  return grade === 4 ? 0.75 : 0.5;
}

function sum(numbers) {
  return numbers.reduce((total, number) => total + number, 0);
}

/**
 * Minuty grania za dzień 'RRRR-MM-DD' (rundy z innych dni są pomijane):
 * { activeMinutes, earnedMinutes, capMinutes, studyLeftToStart, studyLeftToCap, averageGrade, rounds: [{ grade, activeSeconds, isRepeat }] }.
 * studyLeftToStart: ile minut nauki brakuje do minimum; studyLeftToCap: ile do limitu, jeśli dalej będą oceny 5–6.
 * averageGrade: null, gdy nie było rund. Runda bez activeSeconds (sprzed zegara) = 0 min.
 */
export function gameTimeOf(activity, day, rules = GAME_TIME_RULES) {
  const entries = activity.filter((entry) => entry.day === day).sort((a, b) => a.at.localeCompare(b.at));
  const rounds = entries.map((entry, index) => ({
    grade: gradeOf(entry.correct, entry.total),
    activeSeconds: entry.activeSeconds ?? 0,
    isRepeat: isRepeatRound(entries.slice(0, index), entry),
  }));
  const capMinutes = isWeekend(day) ? rules.weekendCapMinutes : rules.weekdayCapMinutes;
  const studyMinutes = sum(rounds.map((round) => round.activeSeconds)) / SECONDS_IN_MINUTE;
  const gameSeconds = rounds.map((round) => round.activeSeconds * rules.gamePerStudy * multiplierOf(round.grade) * (round.isRepeat ? rules.repeatShare : 1));
  const gameMinutes = sum(gameSeconds) / SECONDS_IN_MINUTE;
  const hasMinimum = studyMinutes >= rules.minStudyMinutes;
  const studyLeftToStart = Math.ceil(Math.max(0, rules.minStudyMinutes - studyMinutes));
  return {
    activeMinutes: Math.floor(studyMinutes),
    earnedMinutes: hasMinimum ? Math.min(capMinutes, Math.floor(gameMinutes)) : 0,
    capMinutes,
    studyLeftToStart,
    studyLeftToCap: Math.max(studyLeftToStart, Math.ceil(Math.max(0, capMinutes - gameMinutes) / rules.gamePerStudy)),
    averageGrade: rounds.length === 0 ? null : sum(rounds.map((round) => round.grade)) / rounds.length,
    rounds,
  };
}

/** Ostatnie dni do tabelki rodzica, od dzisiaj wstecz: [{ day, ...gameTimeOf }]. */
export function gameTimeDays(activity, today, count) {
  return Array.from({ length: count }, (_, index) => addDays(today, -index))
    .map((day) => ({ day, ...gameTimeOf(activity, day) }));
}
