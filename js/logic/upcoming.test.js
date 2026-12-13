import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { splitByTestDate, testDayLabel } from './upcoming.js';

const sunday = new Date(2026, 11, 13, 10);
const subjects = [
  { id: 'old' },
  { id: 'thursday', testDate: '2026-12-17' },
  { id: 'monday', testDate: '2026-12-14' },
  { id: 'lastWeek', testDate: '2026-12-09' },
];

describe('upcoming tests', () => {
  it('lists coming tests from the nearest and moves the rest to past', () => {
    const { upcoming, past } = splitByTestDate(subjects, sunday);
    assert.deepEqual(upcoming.map((subject) => subject.id), ['monday', 'thursday']);
    assert.deepEqual(past.map((subject) => subject.id), ['old', 'lastWeek']);
  });

  it('keeps a test as coming on its day and moves it to past the day after', () => {
    assert.equal(splitByTestDate(subjects, new Date(2026, 11, 14, 20)).upcoming[0].id, 'monday');
    assert.deepEqual(splitByTestDate(subjects, new Date(2026, 11, 15, 7)).upcoming.map((subject) => subject.id), ['thursday']);
  });

  it('names the day in words for the coming week', () => {
    assert.equal(testDayLabel('2026-12-13', sunday), 'dzisiaj · 13.12');
    assert.equal(testDayLabel('2026-12-14', sunday), 'jutro · 14.12');
    assert.equal(testDayLabel('2026-12-17', sunday), 'w czwartek · 17.12');
    assert.equal(testDayLabel('2026-12-15', sunday), 'we wtorek · 15.12');
    assert.equal(testDayLabel('2027-01-08', sunday), '8.01');
  });
});
