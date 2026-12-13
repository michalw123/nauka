import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { addActivity, addBonus, approveRequest, computeEarnings, emptyState, historyOf, pendingOf, rejectRequest, requestReward, walletOf, weekKey } from './rewards.js';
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

function practice(state, day, correct, total = 10) {
  return addActivity(state, { at: at(day), kind: 'practice', correct, total, label: 'x' });
}

function test(state, day, correct, total = 20) {
  return addActivity(state, { at: at(day), kind: 'test', correct, total, label: 'x' });
}

describe('rewards', () => {
  it('finds Monday of the week', () => {
    assert.equal(weekKey('2026-12-14'), '2026-12-14');
    assert.equal(weekKey('2026-12-20'), '2026-12-14');
    assert.equal(weekKey('2026-12-21'), '2026-12-21');
  });

  it('gives day coins only after 15 correct answers in a day', () => {
    let state = practice(emptyState('natan'), '2026-12-14', 9);
    assert.equal(walletOf(state, at('2026-12-14')).balance, 0);
    assert.equal(walletOf(state, at('2026-12-14')).missingToday, 6);
    state = practice(state, '2026-12-14', 6);
    assert.equal(walletOf(state, at('2026-12-14')).balance, 15);
    state = practice(state, '2026-12-14', 10);
    assert.equal(walletOf(state, at('2026-12-14')).balance, 15, 'day coins only once a day');
  });

  it('counts only the best finished test of the day', () => {
    let state = test(emptyState('natan'), '2026-12-14', 15); // 75% -> 5 + dzień nauki 15
    assert.equal(walletOf(state, at('2026-12-14')).balance, 20);
    state = test(state, '2026-12-14', 19); // 95% -> 10 zamiast 5
    assert.equal(walletOf(state, at('2026-12-14')).balance, 25);
    state = test(state, '2026-12-15', 9, 10); // za krótki test
    assert.equal(computeEarnings(state.activity).filter((entry) => entry.day === '2026-12-15').length, 0);
  });

  it('adds a week bonus on the fifth learning day of a week', () => {
    let state = emptyState('natan');
    for (const day of ['2026-12-14', '2026-12-15', '2026-12-16', '2026-12-17']) state = practice(state, day, 15);
    assert.equal(walletOf(state, at('2026-12-17')).balance, 60);
    assert.equal(walletOf(state, at('2026-12-17')).weekDays, 4);
    state = practice(state, '2026-12-19', 15);
    assert.equal(walletOf(state, at('2026-12-19')).balance, 100);
    state = practice(state, '2026-12-20', 15);
    assert.equal(walletOf(state, at('2026-12-20')).balance, 115, 'bonus only once a week');
    assert.equal(walletOf(state, at('2026-12-21')).weekDays, 0, 'new week starts at zero');
  });

  it('a regular month is roughly enough for the 500-coin reward', () => {
    let state = emptyState('natan');
    // 4 tygodnie, 5 dni nauki w tygodniu, test na 80%.
    for (let week = 0; week < 4; week += 1) {
      for (let day = 0; day < 5; day += 1) {
        const date = at('2026-12-14');
        date.setDate(date.getDate() + week * 7 + day);
        state = addActivity(state, { at: date, kind: 'test', correct: 16, total: 20, label: 'x' });
      }
    }
    const balance = walletOf(state, at('2027-01-10')).balance;
    assert.ok(balance >= 450 && balance <= 550, `balance ${balance}`);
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
    assert.equal(pendingOf(rejected).length, 0);
  });

  it('gives children their own main reward', () => {
    assert.ok(emptyState('natan').rewards.some((reward) => reward.id === 'fortnite'));
    assert.ok(emptyState('oliwia').rewards.some((reward) => reward.id === 'cosmetics'));
  });

  it('records a round in storage and reports coins gained', () => {
    const storage = makeStorage();
    const first = recordRound(storage, 'natan', { kind: 'practice', correct: 8, total: 10, label: 'x' }, at('2026-12-14'));
    assert.equal(first.gained, 0);
    const second = recordRound(storage, 'natan', { kind: 'practice', correct: 9, total: 10, label: 'x' }, at('2026-12-14'));
    assert.equal(second.gained, 15);
    assert.equal(loadRewards(storage, 'natan').activity.length, 2);
    assert.equal(loadRewards(storage, 'oliwia').activity.length, 0, 'children are kept apart');
  });
});
