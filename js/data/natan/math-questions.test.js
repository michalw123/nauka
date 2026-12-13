import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { MATH_QUESTIONS, MATH_TOPICS, buildTableQuestions } from './math-questions.js';

describe('buildTableQuestions', () => {
  const questions = buildTableQuestions(7);

  it('builds a choice and a typing question for every product from 7 × 1 to 7 × 10', () => {
    assert.equal(questions.length, 20);
    const typed = questions.filter((question) => question.type === 'type');
    assert.deepEqual(typed.map((question) => question.answers[0]), ['7', '14', '21', '28', '35', '42', '49', '56', '63', '70']);
  });

  it('offers wrong results that are close to, but never equal to, the right one', () => {
    const pick = questions.find((question) => question.id === 'times-7-pick-8');
    assert.equal(pick.text, '7 × 8 = ?');
    assert.deepEqual(pick.answers, ['56']);
    assert.ok(pick.distractors.length >= 3);
    assert.ok(!pick.distractors.includes('56'));
    assert.ok(pick.distractors.includes('63') && pick.distractors.includes('49'));
  });

  it('gives a hint that builds on the previous product without giving the result', () => {
    const write = questions.find((question) => question.id === 'times-7-write-8');
    assert.equal(write.rule, '7 × 7 = 49, dodaj jeszcze 7.');
    assert.equal(questions[0].rule, 'Każda liczba razy 1 to ta sama liczba.');
  });

  it('throws RangeError for a number outside 1–10', () => {
    assert.throws(() => buildTableQuestions(11), RangeError);
    assert.throws(() => buildTableQuestions(0), RangeError);
    assert.throws(() => buildTableQuestions(2.5), RangeError);
  });
});

describe('multiplication subject', () => {
  it('covers the tables from 2 to 10 with results up to 100', () => {
    assert.deepEqual(MATH_TOPICS.map((topic) => topic.id), [2, 3, 4, 5, 6, 7, 8, 9, 10].map((factor) => `times-${factor}`));
    const results = MATH_QUESTIONS.map((question) => Number(question.answers[0]));
    assert.equal(Math.max(...results), 100);
    assert.equal(Math.min(...results), 2);
  });
});
