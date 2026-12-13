/**
 * Test akceptacyjny nowych zasad monet: przykład z wymiany z Hermesem
 * (do-vscode\2026-12-13 nowe zasady monet.md) – Natan, tydzień pon 14.12 – ndz 20.12.
 */
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { applyLibrus } from './librus-calendar.js';
import { loadRewards, recordRound } from './rewards-store.js';
import { computeEarnings, walletOf } from './rewards.js';

function makeStorage() {
  const values = new Map();
  return { getItem: (key) => values.get(key) ?? null, setItem: (key, value) => values.set(key, value) };
}

function at(day, hour) {
  const [year, month, date] = day.split('-').map(Number);
  return new Date(year, month - 1, date, hour);
}

const APP_SUBJECTS = [
  { id: 'math', label: 'Matematyka – ułamki', addedOn: '2026-12-07', librus: { subject: 'Matematyka', keywords: ['ułamki'] } },
  { id: 'english', label: 'Angielski – Unit 4', addedOn: '2026-12-07', librus: { subject: 'Język angielski', keywords: ['unit 4'] } },
  { id: 'nature', label: 'Przyroda' },
];

const librusEntry = (props) => ({ id: `lb-${props.date}`, kindLabel: '', lesson: null, seenOn: '2026-12-07', ...props });

// Kartkówka z matematyki śr 16.12 i sprawdzian z angielskiego pt 18.12, oba z testem w apce od tygodnia.
const WEEK = applyLibrus(APP_SUBJECTS, [
  librusEntry({ date: '2026-12-16', kind: 'kartkowka', subject: 'Matematyka', scope: 'Ułamki zwykłe' }),
  librusEntry({ date: '2026-12-18', kind: 'sprawdzian', subject: 'Język angielski', scope: 'Unit 4' }),
], at('2026-12-14', 7)).calendar;

const practice = (subjectId, correct, total) => ({ kind: 'practice', correct, total, label: subjectId, subjectId });
// 92% z tabeli nie wychodzi przy 20 pytaniach – 19/20 (95%) daje to samo: test na co najmniej 90%.
const fullTest = (subjectId, correct) => ({ kind: 'test', correct, total: 20, label: subjectId, subjectId });

const ROWS = [
  ['pon: ćwiczenia matma, 8 pytań, 75%', at('2026-12-14', 16), practice('math', 6, 8), 20],
  ['pon: przyroda bez testu, 10 pytań, 100% – skupienie', at('2026-12-14', 17), practice('nature', 10, 10), 0],
  ['wt: test matma 92% – limit dnia i rata 1/2', at('2026-12-15', 16), fullTest('math', 19), 25 + 30],
  ['śr rano: test matma 95% – rata 2/2', at('2026-12-16', 7), fullTest('math', 19), 25 + 30],
  ['czw: test angielski 85% – bez raty', at('2026-12-17', 16), fullTest('english', 17), 25],
  ['czw: drugi test angielski 90% – limit dnia wyczerpany, rata 1/2', at('2026-12-17', 18), fullTest('english', 18), 30],
  ['pt rano: test angielski 95% – rata 2/2', at('2026-12-18', 7), fullTest('english', 19), 25 + 30],
  ['sob: przyroda 90% – zostało 5 do limitu tygodnia', at('2026-12-19', 11), practice('nature', 9, 10), 5],
];

describe('acceptance: new coin rules, Natan 14–20.12', () => {
  it('pays every row of the example exactly as in the table', () => {
    const storage = makeStorage();
    for (const [row, time, round, coins] of ROWS) {
      assert.equal(recordRound(storage, 'natan', round, time, WEEK).gained, coins, row);
    }
  });

  it('ends the week with 125 for learning, 120 for tests, 245 in total', () => {
    const storage = makeStorage();
    for (const [, time, round] of ROWS) recordRound(storage, 'natan', round, time, WEEK);
    const state = loadRewards(storage, 'natan', WEEK);
    const sumOf = (kind) => computeEarnings(state).filter((entry) => entry.kind === kind).reduce((total, entry) => total + entry.coins, 0);
    assert.deepEqual([sumOf('day'), sumOf('test')], [125, 120]);
    assert.equal(walletOf(state, at('2026-12-20', 12), WEEK).balance, 245);
  });

  it('pays nothing for a round of 10 questions with 60%', () => {
    const result = recordRound(makeStorage(), 'natan', practice('math', 6, 10), at('2026-12-14', 16), WEEK);
    assert.deepEqual([result.gained, result.round.reason], [0, 'accuracy']);
  });

  it('gives no part for a 95% English test on 10.12, before its 7-day window', () => {
    const storage = makeStorage();
    recordRound(storage, 'natan', fullTest('english', 19), at('2026-12-10', 16), WEEK);
    assert.deepEqual(loadRewards(storage, 'natan', WEEK).awards, []);
  });

  it('gives both parts on one day when the quiz reached the app less than 2 days before it', () => {
    const late = applyLibrus(APP_SUBJECTS, [
      librusEntry({ date: '2026-12-18', kind: 'kartkowka', subject: 'Matematyka', scope: 'Ułamki dziesiętne', seenOn: '2026-12-17' }),
    ], at('2026-12-17', 7)).calendar;
    const storage = makeStorage();
    recordRound(storage, 'natan', fullTest('math', 19), at('2026-12-17', 16), late);
    const second = recordRound(storage, 'natan', fullTest('math', 18), at('2026-12-17', 18), late);
    assert.equal(second.gained, 30);
    assert.deepEqual(loadRewards(storage, 'natan', late).awards.map((award) => [award.day, award.step, award.coins]), [['2026-12-17', 0, 30], ['2026-12-17', 1, 30]]);
  });

  it('shows a test without an app test as “brak testu” and pays nothing for it', () => {
    const { calendar, notices } = applyLibrus(APP_SUBJECTS, [
      librusEntry({ date: '2026-12-17', kind: 'sprawdzian', subject: 'Historia', scope: 'Średniowiecze' }),
    ], at('2026-12-14', 7));
    assert.deepEqual(notices.map((notice) => [notice.subject, notice.status]), [['Historia', 'missing']]);
    assert.deepEqual(walletOf({ ...loadRewards(makeStorage(), 'natan', calendar) }, at('2026-12-14', 7), calendar).tests, []);
  });

  it('keeps every coin earned under the old rules', () => {
    const storage = makeStorage();
    const oldWeek = [{ id: 'math', label: 'Matematyka', testDate: '2026-12-16' }];
    for (const day of ['2026-12-07', '2026-12-08', '2026-12-09', '2026-12-10', '2026-12-11', '2026-12-12']) {
      recordRound(storage, 'natan', practice('math', 10, 10), at(day, 16), oldWeek);
    }
    const oldPart = { at: at('2026-12-12', 18).toISOString(), day: '2026-12-12', subjectId: 'math', step: 0, coins: 63, label: 'Matematyka' };
    const saved = loadRewards(storage, 'natan', oldWeek);
    storage.setItem('skarbonka-natan', JSON.stringify({ ...saved, awards: [oldPart] }));
    assert.equal(walletOf(loadRewards(storage, 'natan', oldWeek), at('2026-12-13', 12), oldWeek).balance, 5 * 25 + 63, 'old days and the old part stay');
    const next = recordRound(storage, 'natan', fullTest('math', 19), at('2026-12-14', 16), oldWeek);
    assert.equal(next.wallet.balance, 5 * 25 + 63 + 25 + 30, 'new rules only add: learning and the second part at 30');
  });
});
