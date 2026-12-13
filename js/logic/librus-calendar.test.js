import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';

import { applyLibrus, parseCalendarFile } from './librus-calendar.js';

const FIXTURE = JSON.parse(readFileSync(new URL('../../tests/fixtures/kalendarz.json', import.meta.url), 'utf8'));
const today = new Date(2026, 11, 14, 12);

const CALENDAR = [
  { id: 'percent', page: 'matematyka-procenty', label: 'Procenty', testDate: '2026-12-17', librus: { subject: 'Matematyka', keywords: ['procent'] } },
  { id: 'chem', page: 'chemia', label: 'Chemia', librus: { subject: 'Chemia', keywords: ['węglowodor'] } },
  { id: 'angles', page: 'katy', label: 'Kąty' },
];

const entry = (props) => ({ id: `lb-${props.date}-${props.kind}`, kindLabel: '', lesson: null, scope: '', ...props });

describe('librus calendar file', () => {
  it('keeps valid entries of a version 1 file and drops malformed ones', () => {
    const file = parseCalendarFile(FIXTURE);
    assert.equal(file.updatedAt, '2026-12-13T16:05:00+01:00');
    assert.equal(file.children.natan.length, 4);
    assert.equal(file.children.oliwia.length, 4);
  });

  it('ignores a newer version and data that is not a calendar file', () => {
    assert.equal(parseCalendarFile({ ...FIXTURE, version: 2 }), null);
    assert.equal(parseCalendarFile({ version: 1 }), null);
    assert.equal(parseCalendarFile(null), null);
  });
});

describe('applying librus to the app calendar', () => {
  it('moves the test date of a matched subject and counts a new test only from a coin kind', () => {
    const { calendar } = applyLibrus(CALENDAR, parseCalendarFile(FIXTURE).children.oliwia, today);
    assert.equal(calendar.find((item) => item.id === 'percent').testDate, '2026-12-18');
    assert.equal(calendar.find((item) => item.id === 'chem').testDate, '2026-12-15');
    assert.equal(calendar.find((item) => item.id === 'angles').testDate, undefined);
  });

  it('lists a quiz to practice and a test with no app subject as notices', () => {
    const { notices } = applyLibrus(CALENDAR, parseCalendarFile(FIXTURE).children.oliwia, today);
    assert.deepEqual(notices.map((notice) => [notice.date, notice.status, notice.subjectId ?? null]), [
      ['2026-12-16', 'practice', 'percent'],
      ['2026-12-19', 'missing', null],
    ]);
    assert.equal(notices[0].kindLabel, 'Kartkówka');
  });

  it('shows homework as a deadline and skips entries from before today', () => {
    const entries = [
      entry({ date: '2026-12-18', kind: 'praca', subject: 'Matematyka', scope: 'procenty – plakat' }),
      entry({ date: '2026-12-10', kind: 'kartkowka', subject: 'Historia' }),
    ];
    const { calendar, notices } = applyLibrus(CALENDAR, entries, today);
    assert.deepEqual(notices.map((notice) => notice.status), ['deadline']);
    assert.equal(calendar[0].testDate, '2026-12-17');
  });

  it('takes the nearest coming test of a subject, otherwise the latest past one', () => {
    const tests = [
      entry({ date: '2026-12-08', kind: 'sprawdzian', subject: 'Matematyka', scope: 'Procenty 1' }),
      entry({ date: '2026-12-21', kind: 'sprawdzian', subject: 'matematyka', scope: 'PROCENTY 2' }),
    ];
    assert.equal(applyLibrus(CALENDAR, tests, today).calendar[0].testDate, '2026-12-21');
    assert.equal(applyLibrus(CALENDAR, tests, new Date(2026, 11, 22)).calendar[0].testDate, '2026-12-21');
    assert.equal(applyLibrus(CALENDAR, tests.slice(0, 1), today).calendar[0].testDate, '2026-12-08');
  });

  it('treats an underscore in the scope as a space', () => {
    const calendar = [{ id: 'percent', label: 'Procenty', librus: { subject: 'Matematyka', keywords: ['egzaminu procenty'] } }];
    const live = entry({ date: '2026-12-17', kind: 'test', subject: 'Matematyka', scope: 'Powtórzenie do egzaminu_procenty' });
    assert.equal(applyLibrus(calendar, [live], today).calendar[0].testDate, '2026-12-17');
  });

  it('does not match a subject when no keyword is in the scope', () => {
    const { calendar, notices } = applyLibrus(CALENDAR, [entry({ date: '2026-12-16', kind: 'test', subject: 'Matematyka', scope: 'Ułamki' })], today);
    assert.equal(calendar[0].testDate, '2026-12-17');
    assert.equal(notices[0].status, 'missing');
  });
});
