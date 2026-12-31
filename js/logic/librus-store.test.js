import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';

import { parseCalendarFile } from './librus-calendar.js';
import { childCalendar, saveLibrusFile } from './librus-store.js';
import { loadWallet, recordRound } from './rewards-store.js';

const FIXTURE = parseCalendarFile(JSON.parse(readFileSync(new URL('../../tests/fixtures/kalendarz.json', import.meta.url), 'utf8')));
const today = new Date(2026, 11, 14, 12);

function makeStorage() {
  const values = new Map();
  return { getItem: (key) => values.get(key) ?? null, setItem: (key, value) => values.set(key, value) };
}

function storageWithFile(file = FIXTURE) {
  const storage = makeStorage();
  saveLibrusFile(storage, file);
  return storage;
}

const testDateOf = (calendar, id) => calendar.find((entry) => entry.id === id).testDate;

describe('child calendar with librus', () => {
  it('works on calendar.js alone when nothing was downloaded', () => {
    const { calendar, notices } = childCalendar(makeStorage(), 'oliwia', today);
    assert.equal(testDateOf(calendar, 'percent'), '2026-12-17');
    assert.deepEqual(notices, []);
  });

  it('matches real app subjects to librus entries of both children', () => {
    const oliwia = childCalendar(storageWithFile(), 'oliwia', today);
    assert.equal(testDateOf(oliwia.calendar, 'percent'), '2026-12-16');
    assert.equal(testDateOf(oliwia.calendar, 'chem-hydrocarbons'), '2026-12-15');
    assert.deepEqual(oliwia.notices.map((notice) => notice.status), ['missing']);

    const natan = childCalendar(storageWithFile(), 'natan', today);
    assert.equal(testDateOf(natan.calendar, 'muldiv'), '2026-12-17');
    assert.deepEqual(natan.notices.map((notice) => [notice.subject, notice.status]), [['Język angielski', 'missing'], ['Plastyka', 'deadline']]);
  });

  it('falls back to calendar.js after the file disappears', () => {
    const storage = storageWithFile();
    saveLibrusFile(storage, null);
    assert.equal(testDateOf(childCalendar(storage, 'oliwia', today).calendar, 'percent'), '2026-12-17');
  });
});

describe('coins with the librus calendar', () => {
  it('makes every test with an app subject worth 60 and a test without one worth nothing', () => {
    const tests = loadWallet(storageWithFile(), 'oliwia', today).tests;
    assert.deepEqual(tests.map((test) => [test.id, test.testDate, test.share]), [
      ['chem-hydrocarbons', '2026-12-15', 60],
      ['percent', '2026-12-16', 60],
      ['percent', '2026-12-18', 60],
      ['english-unit11', '2026-12-21', 60],
      ['bio-evolution', '2027-01-12', 60],
      ['chem-alkanes', '2027-01-19', 60],
    ]);
  });

  it('gives coins only for learning to the upcoming tests', () => {
    const storage = storageWithFile();
    const round = (subjectId) => recordRound(storage, 'oliwia', { kind: 'practice', correct: 10, total: 10, label: 'x', subjectId }, today);
    assert.equal(round('angles').round.reason, 'focus');
    assert.equal(round('percent').round.counts, true);
  });

  it('does not let a test without an app subject block coins for other subjects', () => {
    const afterTests = new Date(2026, 11, 19, 12);
    const result = recordRound(storageWithFile(), 'oliwia', { kind: 'practice', correct: 10, total: 10, label: 'x', subjectId: 'english-unit11' }, afterTests);
    assert.equal(result.round.counts, true);
  });
});
