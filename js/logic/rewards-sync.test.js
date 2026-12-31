import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { addActivity, addBonus, approveRequest, emptyState, pendingOf, requestReward, walletOf } from './rewards.js';
import { loadRewards, saveRewards } from './rewards-store.js';
import { adoptLinkToken, childLink, loadSyncConfig, loadSyncStatus, mergeStates, saveSyncConfig, syncChild } from './rewards-sync.js';

function makeStorage() {
  const values = new Map();
  return { getItem: (key) => values.get(key) ?? null, setItem: (key, value) => values.set(key, value) };
}

/** Udawany GitHub: trzyma pliki z sha, odrzuca zapis ze starym sha. */
function fakeGitHub({ failWith } = {}) {
  const files = new Map();
  let version = 0;
  let puts = 0;
  const reply = (status, body = {}) => ({ ok: status < 300, status, json: async () => body });
  const fetchImpl = async (url, options = {}) => {
    if (failWith) return reply(failWith);
    if (!url.includes('/contents/')) return reply(200, { private: true });
    const path = url.split('/contents/')[1];
    const file = files.get(path);
    if ((options.method ?? 'GET') === 'GET') return file ? reply(200, file) : reply(404);
    const body = JSON.parse(options.body);
    if ((file?.sha ?? undefined) !== body.sha) return reply(409);
    version += 1;
    puts += 1;
    files.set(path, { content: body.content, sha: `v${version}` });
    return reply(file ? 200 : 201);
  };
  return { fetchImpl, files, putCount: () => puts };
}

const day = new Date(2026, 11, 14, 17);

describe('rewards sync', () => {
  it('merges entries from both versions without duplicates', () => {
    const base = addActivity(emptyState('natan'), { at: day, kind: 'test', correct: 18, total: 20, label: 'x' });
    const phone = addBonus(base, 10, 'premia', new Date(2026, 11, 14, 18));
    const remote = addActivity(base, { at: new Date(2026, 11, 15, 17), kind: 'practice', correct: 15, total: 20, label: 'x' });
    const merged = mergeStates(phone, remote);
    assert.equal(merged.activity.length, 2);
    assert.equal(merged.bonuses.length, 1);
  });

  it('keeps study time and grade when merging, without duplicating the round', () => {
    const round = { at: day, kind: 'practice', correct: 9, total: 10, label: 'x', activeSeconds: 300, grade: 5 };
    const phone = addActivity(emptyState('natan'), round);
    const remote = JSON.parse(JSON.stringify(phone));
    const merged = mergeStates(phone, remote);
    assert.deepEqual(merged.activity.map((entry) => [entry.activeSeconds, entry.grade]), [[300, 5]]);
  });

  it('carries study time from the child phone to the parent, next to old rounds without it', async () => {
    const github = fakeGitHub();
    const [kid, parent] = [makeStorage(), makeStorage()];
    for (const phone of [kid, parent]) saveSyncConfig(phone, { repo: 'a/b', token: 't' });
    const old = addActivity(emptyState('natan'), { at: new Date(2026, 11, 14, 16), kind: 'practice', correct: 9, total: 10, label: 'x' });
    saveRewards(kid, 'natan', addActivity(old, { at: day, kind: 'practice', correct: 9, total: 10, label: 'x', activeSeconds: 300, grade: 5 }));
    await syncChild(kid, 'natan', github.fetchImpl);
    await syncChild(parent, 'natan', github.fetchImpl);
    assert.deepEqual(loadRewards(parent, 'natan').activity.map((entry) => entry.activeSeconds), [undefined, 300]);
  });

  it('takes the reward list from the newer version', () => {
    const phone = { ...emptyState('natan'), settingsAt: '2026-12-14T10:00:00.000Z' };
    const remote = { ...emptyState('natan'), settingsAt: '2026-12-14T12:00:00.000Z', rewards: [] };
    assert.deepEqual(mergeStates(phone, remote).rewards, []);
    assert.deepEqual(mergeStates(remote, phone).rewards, []);
  });

  it('connects a child phone from the parent link but never overwrites the parent phone', () => {
    const link = childLink('https://x.test/natan/', 'github_pat_A/b+c');
    const hash = link.slice(link.indexOf('#'));
    const kid = makeStorage();
    assert.equal(adoptLinkToken(kid, hash), true);
    assert.deepEqual(loadSyncConfig(kid), { repo: 'michalw123/nauka-dane', token: 'github_pat_A/b+c', role: 'dziecko' });
    assert.equal(adoptLinkToken(kid, '#matematyka'), false);
    const parent = makeStorage();
    saveSyncConfig(parent, { repo: 'a/b', token: 't', role: 'rodzic' });
    adoptLinkToken(parent, hash);
    assert.equal(loadSyncConfig(parent).role, 'rodzic');
  });

  it('carries a reward request to the parent phone and the approval back', async () => {
    const github = fakeGitHub();
    const kid = makeStorage();
    const parent = makeStorage();
    for (const phone of [kid, parent]) saveSyncConfig(phone, { repo: 'a/b', token: 't' });
    saveRewards(kid, 'natan', requestReward(addBonus(emptyState('natan'), 100, 'start'), 'sweets'));
    await syncChild(kid, 'natan', github.fetchImpl);
    await syncChild(parent, 'natan', github.fetchImpl);
    const seen = loadRewards(parent, 'natan');
    assert.equal(pendingOf(seen).length, 1);
    saveRewards(parent, 'natan', approveRequest(seen, pendingOf(seen)[0].at));
    await syncChild(parent, 'natan', github.fetchImpl);
    await syncChild(kid, 'natan', github.fetchImpl);
    assert.equal(walletOf(loadRewards(kid, 'natan')).balance, 40);
    assert.equal(pendingOf(loadRewards(kid, 'natan')).length, 0);
  });

  it('keeps the higher amount when two versions hold the same test award', () => {
    const award = (coins) => ({ at: '2026-12-14T16:00:00.000Z', day: '2026-12-14', subjectId: 'muldiv', step: 0, coins, label: 'x' });
    const phone = { ...emptyState('natan'), awards: [award(63)] };
    const remote = { ...emptyState('natan'), awards: [award(31)] };
    assert.deepEqual(mergeStates(phone, remote).awards.map((item) => item.coins), [63]);
    assert.deepEqual(mergeStates(remote, phone).awards.map((item) => item.coins), [63]);
  });

  it('does nothing without a token', async () => {
    const result = await syncChild(makeStorage(), 'natan', async () => { throw new Error('no call'); });
    assert.deepEqual(result, { ok: false, error: null });
  });

  it('restores coins on a new phone from GitHub', async () => {
    const github = fakeGitHub();
    const oldPhone = makeStorage();
    saveSyncConfig(oldPhone, { repo: 'a/b', token: 't' });
    saveRewards(oldPhone, 'natan', addBonus(emptyState('natan'), 120, 'start'));
    assert.equal((await syncChild(oldPhone, 'natan', github.fetchImpl)).ok, true);

    const newPhone = makeStorage();
    saveSyncConfig(newPhone, { repo: 'a/b', token: 't' });
    await syncChild(newPhone, 'natan', github.fetchImpl);
    const restored = loadRewards(newPhone, 'natan');
    assert.equal(walletOf(restored).balance, 120);
  });

  it('keeps both phones changes and does not write when nothing changed', async () => {
    const github = fakeGitHub();
    const first = makeStorage();
    const second = makeStorage();
    for (const phone of [first, second]) saveSyncConfig(phone, { repo: 'a/b', token: 't' });
    saveRewards(first, 'oliwia', addBonus(emptyState('oliwia'), 50, 'jeden', new Date(2026, 11, 14, 10)));
    saveRewards(second, 'oliwia', addBonus(emptyState('oliwia'), 30, 'dwa', new Date(2026, 11, 14, 11)));
    await syncChild(first, 'oliwia', github.fetchImpl);
    await syncChild(second, 'oliwia', github.fetchImpl);
    await syncChild(first, 'oliwia', github.fetchImpl);
    assert.equal(walletOf(loadRewards(first, 'oliwia')).balance, 80);
    assert.equal(walletOf(loadRewards(second, 'oliwia')).balance, 80);
    const writes = github.putCount();
    await syncChild(first, 'oliwia', github.fetchImpl);
    assert.equal(github.putCount(), writes, 'no extra commit when GitHub is up to date');
  });

  it('keeps local coins and reports a clear error when the token is wrong', async () => {
    const storage = makeStorage();
    saveSyncConfig(storage, { repo: 'a/b', token: 'zly' });
    saveRewards(storage, 'natan', addBonus(emptyState('natan'), 40, 'x'));
    const result = await syncChild(storage, 'natan', fakeGitHub({ failWith: 401 }).fetchImpl);
    assert.equal(result.ok, false);
    assert.match(result.error, /token/i);
    assert.equal(walletOf(loadRewards(storage, 'natan')).balance, 40);
    assert.equal(loadSyncStatus(storage, 'natan').ok, false);
  });

  it('reports no internet when fetch fails', async () => {
    const storage = makeStorage();
    saveSyncConfig(storage, { repo: 'a/b', token: 't' });
    const result = await syncChild(storage, 'natan', async () => { throw new TypeError('Failed to fetch'); });
    assert.match(result.error, /internetu/);
  });
});
