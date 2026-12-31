import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  addActivity, addBonus, approveRequest, computeEarnings, emptyState, historyOf, isFocusSubject, judgeRound,
  pendingOf, rejectRequest, requestReward, settleAwards, summarizeDays, testShares, walletOf,
} from './rewards.js';
import { loadRewards, recordRound } from './rewards-store.js';

function makeStorage() {
  const values = new Map();
  return { getItem: (key) => values.get(key) ?? null, setItem: (key, value) => values.set(key, value) };
}

// 2026-12-14 to poniedziałek.
function at(day, hour = 17) {
  const [year, month, date] = day.split('-').map(Number);
  return new Date(year, month - 1, date, hour);
}

function round(state, day, correct, total, extra = {}) {
  return addActivity(state, { at: at(day), kind: 'practice', correct, total, label: 'x', ...extra });
}

function test(state, day, subjectId, correct = 19) {
  return addActivity(state, { at: at(day), kind: 'test', correct, total: 20, label: subjectId, subjectId });
}

const TWO_TESTS = [
  { id: 'narnia', label: 'Narnia', testDate: '2026-12-14' },
  { id: 'muldiv', label: 'Mnożenie', testDate: '2026-12-17' },
  { id: 'old', label: 'Stare' },
];

describe('rewards', () => {
  it('passes a topic with a finished round of 80% or more, but not with the mistakes round or another subject', () => {
    assert.deepEqual(judgeRound({ correct: 8, total: 10 }), { counts: true, percent: 80, reason: null });
    assert.equal(judgeRound({ correct: 79, total: 100 }).reason, 'accuracy');
    assert.equal(judgeRound({ correct: 10, total: 10, topic: 'mistakes' }).reason, 'mistakes');
    assert.equal(judgeRound({ correct: 10, total: 10, focus: false }).reason, 'focus');
  });

  it('does not pay for guessing: many answers with low accuracy earn nothing', () => {
    let state = round(emptyState('natan'), '2026-12-14', 15, 60);
    state = round(state, '2026-12-14', 6, 20);
    assert.equal(walletOf(state, at('2026-12-14')).balance, 0);
    assert.equal(walletOf(state, at('2026-12-14')).todayCoins, 0);
    assert.equal(summarizeDays(state.activity)[0].percent, 26);
  });

  it('pays 25 / number of topics for each topic passed today, a topic once, rounding only the day sum', () => {
    const coinsFor = (topicCount, passed) => {
      let state = emptyState('natan');
      for (const topic of passed) state = round(state, '2026-12-14', 9, 10, { subjectId: 's', topic, topicCount });
      return walletOf(state, at('2026-12-14')).balance;
    };
    assert.deepEqual([coinsFor(3, ['a']), coinsFor(3, ['a', 'b']), coinsFor(3, ['a', 'b', 'c'])], [8, 16, 25]);
    assert.deepEqual([1, 2, 3, 4, 5, 6].map((count) => coinsFor(6, ['a', 'b', 'c', 'd', 'e', 'f'].slice(0, count))), [4, 8, 12, 16, 20, 25]);
    assert.equal(coinsFor(3, ['a', 'a']), 8, 'the same topic again adds nothing');
    assert.equal(coinsFor(5, ['mix']), 25, 'a mixed round passes every topic');
  });

  it('caps the general pool at 25 coins a day and 125 a week', () => {
    let state = emptyState('natan');
    for (const day of ['2026-12-14', '2026-12-15', '2026-12-16', '2026-12-17', '2026-12-18', '2026-12-19']) {
      state = round(state, day, 10, 10, { subjectId: 's', topic: 'mix', topicCount: 5 });
      state = round(state, day, 10, 10, { subjectId: 'other', topic: 'mix', topicCount: 5 });
    }
    const wallet = walletOf(state, at('2026-12-19'));
    assert.equal(wallet.balance, 125);
    assert.deepEqual([wallet.todayCoins, wallet.weekCoins, wallet.dayMax], [0, 125, 25]);
    assert.equal(walletOf(state, at('2026-12-21')).weekCoins, 0, 'new week starts at zero');
  });

  it('gives one subject with two tests in the window one pool of 25 a day', () => {
    const quizAndTest = [{ id: 'math', label: 'Matma', tests: [{ testDate: '2026-12-16' }, { testDate: '2026-12-18' }] }];
    const storage = makeStorage();
    const first = recordRound(storage, 'natan', { kind: 'practice', correct: 10, total: 10, label: 'x', subjectId: 'math', topic: 'mix', topicCount: 5 }, at('2026-12-15'), quizAndTest);
    const second = recordRound(storage, 'natan', { kind: 'practice', correct: 10, total: 10, label: 'x', subjectId: 'math', topic: 'mix', topicCount: 5 }, at('2026-12-15', 18), quizAndTest);
    assert.deepEqual([first.gained, second.gained, first.round.pool, second.wallet.dayMax], [25, 0, 'test:math', 25]);
  });

  it('keeps the old rules for days before 14.12: the day once, from 10 questions, at most five days a week', () => {
    let state = round(emptyState('natan'), '2026-12-07', 9, 10);
    state = round(state, '2026-12-07', 10, 10);
    assert.equal(walletOf(state, at('2026-12-07')).balance, 25);
    assert.equal(walletOf(round(emptyState('natan'), '2026-12-07', 9, 9), at('2026-12-07')).balance, 0);
    for (const day of ['2026-12-08', '2026-12-09', '2026-12-10', '2026-12-11', '2026-12-12', '2026-12-13']) state = round(state, day, 8, 10);
    assert.equal(walletOf(state, at('2026-12-13')).balance, 125);
    assert.equal(computeEarnings(state).filter((entry) => entry.kind === 'day').length, 5);
  });

  it('makes every test worth two parts of 30, with no weekly pool to split', () => {
    assert.deepEqual(testShares(emptyState('natan'), TWO_TESTS).map((item) => [item.id, item.share, item.steps]), [['narnia', 60, [30, 30]], ['muldiv', 60, [30, 30]]]);
    const four = ['a', 'b', 'c', 'd'].map((id) => ({ id, label: id, testDate: '2026-12-16' }));
    assert.deepEqual(testShares(emptyState('natan'), four).map((item) => item.share), [60, 60, 60, 60]);
  });

  it('pays a part for a 90% full test in the 7 days before the exam, each part on another day', () => {
    let state = test(emptyState('natan'), '2026-12-14', 'muldiv', 18);
    state = test(state, '2026-12-14', 'muldiv', 20);
    const earned = () => computeEarnings(settleAwards(state, TWO_TESTS)).filter((entry) => entry.kind === 'test').map((entry) => entry.coins);
    assert.deepEqual(earned(), [30], 'second 90% on the same day adds nothing');
    state = test(state, '2026-12-15', 'muldiv', 17);
    assert.deepEqual(earned(), [30], '85% is not ready');
    state = test(state, '2026-12-16', 'muldiv');
    assert.deepEqual(earned(), [30, 30]);
    state = test(state, '2026-12-17', 'muldiv');
    state = test(state, '2026-12-18', 'muldiv');
    assert.deepEqual(earned(), [30, 30], 'no more than two parts, nothing after the exam');
    assert.equal(walletOf(state, at('2026-12-16'), TWO_TESTS).tests[0].readyDays.filter(Boolean).length, 2);
    assert.equal(settleAwards(settleAwards(state, TWO_TESTS), TWO_TESTS).awards.length, 2, 'settling twice adds nothing');
  });

  it('pays nothing for a ready test done before the 7-day window', () => {
    const state = settleAwards(test(emptyState('natan'), '2026-12-09', 'muldiv', 20), TWO_TESTS);
    assert.deepEqual(state.awards ?? [], []);
  });

  it('never takes earned coins back: an old part keeps its amount and is not paid twice', () => {
    const oldPart = { at: at('2026-12-13').toISOString(), day: '2026-12-13', subjectId: 'muldiv', step: 0, coins: 63, label: 'Mnożenie' };
    let state = { ...test(emptyState('natan'), '2026-12-13', 'muldiv'), awards: [oldPart] };
    state = settleAwards(state, TWO_TESTS, at('2026-12-14'));
    assert.equal(computeEarnings(state).filter((entry) => entry.kind === 'test').reduce((total, entry) => total + entry.coins, 0), 63);
    assert.deepEqual(testShares(state, TWO_TESTS)[1].steps, [63, 30], 'only the part not earned yet uses the new amount');
    state = settleAwards(test(state, '2026-12-15', 'muldiv'), TWO_TESTS, at('2026-12-15'));
    assert.deepEqual(state.awards.map((award) => award.coins), [63, 30]);
  });

  it('gives learning coins only for subjects with a test in the 7-day window', () => {
    assert.equal(isFocusSubject(TWO_TESTS, 'old', '2026-12-15'), false);
    assert.equal(isFocusSubject(TWO_TESTS, 'muldiv', '2026-12-15'), true);
    assert.equal(isFocusSubject(TWO_TESTS, 'narnia', '2026-12-15'), false, 'that exam is over');
    assert.equal(isFocusSubject(TWO_TESTS, 'old', '2026-12-18'), true, 'nothing ahead, revision counts');
    assert.equal(isFocusSubject(TWO_TESTS, 'old', '2026-12-06'), true, 'the nearest test is more than 7 days away');
  });

  it('reserves coins for a requested reward until the parent answers', () => {
    let state = addBonus(emptyState('natan'), 70, 'piątka z klasówki');
    assert.throws(() => requestReward(state, 'pizza'), /Za mało monet/);
    state = requestReward(state, 'sweets', at('2026-12-14'));
    assert.equal(walletOf(state).balance, 70);
    assert.equal(walletOf(state).available, 10);
    assert.throws(() => requestReward(state, 'sweets', at('2026-12-14', 18)), /Za mało monet/);
    assert.equal(pendingOf(state).length, 1);
  });

  it('takes coins when the parent approves and gives them back on reject', () => {
    const requested = requestReward(addBonus(emptyState('oliwia'), 70, 'start', at('2026-12-14', 16)), 'sweets', at('2026-12-14'));
    const requestAt = pendingOf(requested)[0].at;
    const approved = approveRequest(requested, requestAt, at('2026-12-15'));
    assert.equal(walletOf(approved).balance, 10);
    assert.equal(pendingOf(approved).length, 0);
    assert.equal(historyOf(approved)[0].coins, -60);
    assert.throws(() => approveRequest(approved, requestAt), /Nie ma takiej prośby/);
    const rejected = rejectRequest(requested, requestAt);
    assert.equal(walletOf(rejected).available, 70);
  });

  it('gives children their own main reward without a price in złoty', () => {
    assert.ok(emptyState('natan').rewards.some((reward) => reward.name === '🎮 Karnet Fortnite'));
    assert.ok(emptyState('oliwia').rewards.some((reward) => reward.name === '💄 Kosmetyki'));
  });

  it('records a round in storage, says why it did not count and keeps children apart', () => {
    const storage = makeStorage();
    const guess = recordRound(storage, 'natan', { kind: 'practice', correct: 5, total: 20, label: 'x', subjectId: 'muldiv', fast: 9 }, at('2026-12-15'), TWO_TESTS);
    assert.deepEqual([guess.gained, guess.round.reason, guess.round.fast], [0, 'accuracy', 9]);
    const other = recordRound(storage, 'natan', { kind: 'practice', correct: 10, total: 10, label: 'x', subjectId: 'old' }, at('2026-12-15'), TWO_TESTS);
    assert.deepEqual([other.gained, other.round.reason], [0, 'focus']);
    const good = recordRound(storage, 'natan', { kind: 'test', correct: 19, total: 20, label: 'x', subjectId: 'muldiv', topic: 'test', topicCount: 6 }, at('2026-12-15'), TWO_TESTS);
    assert.deepEqual([good.gained, good.round.counts, good.round.pool], [25 + 30, true, 'test:muldiv']);
    assert.equal(loadRewards(storage, 'natan').activity.length, 3);
    assert.equal(loadRewards(storage, 'oliwia').activity.length, 0);
  });

  it('saves study time and grade with the round and pays the same coins as without them', () => {
    const base = { kind: 'practice', correct: 10, total: 10, label: 'x', subjectId: 'muldiv', topic: 'mix', topicCount: 5 };
    const storage = makeStorage();
    const plain = recordRound(makeStorage(), 'natan', base, at('2026-12-15'), TWO_TESTS);
    const timed = recordRound(storage, 'natan', { ...base, activeSeconds: 240, grade: 6, stage: 'write' }, at('2026-12-15'), TWO_TESTS);
    assert.equal(timed.gained, plain.gained);
    const [entry] = loadRewards(storage, 'natan').activity;
    assert.deepEqual([entry.activeSeconds, entry.grade, entry.stage], [240, 6, 'write']);
  });

  it('strips old price notes from saved reward names', () => {
    const storage = makeStorage();
    storage.setItem('skarbonka-natan', JSON.stringify({ rewards: [{ id: 'fortnite', name: '🎮 Karnet Fortnite (ok. 50 zł)', price: 500 }] }));
    assert.equal(loadRewards(storage, 'natan').rewards[0].name, '🎮 Karnet Fortnite');
  });
});
