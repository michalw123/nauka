import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { ALL_QUESTIONS } from '../data/natan/all-questions.js';
import { buildHint } from './build-hint.js';

describe('buildHint', () => {
  it('shows the grammar rule when the question has one', () => {
    assert.equal(buildHint({ type: 'choice', answers: ["isn't"], rule: 'he → isn\'t' }), "he → isn't");
  });

  it('shows the first word of a sentence to put in order', () => {
    assert.equal(buildHint({ type: 'order', answers: ['Are you ten?'] }), 'Pierwszy wyraz: Are');
  });

  it('shows the first letter and the number of letters of a single word', () => {
    assert.equal(buildHint({ type: 'type', answers: ['jacket'] }), 'Zaczyna się na „j”, liter: 6');
    assert.equal(buildHint({ type: 'type', answers: ['T-shirt'] }), 'Zaczyna się na „T”, liter: 6');
  });

  it('counts Polish letters and digits in the answer', () => {
    assert.equal(buildHint({ type: 'type', answers: ['wzgórze'] }), 'Zaczyna się na „w”, liter: 7');
    assert.equal(buildHint({ type: 'type', answers: ['300'] }), 'Zaczyna się na „3”, liter: 3');
  });

  it('shows the first letter and the number of words of a longer answer', () => {
    assert.equal(buildHint({ type: 'choice', answers: ['quarter past seven'] }), 'Zaczyna się na „q”, wyrazów: 3');
  });

  it('never gives away the whole answer for any question in the bank', () => {
    for (const question of ALL_QUESTIONS) {
      const hint = buildHint(question);
      assert.ok(hint.length > 0, question.id);
      const isRevealing = question.answers[0].length > 2 && hint.includes(question.answers[0]);
      assert.equal(isRevealing && !question.rule, false, question.id);
    }
  });

  it('throws TypeError for a question without answers', () => {
    assert.throws(() => buildHint({ type: 'type', answers: [] }), TypeError);
  });
});
