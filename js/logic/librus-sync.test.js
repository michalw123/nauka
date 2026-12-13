import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';

import { loadLibrusFile } from './librus-store.js';
import { refreshLibrusFile } from './librus-sync.js';
import { saveSyncConfig } from './rewards-sync.js';

const FIXTURE = JSON.parse(readFileSync(new URL('../../tests/fixtures/kalendarz.json', import.meta.url), 'utf8'));

function makeStorage({ isConnected = true } = {}) {
  const values = new Map();
  const storage = { getItem: (key) => values.get(key) ?? null, setItem: (key, value) => values.set(key, value) };
  if (isConnected) saveSyncConfig(storage, { repo: 'michalw123/nauka-dane', token: 'test-token', role: 'dziecko' });
  return storage;
}

/** Udawany GitHub z jednym plikiem kalendarz.json (body: zawartość pliku albo null, gdy go nie ma). */
function fakeGitHub({ body = FIXTURE, status = body === null ? 404 : 200 } = {}) {
  const calls = [];
  const fetchImpl = async (url, options) => {
    calls.push({ url, options });
    return { ok: status < 300, status, json: async () => body };
  };
  return { fetchImpl, calls };
}

describe('librus calendar download', () => {
  it('reads kalendarz.json with the saved token and keeps it on the phone', async () => {
    const storage = makeStorage();
    const github = fakeGitHub();
    assert.equal(await refreshLibrusFile(storage, github.fetchImpl), true);
    assert.match(github.calls[0].url, /repos\/michalw123\/nauka-dane\/contents\/kalendarz\.json$/);
    assert.equal(github.calls[0].options.method, undefined);
    assert.equal(github.calls[0].options.headers.Authorization, 'Bearer test-token');
    assert.equal(loadLibrusFile(storage).children.oliwia.length, 4);
  });

  it('remembers the day each entry was first seen, also on later downloads', async () => {
    const storage = makeStorage();
    await refreshLibrusFile(storage, fakeGitHub().fetchImpl, new Date(2026, 11, 13));
    const later = { ...FIXTURE, children: { ...FIXTURE.children, natan: [...FIXTURE.children.natan, { id: 'lb-new', date: '2026-12-18', kind: 'kartkowka', subject: 'Matematyka', lesson: null, scope: '' }] } };
    assert.equal(await refreshLibrusFile(storage, fakeGitHub({ body: later }).fetchImpl, new Date(2026, 11, 17)), true);
    const seen = Object.fromEntries(loadLibrusFile(storage).children.natan.map((entry) => [entry.id, entry.seenOn]));
    assert.equal(seen['lb-3f9a1c2e'], '2026-12-13');
    assert.equal(seen['lb-new'], '2026-12-17');
  });

  it('reports no change when the file is the same as last time', async () => {
    const storage = makeStorage();
    await refreshLibrusFile(storage, fakeGitHub().fetchImpl);
    assert.equal(await refreshLibrusFile(storage, fakeGitHub().fetchImpl), false);
  });

  it('forgets the calendar when the file is gone or has a newer version', async () => {
    for (const github of [fakeGitHub({ body: null }), fakeGitHub({ body: { ...FIXTURE, version: 2 } })]) {
      const storage = makeStorage();
      await refreshLibrusFile(storage, fakeGitHub().fetchImpl);
      assert.equal(await refreshLibrusFile(storage, github.fetchImpl), true);
      assert.equal(loadLibrusFile(storage), null);
    }
  });

  it('keeps the last calendar when offline or when GitHub refuses the token', async () => {
    const storage = makeStorage();
    await refreshLibrusFile(storage, fakeGitHub().fetchImpl);
    const offline = async () => { throw new TypeError('Failed to fetch'); };
    assert.equal(await refreshLibrusFile(storage, offline), false);
    assert.equal(await refreshLibrusFile(storage, fakeGitHub({ status: 401 }).fetchImpl), false);
    assert.equal(loadLibrusFile(storage).children.natan.length, 4);
  });

  it('does not call GitHub on a phone that is not connected', async () => {
    const github = fakeGitHub();
    assert.equal(await refreshLibrusFile(makeStorage({ isConnected: false }), github.fetchImpl), false);
    assert.equal(github.calls.length, 0);
  });
});
