import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  addActivity, addBonus, approveRequest, computeEarnings, emptyState, historyOf, isFocusSubject, judgeRound,
  pendingOf, rejectRequest, requestReward, settleAwards, summarizeDays, testShares, walletOf, weekKey,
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
  it('finds Monday of the week', () => {
    assert.equal(weekKey('2026-12-14'), '2026-12-14');
    assert.equal(weekKey('2026-12-20'), '2026-12-14');
    assert.equal(weekKey('2026-12-21'), '2026-12-21');
  });

  it('counts a round only when it is long enough and accurate enough', () => {
    assert.deepEqual(judgeRound({ correct: 7, total: 10 }), { counts: true, percent: 70, reason: null });
    assert.equal(judgeRound({ correct: 9, total: 9 }).reason, 'short');
    assert.equal(judgeRound({ correct: 15, total: 40 }).reason, 'accuracy');
    assert.equal(judgeRound({ correct: 10, total: 10, focus: false }).reason, 'focus');
  });

  it('does not pay for guessing: many answers with low accuracy earn nothing', () => {
    let state = round(emptyState('natan'), '2026-12-14', 15, 60);
    state = round(state, '2026-12-14', 6, 20);
    assert.equal(walletOf(state, at('2026-12-14')).balance, 0);
    assert.equal(walletOf(state, at('2026-12-14')).isLearningDay, false);
    assert.equal(summarizeDays(state.activity)[0].percent, 26);
  });

  it('pays the day once and at most five days a week', () => {
    let state = round(emptyState('natan'), '2026-12-14', 9, 10);
    state = round(state, '2026-12-14', 10, 10);
    assert.equal(walletOf(state, at('2026-12-14')).balance, 25);
    for (const day of ['2026-12-15', '2026-12-16', '2026-12-17', '2026-12-18', '2026-12-19', '2026-12-20']) state = round(state, day, 8, 10);
    const wallet = walletOf(state, at('2026-12-20'));
    assert.equal(wallet.balance, 125);
    assert.equal(wallet.weekDays, 5);
    assert.equal(walletOf(state, at('2026-12-21')).weekDays, 0, 'new week starts at zero');
  });

  it('splits the weekly test pool evenly between the tests of that week', () => {
    assert.deepEqual(testShares(emptyState('natan'), TWO_TESTS).map((item) => [item.id, item.share, item.steps]), [['narnia', 62, [31, 31]], ['muldiv', 62, [31, 31]]]);
    const four = ['a', 'b', 'c', 'd'].map((id) => ({ id, label: id, testDate: '2026-12-16' }));
    assert.deepEqual(testShares(emptyState('natan'), four).map((item) => item.share), [31, 31, 31, 31]);
    const one = [{ id: 'a', label: 'a', testDate: '2026-12-16' }, { id: 'b', label: 'b', testDate: '2026-12-22' }];
    assert.deepEqual(testShares(emptyState('natan'), one).map((item) => item.steps), [[63, 62], [63, 62]]);
  });

  it('pays a test share in two parts, for a 90% test on two different days before the exam', () => {
    let state = test(emptyState('natan'), '2026-12-14', 'muldiv', 18);
    state = test(state, '2026-12-14', 'muldiv', 20);
    const earned = () => computeEarnings(settleAwards(state, TWO_TESTS)).filter((entry) => entry.kind === 'test').map((entry) => entry.coins);
    assert.deepEqual(earned(), [31], 'second 90% on the same day adds nothing');
    state = test(state, '2026-12-15', 'muldiv', 17);
    assert.deepEqual(earned(), [31], '85% is not ready');
    state = test(state, '2026-12-16', 'muldiv');
    assert.deepEqual(earned(), [31, 31]);
    state = test(state, '2026-12-17', 'muldiv');
    state = test(state, '2026-12-18', 'muldiv');
    assert.deepEqual(earned(), [31, 31], 'no more than two parts, nothing after the exam');
    assert.equal(walletOf(state, at('2026-12-16'), TWO_TESTS).tests[0].readyDays.length, 2);
    assert.equal(settleAwards(settleAwards(state, TWO_TESTS), TWO_TESTS).awards.length, 2, 'settling twice adds nothing');
  });

  it('caps a full week at 250 coins', () => {
    let state = emptyState('natan');
    for (const day of ['2026-12-11', '2026-12-12']) state = test(state, day, 'narnia');
    for (const day of ['2026-12-14', '2026-12-15', '2026-12-16', '2026-12-17', '2026-12-18', '2026-12-19']) state = test(state, day, 'muldiv', 20);
    state = settleAwards(state, TWO_TESTS);
    const inWeek = computeEarnings(state).filter((entry) => entry.kind === 'day' && entry.day >= '2026-12-14');
    assert.equal(inWeek.length * 25, 125);
    const forTests = computeEarnings(state).filter((entry) => entry.kind === 'test');
    assert.equal(forTests.reduce((total, entry) => total + entry.coins, 0), 124);
  });

  it('never takes earned coins back when another test is added to the week', () => {
    const alone = [{ id: 'muldiv', label: 'Mnożenie', testDate: '2026-12-17' }];
    let state = settleAwards(test(emptyState('natan'), '2026-12-14', 'muldiv'), alone, at('2026-12-14'));
    assert.equal(walletOf(state, at('2026-12-14'), alone).balance, 25 + 63);
    const withSecond = [...alone, { id: 'narnia', label: 'Narnia', testDate: '2026-12-18' }];
    state = settleAwards(state, withSecond, at('2026-12-15'));
    assert.equal(walletOf(state, at('2026-12-15'), withSecond).balance, 25 + 63, 'coins already earned stay');
    const shares = testShares(state, withSecond);
    assert.deepEqual(shares.map((item) => item.steps), [[63, 31], [31, 31]], 'only parts not earned yet use the new split');
    state = settleAwards(test(state, '2026-12-15', 'muldiv'), withSecond, at('2026-12-15'));
    assert.equal(walletOf(state, at('2026-12-15'), withSecond).balance, 50 + 63 + 31);
  });

  it('counts only upcoming subjects while a test is ahead', () => {
    assert.equal(isFocusSubject(TWO_TESTS, 'old', '2026-12-15'), false);
    assert.equal(isFocusSubject(TWO_TESTS, 'muldiv', '2026-12-15'), true);
    assert.equal(isFocusSubject(TWO_TESTS, 'narnia', '2026-12-15'), false, 'that exam is over');
    assert.equal(isFocusSubject(TWO_TESTS, 'old', '2026-12-18'), true, 'nothing ahead, revision counts');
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
    const requested = requestReward(addBonus(emptyState('oliwia'), 70, 'start'), 'sweets', at('2026-12-14'));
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
    const good = recordRound(storage, 'natan', { kind: 'test', correct: 19, total: 20, label: 'x', subjectId: 'muldiv' }, at('2026-12-15'), TWO_TESTS);
    assert.deepEqual([good.gained, good.round.counts], [25 + 31, true]);
    assert.equal(loadRewards(storage, 'natan').activity.length, 3);
    assert.equal(loadRewards(storage, 'oliwia').activity.length, 0);
  });

  it('strips old price notes from saved reward names', () => {
    const storage = makeStorage();
    storage.setItem('skarbonka-natan', JSON.stringify({ rewards: [{ id: 'fortnite', name: '🎮 Karnet Fortnite (ok. 50 zł)', price: 500 }] }));
    assert.equal(loadRewards(storage, 'natan').rewards[0].name, '🎮 Karnet Fortnite');
  });
});
