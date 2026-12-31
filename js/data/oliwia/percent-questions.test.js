import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { buildHint } from '../../logic/build-hint.js';
import { STAGE_PICK, STAGE_WRITE, filterByStage } from '../../logic/build-session.js';
import { checkAnswer } from '../../logic/check-answer.js';
import { makeNumberTopic } from '../builders/number-builders.js';
import { MULDIV_QUESTIONS } from '../natan/muldiv-questions.js';
import { PERCENT_SUBJECT } from './percent-questions.js';

describe('percent subject', () => {
  const { topics, questions } = PERCENT_SUBJECT;

  it('has unique ids and fills a 20-question test and both stages in every topic', () => {
    assert.equal(new Set(questions.map((question) => question.id)).size, questions.length);
    assert.equal(topics.reduce((sum, topic) => sum + topic.testCount, 0), 20);
    for (const topic of topics) {
      const own = questions.filter((question) => question.topic === topic.id);
      assert.ok(filterByStage(own, STAGE_PICK).length >= topic.testCount, topic.id);
      assert.ok(filterByStage(own, STAGE_WRITE).length >= topic.testCount, topic.id);
    }
  });

  it('gives every question a hint and three wrong options that are never accepted', () => {
    for (const question of [...questions, ...MULDIV_QUESTIONS]) {
      assert.ok(buildHint(question).length > 0, question.id);
      assert.ok(!/NaN|undefined|Infinity/.test(question.text + question.hint + question.answers.join()), question.id);
      if (question.type !== 'choice') continue;
      assert.equal(question.distractors.length, 3, question.id);
      for (const wrong of question.distractors) assert.equal(checkAnswer(question, wrong).isCorrect, false, `${question.id}: ${wrong}`);
    }
  });
});

describe('number builder', () => {
  it('accepts the number with a unit and with a dot or a comma', () => {
    const [pick, write] = makeNumberTopic('t', 'r').ask('?', 12.5, 'h', [125]);
    assert.equal(pick.answers[0], '12,5');
    assert.ok(pick.distractors.includes('125'));
    for (const given of ['12,5', '12.5', '12,5%', '12,5 zł']) assert.equal(checkAnswer(write, given).isCorrect, true, given);
    assert.equal(checkAnswer(write, '125').isCorrect, false);
  });
});
describe('percent book topic', () => {
  it('accepts every listed answer', () => {
    for (const q of PERCENT_SUBJECT.questions.filter((x) => x.topic === 'pc-book')) {
      for (const a of q.answers) assert.equal(checkAnswer(q, a).isCorrect, true, `${q.id}: ${a}`);
    }
  });
});
