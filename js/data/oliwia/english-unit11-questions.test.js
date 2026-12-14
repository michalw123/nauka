import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { buildHint } from '../../logic/build-hint.js';
import { STAGE_PICK, STAGE_WRITE, filterByStage } from '../../logic/build-session.js';
import { checkAnswer } from '../../logic/check-answer.js';
import { CALENDAR } from '../calendar.js';
import { ENGLISH_UNIT11_SUBJECT } from './english-unit11-questions.js';

describe('english unit 11 subject', () => {
  const { topics, questions } = ENGLISH_UNIT11_SUBJECT;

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
      assert.ok(!/NaN|undefined/.test(question.text), question.id);
      if (question.type !== 'choice') continue;
      assert.equal(question.distractors.length, 3, question.id);
      for (const wrong of question.distractors) assert.equal(checkAnswer(question, wrong).isCorrect, false, `${question.id}: ${wrong}`);
    }
  });

  it('accepts every listed form of a typed answer', () => {
    for (const question of questions) {
      for (const form of question.answers) assert.equal(checkAnswer(question, form).isCorrect, true, `${question.id}: ${form}`);
    }
    const pastPerfect = questions.find((question) => question.type === 'type' && question.answers.includes('had stolen'));
    assert.equal(checkAnswer(pastPerfect, 'Had stolen.').isCorrect, true);
    assert.equal(checkAnswer(pastPerfect, 'stole').isCorrect, false);
  });

  it('is in the calendar with the right topic count', () => {
    const entry = CALENDAR.oliwia.find((item) => item.id === ENGLISH_UNIT11_SUBJECT.id);
    assert.equal(entry?.topicCount, topics.length);
    assert.equal(entry.page, 'angielski-unit11');
  });
});
