import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { buildHint } from '../../logic/build-hint.js';
import { STAGE_PICK, STAGE_WRITE, filterByStage } from '../../logic/build-session.js';
import { checkAnswer } from '../../logic/check-answer.js';
import { CHEMISTRY_ALKANES_SUBJECT } from './chemistry-alkanes-questions.js';

describe('chemistry alkanes subject', () => {
  const { topics, questions } = CHEMISTRY_ALKANES_SUBJECT;

  it('has unique ids and fills a 20-question test and both stages in every topic', () => {
    assert.equal(new Set(questions.map((question) => question.id)).size, questions.length);
    assert.equal(topics.reduce((sum, topic) => sum + topic.testCount, 0), 20);
    for (const topic of topics) {
      const own = questions.filter((question) => question.topic === topic.id);
      assert.ok(filterByStage(own, STAGE_PICK).length >= topic.testCount, topic.id);
      assert.ok(filterByStage(own, STAGE_WRITE).length >= topic.testCount, topic.id);
    }
  });

  it('gives every question a known topic, a hint and three wrong options that are never accepted', () => {
    const topicIds = new Set(topics.map((topic) => topic.id));
    for (const question of questions) {
      assert.ok(topicIds.has(question.topic), question.id);
      assert.ok(buildHint(question).length > 0, question.id);
      assert.doesNotMatch(question.text, /NaN|undefined/, question.id);
      if (question.type !== 'choice') continue;
      assert.equal(question.distractors.length, 3, question.id);
      assert.equal(new Set(question.distractors).size, 3, question.id);
      for (const wrong of question.distractors) assert.equal(checkAnswer(question, wrong).isCorrect, false, `${question.id}: ${wrong}`);
    }
  });

  it('never gives the typed answer away in the 💡 hint', () => {
    for (const question of questions.filter((item) => item.type === 'type' && item.rule)) {
      for (const answer of question.answers) {
        assert.ok(!new RegExp(`(^|[^\\d])${answer.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}([^\\d]|$)`).test(question.rule) || !/^\d+$/.test(answer), `${question.id}: ${answer}`);
      }
    }
  });

  it('accepts formulas typed with plain digits and every listed form of a typed answer', () => {
    const heptane = questions.find((question) => question.type === 'type' && question.answers.includes('C7H16'));
    assert.equal(checkAnswer(heptane, 'c7h16').isCorrect, true);
    assert.equal(checkAnswer(heptane, 'C7H14').isCorrect, false);
    for (const question of questions.filter((item) => item.type === 'type')) {
      for (const form of question.answers) assert.equal(checkAnswer(question, form).isCorrect, true, `${question.id}: ${form}`);
    }
  });
});
