import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { gameTimeDays, gameTimeOf, gradeOf } from './game-time.js';

const THURSDAY = '2026-12-31';
const FRIDAY = '2027-01-01';
const SATURDAY = '2027-01-02';
const SUNDAY = '2027-01-03';
/** Dobre odpowiedzi na 20, które dają daną ocenę. */
const CORRECT_FOR_GRADE = { 6: 20, 5: 19, 4: 16, 3: 13, 2: 10, 1: 5 };

function round(day, minutes, grade) {
  return { day, correct: CORRECT_FOR_GRADE[grade], total: 20, activeSeconds: minutes * 60 };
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
    const half = { day: THURSDAY, correct: 13, total: 20, activeSeconds: 420 }; // 7 min × 3 × 0,5 = 10,5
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
