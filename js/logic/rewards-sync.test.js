import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { addActivity, addBonus, emptyState, walletOf } from './rewards.js';
import { loadRewards, saveRewards } from './rewards-store.js';
import { mergeStates, saveSyncConfig, syncChild, loadSyncStatus } from './rewards-sync.js';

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

  it('takes settings (PIN, rewards) from the newer version', () => {
    const phone = { ...emptyState('natan'), pin: '1111', settingsAt: '2026-12-14T10:00:00.000Z' };
    const remote = { ...emptyState('natan'), pin: '2222', settingsAt: '2026-12-14T12:00:00.000Z', rewards: [] };
    assert.equal(mergeStates(phone, remote).pin, '2222');
    assert.deepEqual(mergeStates(phone, remote).rewards, []);
    assert.equal(mergeStates(remote, phone).pin, '2222');
  });

  it('does nothing without a token', async () => {
    const result = await syncChild(makeStorage(), 'natan', async () => { throw new Error('no call'); });
    assert.deepEqual(result, { ok: false, error: null });
  });

  it('restores coins on a new phone from GitHub', async () => {
    const github = fakeGitHub();
    const oldPhone = makeStorage();
    saveSyncConfig(oldPhone, { repo: 'a/b', token: 't' });
    saveRewards(oldPhone, 'natan', addBonus({ ...emptyState('natan'), pin: '1234', settingsAt: '2026-12-14T10:00:00.000Z' }, 120, 'start'));
    assert.equal((await syncChild(oldPhone, 'natan', github.fetchImpl)).ok, true);

    const newPhone = makeStorage();
    saveSyncConfig(newPhone, { repo: 'a/b', token: 't' });
    await syncChild(newPhone, 'natan', github.fetchImpl);
    const restored = loadRewards(newPhone, 'natan');
    assert.equal(walletOf(restored).balance, 120);
    assert.equal(restored.pin, '1234');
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
