import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { STAGE_PICK, STAGE_WRITE, filterByStage } from '../../logic/build-session.js';
import { layoutFigure } from '../../logic/figure-geometry.js';
import { SUBJECTS } from '../natan/subjects.js';
import { ANGLES_SUBJECT } from './angles-subject.js';

const TEST_SIZE = 20;
const { topics, questions, notes } = ANGLES_SUBJECT;

describe('ANGLES_SUBJECT', () => {
  it('has unique question ids', () => {
    assert.equal(new Set(questions.map((question) => question.id)).size, questions.length);
  });

  it('does not reuse the id of a subject from the main app', () => {
    assert.equal(SUBJECTS.some((subject) => subject.id === ANGLES_SUBJECT.id), false);
  });

  it('plans a test of 20 questions', () => {
    assert.equal(topics.reduce((sum, topic) => sum + topic.testCount, 0), TEST_SIZE);
  });

  it('has enough questions for both stages and the test in every topic', () => {
    for (const topic of topics) {
      const ofTopic = questions.filter((question) => question.topic === topic.id);
      assert.ok(filterByStage(ofTopic, STAGE_PICK).length >= 10, `${topic.id} stage I`);
      assert.ok(filterByStage(ofTopic, STAGE_WRITE).length >= 5, `${topic.id} stage II`);
      assert.ok(ofTopic.length >= topic.testCount, topic.id);
    }
  });

  it('gives every question a hint, an explanation and wrong options that differ from the answer', () => {
    for (const question of questions) {
      assert.ok(question.rule.length > 0 && question.hint.length > 0, question.id);
      assert.equal(topics.some((topic) => topic.id === question.topic), true, question.id);
      if (question.type === 'choice') {
        assert.ok(question.distractors.length >= 1, question.id);
        assert.equal(question.distractors.includes(question.answers[0]), false, question.id);
      }
    }
  });

  it('does not reveal the result in the hint of a measure task', () => {
    for (const question of questions.filter((item) => /^\d+$/.test(item.answers[0]))) {
      assert.equal(new RegExp(`(^|\\D)${question.answers[0]}°`).test(question.rule), false, question.id);
    }
  });

  it('uses only figures that can be drawn', () => {
    const figures = [...questions.map((question) => question.figure), ...notes.flatMap((note) => note.figures ?? [])];
    for (const figure of figures.filter(Boolean)) {
      assert.ok(layoutFigure(figure).segments.length >= 2, JSON.stringify(figure));
    }
  });
});
