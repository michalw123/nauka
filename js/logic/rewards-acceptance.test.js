/**
 * Test akceptacyjny zasad monet: przykład z wymiany z Hermesem
 * (do-vscode\2026-12-13 nowe zasady monet v2.md, z pulami) – Natan, tydzień pon 14.12 – ndz 20.12.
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

// Każdy przedmiot ma 5 działów – 1 dział = 5 monet.
const APP_SUBJECTS = [
  { id: 'math', label: 'Matematyka – ułamki', addedOn: '2026-12-07', topicCount: 5, librus: { subject: 'Matematyka', keywords: ['ułamki'] } },
  { id: 'english', label: 'Angielski – Unit 4', addedOn: '2026-12-07', topicCount: 5, librus: { subject: 'Język angielski', keywords: ['unit 4'] } },
  { id: 'nature', label: 'Przyroda', topicCount: 5 },
];

const librusEntry = (props) => ({ id: `lb-${props.date}-${props.subject}`, kindLabel: '', lesson: null, seenOn: '2026-12-07', ...props });

// Kartkówka z matematyki śr 16.12 i sprawdzian z angielskiego pt 18.12, oba z testem w apce od tygodnia.
const WEEK = applyLibrus(APP_SUBJECTS, [
  librusEntry({ date: '2026-12-16', kind: 'kartkowka', subject: 'Matematyka', scope: 'Ułamki zwykłe' }),
  librusEntry({ date: '2026-12-18', kind: 'sprawdzian', subject: 'Język angielski', scope: 'Unit 4' }),
], at('2026-12-14', 7)).calendar;

const round = (subjectId, topic, correct, total, kind = 'practice') => ({ kind, correct, total, label: subjectId, subjectId, topic, topicCount: 5 });
// 92% z tabeli nie wychodzi przy 20 pytaniach – 19/20 (95%) daje to samo: test na co najmniej 90%.
const fullTest = (subjectId, correct) => round(subjectId, 'test', correct, 20, 'test');

/** Wiersz tabeli: [opis, rundy [czas, runda], ile razem]. */
const ROWS = [
  ['pon: matma dział 1 (85%), dział 2 (90%), dział 3 (75%)', [
    [at('2026-12-14', 15), round('math', 'm1', 17, 20)],
    [at('2026-12-14', 16), round('math', 'm2', 9, 10)],
    [at('2026-12-14', 17), round('math', 'm3', 15, 20)],
  ], 10],
  ['pon: przyroda mieszanka 100% – skupienie', [[at('2026-12-14', 18), round('nature', 'mix', 10, 10)]], 0],
  ['wt: test matma 92% – całość i rata 1/2', [[at('2026-12-15', 16), fullTest('math', 19)]], 25 + 30],
  ['śr rano: test matma 95% – rata 2/2', [[at('2026-12-16', 7), fullTest('math', 19)]], 25 + 30],
  ['czw: angielski dział 1 (80%) i ten sam dział jeszcze raz (100%)', [
    [at('2026-12-17', 14), round('english', 'e1', 8, 10)],
    [at('2026-12-17', 15), round('english', 'e1', 10, 10)],
  ], 5],
  ['czw: test angielski 85% – do limitu dnia', [[at('2026-12-17', 16), fullTest('english', 17)]], 20],
  ['czw: drugi test angielski 90% – limit dnia, rata 1/2', [[at('2026-12-17', 18), fullTest('english', 18)]], 30],
  ['pt rano: test angielski 95% – rata 2/2', [[at('2026-12-18', 7), fullTest('english', 19)]], 25 + 30],
  ['sob: przyroda mieszanka 90% – pula ogólna', [[at('2026-12-19', 11), round('nature', 'mix', 9, 10)]], 25],
];

function playWeek(storage) {
  return ROWS.map(([, rounds]) => rounds.reduce((total, [time, item]) => total + recordRound(storage, 'natan', item, time, WEEK).gained, 0));
}

const sumOf = (earnings, pick) => earnings.filter(pick).reduce((total, entry) => total + entry.coins, 0);

describe('acceptance: coin rules v2 with pools, Natan 14–20.12', () => {
  it('pays every row of the example exactly as in the table', () => {
    const gained = playWeek(makeStorage());
    ROWS.forEach(([row, , coins], index) => assert.equal(gained[index], coins, row));
  });

  it('ends the week with 135 for learning (math 60, English 50, general 25), 120 for tests, 255 in total', () => {
    const storage = makeStorage();
    playWeek(storage);
    const state = loadRewards(storage, 'natan', WEEK);
    const earnings = computeEarnings(state);
    const learning = (pool) => sumOf(earnings, (entry) => entry.kind === 'day' && entry.pool === pool);
    assert.deepEqual([learning('test:math'), learning('test:english'), learning('general')], [60, 50, 25]);
    assert.equal(sumOf(earnings, (entry) => entry.kind === 'test'), 120);
    assert.equal(walletOf(state, at('2026-12-20', 12), WEEK).balance, 255);
  });

  it('pays two pools on one day: math test and English mixed round give 25 + 25 and a math part', () => {
    const storage = makeStorage();
    const first = recordRound(storage, 'natan', fullTest('math', 19), at('2026-12-15', 16), WEEK);
    const second = recordRound(storage, 'natan', round('english', 'mix', 17, 20), at('2026-12-15', 17), WEEK);
    assert.deepEqual([first.gained, second.gained], [25 + 30, 25]);
    assert.equal(second.wallet.dayMax, 50);
  });

  it('caps one test pool at 125 a week: six days of 25, the sixth gives nothing', () => {
    const sundayTest = [{ id: 'math', label: 'Matematyka', testDate: '2026-12-20', topicCount: 5 }];
    const storage = makeStorage();
    const days = ['2026-12-14', '2026-12-15', '2026-12-16', '2026-12-17', '2026-12-18', '2026-12-19'];
    const gained = days.map((day) => recordRound(storage, 'natan', round('math', 'mix', 10, 10), at(day, 16), sundayTest).gained);
    assert.deepEqual(gained, [25, 25, 25, 25, 25, 0]);
  });

  it('pays nothing for a topic at 79% or a mixed round at 78%', () => {
    const storage = makeStorage();
    assert.equal(recordRound(storage, 'natan', round('math', 'm1', 79, 100), at('2026-12-14', 16), WEEK).gained, 0);
    assert.equal(recordRound(storage, 'natan', round('math', 'mix', 39, 50), at('2026-12-14', 17), WEEK).gained, 0);
  });

  it('pays 15 for three of five chemistry topics', () => {
    const storage = makeStorage();
    const gained = ['ch-organic', 'ch-fuels', 'ch-distill']
      .map((topic, index) => recordRound(storage, 'oliwia', { ...round('chem', topic, 9, 10), topicCount: 5 }, at('2026-12-21', 10 + index), []).gained);
    assert.equal(gained.reduce((total, coins) => total + coins, 0), 15);
  });

  it('pays 6 for one of four topics (6.25 rounded down) and 25 for all four', () => {
    const storage = makeStorage();
    const four = (topic, hour) => recordRound(storage, 'natan', { ...round('history', topic, 10, 10), topicCount: 4 }, at('2026-12-21', hour), []).gained;
    assert.equal(four('h1', 10), 6);
    assert.equal(four('h2', 11) + four('h3', 12) + four('h4', 13), 25 - 6);
  });

  it('pays nothing for learning in the mistakes round, even at 100%', () => {
    const result = recordRound(makeStorage(), 'natan', round('math', 'mistakes', 10, 10), at('2026-12-14', 16), WEEK);
    assert.deepEqual([result.gained, result.round.reason], [0, 'mistakes']);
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
    recordRound(storage, 'natan', fullTest('math', 18), at('2026-12-17', 18), late);
    assert.deepEqual(loadRewards(storage, 'natan', late).awards.map((award) => [award.day, award.step, award.coins]), [['2026-12-17', 0, 30], ['2026-12-17', 1, 30]]);
  });

  it('shows a test without an app test as “brak testu” and pays nothing for it', () => {
    const { calendar, notices } = applyLibrus(APP_SUBJECTS, [
      librusEntry({ date: '2026-12-17', kind: 'sprawdzian', subject: 'Historia', scope: 'Średniowiecze' }),
    ], at('2026-12-14', 7));
    assert.deepEqual(notices.map((notice) => [notice.subject, notice.status]), [['Historia', 'missing']]);
    assert.deepEqual(walletOf(loadRewards(makeStorage(), 'natan', calendar), at('2026-12-14', 7), calendar).tests, []);
  });
});

describe('acceptance: total learning cap of 50 a day and 250 a week (decision after 7e7aed1)', () => {
  // Trzy sprawdziany z różnych przedmiotów w niedzielę 10.01.2027 – okno obejmuje cały tydzień 4–9.01.
  const threeTests = ['math', 'english', 'nature'].map((id) => ({ id, label: id, testDate: '2027-01-10', topicCount: 5 }));
  const fullDay = (storage, day) => ['math', 'english', 'nature']
    .map((subjectId, index) => recordRound(storage, 'natan', round(subjectId, 'mix', 10, 10), at(day, 10 + index), threeTests).gained);

  it('pays 50, not 75, for all topics of three subjects with tests on one day – the first rounds win', () => {
    const storage = makeStorage();
    assert.deepEqual(fullDay(storage, '2027-01-04'), [25, 25, 0]);
    assert.equal(walletOf(loadRewards(storage, 'natan', threeTests), at('2027-01-04', 20), threeTests).dayMax, 50);
  });

  it('stops at 250 a week: six such days give 50 each until the cap', () => {
    const storage = makeStorage();
    const days = ['2027-01-04', '2027-01-05', '2027-01-06', '2027-01-07', '2027-01-08', '2027-01-09'];
    const perDay = days.map((day) => fullDay(storage, day).reduce((total, coins) => total + coins, 0));
    assert.deepEqual(perDay, [50, 50, 50, 50, 50, 0]);
  });

  it('tells which total limit is used up, and none before the cap starts', () => {
    const storage = makeStorage();
    const limitAt = (day) => walletOf(loadRewards(storage, 'natan', threeTests), at(day, 20), threeTests).totalLimit;
    fullDay(storage, '2027-01-04');
    assert.deepEqual([limitAt('2027-01-04'), limitAt('2027-01-05'), limitAt('2026-12-31')], ['day', null, null]);
    ['2027-01-05', '2027-01-06', '2027-01-07', '2027-01-08'].forEach((day) => fullDay(storage, day));
    assert.equal(limitAt('2027-01-09'), 'week');
  });

  it('does not cap the parts for tests', () => {
    const storage = makeStorage();
    fullDay(storage, '2027-01-04');
    const part = recordRound(storage, 'natan', fullTest('math', 19), at('2027-01-04', 18), threeTests);
    assert.equal(part.gained, 30);
  });

  it('does not take back coins earned above the cap before it started', () => {
    const storage = makeStorage();
    const december = threeTests.map((test) => ({ ...test, testDate: '2027-01-03' }));
    const play = (day) => december.map(({ id }, index) => recordRound(storage, 'natan', round(id, 'mix', 10, 10), at(day, 10 + index), december).gained);
    assert.deepEqual(play('2026-12-31'), [25, 25, 25]);
    assert.deepEqual(play('2027-01-01'), [25, 25, 0]);
    assert.equal(walletOf(loadRewards(storage, 'natan', december), at('2027-01-01', 20), december).balance, 125);
  });
});

describe('acceptance: coins earned before the new rules stay', () => {
  const thirteenth = [{ id: 'narnia', label: 'Narnia', testDate: '2026-12-14', topicCount: 5 }, { id: 'chem', label: 'Chemia', testDate: '2026-12-15', topicCount: 5 }];
  const oldRound = (subjectId, correct, total) => ({ kind: 'practice', correct, total, label: subjectId, subjectId });

  it('keeps 25 for Natan’s Narnia 8/10 on 13.12 (the old rule gives more than one topic) and gives Oliwia 5 for chemistry 6/6', () => {
    const natan = makeStorage();
    recordRound(natan, 'natan', oldRound('narnia', 8, 10), at('2026-12-13', 16), thirteenth);
    assert.equal(walletOf(loadRewards(natan, 'natan', thirteenth), at('2026-12-13', 20), thirteenth).balance, 25);
    const oliwia = makeStorage();
    recordRound(oliwia, 'oliwia', oldRound('chem', 6, 6), at('2026-12-13', 16), thirteenth);
    assert.equal(walletOf(loadRewards(oliwia, 'oliwia', thirteenth), at('2026-12-13', 20), thirteenth).balance, 5);
  });

  it('keeps an old part at its amount and pays the second part at 30', () => {
    const storage = makeStorage();
    const oldWeek = [{ id: 'math', label: 'Matematyka', testDate: '2026-12-16', topicCount: 5 }];
    for (const day of ['2026-12-07', '2026-12-08', '2026-12-09', '2026-12-10', '2026-12-11', '2026-12-12']) {
      recordRound(storage, 'natan', oldRound('math', 10, 10), at(day, 16), oldWeek);
    }
    const oldPart = { at: at('2026-12-12', 18).toISOString(), day: '2026-12-12', subjectId: 'math', step: 0, coins: 63, label: 'Matematyka' };
    storage.setItem('skarbonka-natan', JSON.stringify({ ...loadRewards(storage, 'natan', oldWeek), awards: [oldPart] }));
    assert.equal(walletOf(loadRewards(storage, 'natan', oldWeek), at('2026-12-13', 12), oldWeek).balance, 5 * 25 + 63, 'old days and the old part stay');
    const next = recordRound(storage, 'natan', fullTest('math', 19), at('2026-12-14', 16), oldWeek);
    assert.equal(next.wallet.balance, 5 * 25 + 63 + 25 + 30, 'new rules only add: learning and the second part at 30');
  });
});
