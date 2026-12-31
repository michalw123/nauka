import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { gameTimeDays, gameTimeOf, gradeOf, isRepeatRound } from './game-time.js';

const THURSDAY = '2026-12-31';
const FRIDAY = '2027-01-01';
const SATURDAY = '2027-01-02';
const SUNDAY = '2027-01-03';
/** Dobre odpowiedzi na 20, które dają daną ocenę. */
const CORRECT_FOR_GRADE = { 6: 20, 5: 19, 4: 16, 3: 13, 2: 10, 1: 5 };

function round(day, minutes, grade) {
  return { day, at: `${day}T15:00:00.000Z`, correct: CORRECT_FOR_GRADE[grade], total: 20, activeSeconds: minutes * 60 };
}

describe('gradeOf', () => {
  it('gives school grades at the agreed limits', () => {
    const grades = [100, 99, 90, 89, 75, 74, 60, 59, 50, 49, 0].map((correct) => gradeOf(correct, 100));
    assert.deepEqual(grades, [6, 5, 5, 4, 4, 3, 3, 2, 2, 1, 1]);
  });

  it('gives 6 only for all answers correct and 1 for an empty round', () => {
    assert.equal(gradeOf(299, 300), 5);
    assert.equal(gradeOf(0, 0), 1);
  });
});

describe('gameTimeOf', () => {
  it('gives 90 minutes for 30 minutes with grade 5', () => {
    const result = gameTimeOf([round(THURSDAY, 30, 5)], THURSDAY);
    assert.deepEqual([result.activeMinutes, result.earnedMinutes, result.capMinutes, result.studyLeftToCap], [30, 90, 90, 0]);
  });

  it('gives 37 minutes for 25 minutes with grade 3', () => {
    assert.equal(gameTimeOf([round(THURSDAY, 25, 3)], THURSDAY).earnedMinutes, 37);
  });

  it('gives nothing for 8 minutes, even with grade 6', () => {
    const result = gameTimeOf([round(THURSDAY, 8, 6)], THURSDAY);
    assert.deepEqual([result.activeMinutes, result.earnedMinutes, result.studyLeftToStart], [8, 0, 2]);
  });

  it('counts the minimum from all rounds of the day and starts exactly at 10 minutes', () => {
    assert.equal(gameTimeOf([round(THURSDAY, 5, 6), round(THURSDAY, 5, 4)], THURSDAY).earnedMinutes, 26);
  });

  it('rounds down once, after adding the rounds', () => {
    const half = { day: THURSDAY, at: `${THURSDAY}T15:00:00.000Z`, correct: 13, total: 20, activeSeconds: 420 }; // 7 min × 3 × 0,5 = 10,5
    assert.equal(gameTimeOf([half, half], THURSDAY).earnedMinutes, 21);
  });

  it('caps school days at 90 and weekend days at 120 minutes', () => {
    const earned = [FRIDAY, SATURDAY, SUNDAY].map((day) => gameTimeOf([round(day, 60, 6)], day).earnedMinutes);
    assert.deepEqual(earned, [90, 120, 120]);
  });

  it('does not carry minutes over midnight', () => {
    const activity = [round(THURSDAY, 60, 6), round(FRIDAY, 10, 5)];
    assert.equal(gameTimeOf(activity, FRIDAY).earnedMinutes, 30);
    assert.equal(gameTimeOf(activity, SATURDAY).earnedMinutes, 0);
  });

  it('counts a round without activeSeconds as 0 minutes', () => {
    const { activeSeconds, ...oldRound } = round(THURSDAY, 30, 5);
    const result = gameTimeOf([oldRound], THURSDAY);
    assert.deepEqual([activeSeconds, result.activeMinutes, result.earnedMinutes, result.averageGrade], [1800, 0, 0, 5]);
  });

  it('says how much study is left to the limit', () => {
    assert.equal(gameTimeOf([round(THURSDAY, 17, 5)], THURSDAY).studyLeftToCap, 13);
    assert.equal(gameTimeOf([], THURSDAY).studyLeftToCap, 30);
  });
});

/** Kolejne rundy dnia co 5 minut: [dział, minuty, dobre, wszystkie]. */
function dayOfRounds(day, rounds) {
  return rounds.map(([topic, minutes, correct, total = 10], index) => ({
    day, at: `${day}T15:${String(index * 5).padStart(2, '0')}:00.000Z`, subjectId: 'muldiv', topic, correct, total, activeSeconds: minutes * 60,
  }));
}

describe('repeating a topic passed today', () => {
  const MIXED_DAY = [['mul', 5, 10], ['div', 5, 6], ['div', 5, 7], ['div', 5, 9], ['test', 10, 19, 20]];
  const earned = (rounds, day = THURSDAY) => gameTimeOf(dayOfRounds(day, rounds), day).earnedMinutes;

  it('gives 33 minutes for six perfect 5-minute rounds of the same topic', () => {
    assert.equal(earned(Array.from({ length: 6 }, () => ['mul', 5, 10])), 33);
  });

  it('counts rounds in full until the topic is passed: 75 minutes', () => {
    assert.equal(earned(MIXED_DAY), 75);
  });

  it('adds only a quarter for repeats after passing: 82 minutes', () => {
    assert.equal(earned([...MIXED_DAY, ['div', 5, 10], ['div', 5, 10]]), 82);
  });

  it('counts the first round in full when the topic was passed yesterday', () => {
    const activity = [...dayOfRounds(THURSDAY, [['mul', 10, 10]]), ...dayOfRounds(FRIDAY, [['mul', 10, 10]])];
    assert.equal(gameTimeOf(activity, FRIDAY).earnedMinutes, 30);
  });

  it('always counts tests, mixed rounds and mistakes in full', () => {
    for (const topic of ['test', 'mix', 'mistakes']) assert.equal(earned([[topic, 5, 10], [topic, 5, 10]]), 30, topic);
  });

  it('counts the 10-minute minimum from the full time', () => {
    const result = gameTimeOf(dayOfRounds(THURSDAY, [['mul', 5, 10], ['mul', 5, 10]]), THURSDAY);
    assert.deepEqual([result.activeMinutes, result.earnedMinutes], [10, 18]);
  });

  it('uses the order of rounds in time, not in the list', () => {
    const activity = dayOfRounds(THURSDAY, [['mul', 20, 6], ['mul', 4, 10]]);
    assert.equal(gameTimeOf([...activity].reverse(), THURSDAY).earnedMinutes, 42);
  });

  it('counts writing in full after passing the topic by picking, then a quarter for repeats of each stage', () => {
    const stages = ['pick', 'write', 'write', 'pick'];
    const activity = dayOfRounds(THURSDAY, stages.map(() => ['mul', 5, 10])).map((entry, index) => ({ ...entry, stage: stages[index] }));
    const result = gameTimeOf(activity, THURSDAY);
    assert.deepEqual(result.rounds.map((item) => item.isRepeat), [false, false, true, true]);
    assert.equal(result.earnedMinutes, 37); // 15 + 15 + 3,75 + 3,75
  });

  it('passes a topic from 80% and only in its own subject', () => {
    const earlier = dayOfRounds(THURSDAY, [['mul', 5, 8], ['div', 5, 7]]);
    assert.equal(isRepeatRound(earlier, { subjectId: 'muldiv', topic: 'mul' }), true);
    assert.equal(isRepeatRound(earlier, { subjectId: 'muldiv', topic: 'div' }), false);
    assert.equal(isRepeatRound(earlier, { subjectId: 'math', topic: 'mul' }), false);
  });
});

describe('gameTimeDays', () => {
  it('lists the last days from today, also days without study', () => {
    const days = gameTimeDays([round(THURSDAY, 20, 5), round(SATURDAY, 10, 4), round(SATURDAY, 10, 5)], SATURDAY, 3);
    assert.deepEqual(days.map((item) => [item.day, item.activeMinutes, item.averageGrade, item.earnedMinutes]), [
      [SATURDAY, 20, 4.5, 52],
      [FRIDAY, 0, null, 0],
      [THURSDAY, 20, 5, 60],
    ]);
  });
});
