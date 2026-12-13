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
  it('makes every matched quiz or test a separate test of the subject and shows the nearest date', () => {
    const { calendar } = applyLibrus(CALENDAR, parseCalendarFile(FIXTURE).children.oliwia, today);
    const percent = calendar.find((item) => item.id === 'percent');
    assert.equal(percent.testDate, '2026-12-16');
    assert.deepEqual(percent.tests.map((test) => test.testDate), ['2026-12-16', '2026-12-18']);
    assert.equal(calendar.find((item) => item.id === 'chem').testDate, '2026-12-15');
    assert.equal(calendar.find((item) => item.id === 'angles').testDate, undefined);
  });

  it('lists a test with no app subject and an other kind of entry as notices', () => {
    const other = entry({ date: '2026-12-17', kind: 'inne', kindLabel: 'Inne', subject: 'Matematyka', scope: 'procenty – konkurs' });
    const { notices } = applyLibrus(CALENDAR, [...parseCalendarFile(FIXTURE).children.oliwia, other], today);
    assert.deepEqual(notices.map((notice) => [notice.date, notice.status, notice.subjectId ?? null]), [
      ['2026-12-17', 'practice', 'percent'],
      ['2026-12-19', 'missing', null],
    ]);
  });

  it('knows a test is in the app from the later of adding it and first seeing the entry', () => {
    const calendar = [{ ...CALENDAR[0], addedOn: '2026-12-10' }];
    const seen = (seenOn) => applyLibrus(calendar, [entry({ date: '2026-12-18', kind: 'kartkowka', subject: 'Matematyka', scope: 'procenty', seenOn })], today);
    assert.equal(seen('2026-12-17').calendar[0].tests[0].availableOn, '2026-12-17');
    assert.equal(seen('2026-12-05').calendar[0].tests[0].availableOn, '2026-12-10');
  });

  it('prefers the day the script first saw the entry in Librus over the day this phone saw it', () => {
    const calendar = [{ ...CALENDAR[0], addedOn: '2026-12-10' }];
    const quiz = (props) => applyLibrus(calendar, [entry({ date: '2026-12-18', kind: 'kartkowka', subject: 'Matematyka', scope: 'procenty', ...props })], today);
    assert.equal(quiz({ firstSeen: '2026-12-17', seenOn: '2026-12-11' }).calendar[0].tests[0].availableOn, '2026-12-17');
    assert.equal(quiz({ firstSeen: '2026-12-11', seenOn: '2026-12-17' }).calendar[0].tests[0].availableOn, '2026-12-11');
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
