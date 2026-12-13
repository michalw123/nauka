import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { makeAngleTopic } from './angle-builders.js';

const TASK = { text: 'Ile ma α?', answer: 64, wrong: [116, 26], rule: 'Wierzchołkowe są równe.', steps: 'α = 64°.', figure: { kind: 'cross', labels: { a: '64°', c: 'α' } } };

describe('makeAngleTopic', () => {
  it('builds a choice and a typed version of a measure task', () => {
    const [choice, typed] = makeAngleTopic('pairs').measure(TASK);
    assert.equal(choice.type, 'choice');
    assert.deepEqual(choice.answers, ['64°']);
    assert.deepEqual(choice.distractors, ['116°', '26°']);
    assert.equal(typed.type, 'type');
    assert.deepEqual(typed.answers, ['64', '64°']);
    assert.equal(typed.hint, 'α = 64°.');
    assert.equal(typed.rule, 'Wierzchołkowe są równe.');
    assert.deepEqual(typed.figure, TASK.figure);
    assert.notEqual(choice.id, typed.id);
  });

  it('builds a choice and a typed version of a naming task without a figure', () => {
    const [choice, typed] = makeAngleTopic('kinds').name({ text: 'Kąt 90°?', answer: 'prosty', distractors: ['ostry'], rule: 'r', steps: 's' });
    assert.deepEqual(choice.answers, ['prosty']);
    assert.deepEqual(typed.answers, ['prosty']);
    assert.equal('figure' in choice, false);
    assert.equal(choice.topic, 'kinds');
  });

  it('throws RangeError when a wrong option equals the answer', () => {
    assert.throws(() => makeAngleTopic('pairs').measure({ ...TASK, wrong: [64, 26] }), RangeError);
  });

  it('throws RangeError when the answer is not a whole number', () => {
    assert.throws(() => makeAngleTopic('pairs').measure({ ...TASK, answer: 64.5 }), RangeError);
  });
});
