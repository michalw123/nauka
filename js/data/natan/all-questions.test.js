import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { checkAnswer } from '../../logic/check-answer.js';
import { buildGapPair, withLongForm } from '../builders/question-builders.js';
import { ALL_QUESTIONS, TOPICS } from './all-questions.js';

const TEST_SIZE = 20;
const topicIds = TOPICS.map((topic) => topic.id);

describe('question bank', () => {
  it('has unique question ids', () => {
    const ids = ALL_QUESTIONS.map((question) => question.id);
    assert.equal(new Set(ids).size, ids.length);
  });

  it('gives every question a known topic, a type, an answer and a hint', () => {
    for (const question of ALL_QUESTIONS) {
      assert.ok(topicIds.includes(question.topic), question.id);
      assert.ok(['choice', 'type', 'order'].includes(question.type), question.id);
      assert.ok(question.answers.length > 0 && question.answers[0].length > 0, question.id);
      assert.ok(question.hint.length > 0, question.id);
    }
  });

  it('never offers a wrong option that would be accepted as correct', () => {
    const choices = ALL_QUESTIONS.filter((question) => question.type === 'choice');
    for (const question of choices) {
      assert.ok(question.distractors.length > 0, question.id);
      for (const distractor of question.distractors) {
        assert.equal(checkAnswer(question, distractor).isCorrect, false, `${question.id}: ${distractor}`);
      }
    }
  });

  it('has enough questions in every topic to fill a 20-question test', () => {
    assert.equal(TOPICS.reduce((sum, topic) => sum + topic.testCount, 0), TEST_SIZE);
    for (const topic of TOPICS) {
      const count = ALL_QUESTIONS.filter((question) => question.topic === topic.id).length;
      assert.ok(count >= topic.testCount, topic.id);
    }
  });
});

describe('question builders', () => {
  it('adds the long form for contracted answers', () => {
    assert.deepEqual(withLongForm("they aren't"), ["they aren't", 'they are not']);
    assert.deepEqual(withLongForm("'m not"), ["'m not", 'am not']);
  });

  it('leaves answers without a contraction unchanged', () => {
    assert.deepEqual(withLongForm('he is'), ['he is']);
  });

  it('builds a choice and a typing version of a gap question', () => {
    const [pick, write] = buildGapPair({
      id: 'x', topic: 'negatives', text: 'He ___ shy.', answer: "isn't",
      distractors: ["aren't"], hint: 'h', typePrompt: 'p',
    });
    assert.equal(pick.type, 'choice');
    assert.equal(write.type, 'type');
    assert.deepEqual(write.answers, ["isn't", 'is not']);
  });
});
