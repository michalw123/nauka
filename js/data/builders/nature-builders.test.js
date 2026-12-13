import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { makeTopic } from './nature-builders.js';

describe('nature topic builder', () => {
  it('numbers questions in order and skip keeps the number of a removed question', () => {
    const topic = makeTopic('t', 'hint');
    const first = topic.pick('a', 'yes', ['no']);
    topic.skip();
    const third = topic.write('b', ['ok']);
    assert.equal(first.id, 't-pick-1');
    assert.equal(third.id, 't-write-3');
  });

  it('does not reuse an id for different questions', () => {
    const topic = makeTopic('t', 'hint');
    const ids = [topic.pick('a', 'x', ['y']).id, topic.write('b', ['z']).id];
    assert.equal(new Set(ids).size, ids.length);
  });
});
