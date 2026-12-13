import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { buildHint } from '../../logic/build-hint.js';
import { STAGE_PICK, STAGE_WRITE, filterByStage } from '../../logic/build-session.js';
import { checkAnswer } from '../../logic/check-answer.js';
import { makeTopic } from '../builders/nature-builders.js';
import { SUBJECTS } from './subjects.js';

const TEST_SIZE = 20;
const allQuestions = SUBJECTS.flatMap((subject) => subject.questions);

describe('subjects', () => {
  it('have unique subject, topic and question ids across the whole app', () => {
    for (const ids of [
      SUBJECTS.map((subject) => subject.id),
      SUBJECTS.flatMap((subject) => subject.topics.map((topic) => topic.id)),
      allQuestions.map((question) => question.id),
    ]) {
      assert.equal(new Set(ids).size, ids.length);
    }
  });

  it('give every question a topic of its own subject, an answer and a hint', () => {
    for (const subject of SUBJECTS) {
      const topicIds = subject.topics.map((topic) => topic.id);
      for (const question of subject.questions) {
        assert.ok(topicIds.includes(question.topic), question.id);
        assert.ok(question.answers[0].length > 0, question.id);
        assert.ok(question.hint.length > 0, question.id);
        assert.ok(buildHint(question).length > 0, question.id);
      }
    }
  });

  it('never offer a wrong option that would be accepted as correct', () => {
    for (const question of allQuestions.filter((item) => item.type === 'choice')) {
      assert.ok(question.distractors.length > 0, question.id);
      for (const distractor of question.distractors) {
        assert.equal(checkAnswer(question, distractor).isCorrect, false, `${question.id}: ${distractor}`);
      }
    }
  });

  it('fill a 20-question test and both practice stages in every topic', () => {
    for (const subject of SUBJECTS) {
      assert.equal(subject.topics.reduce((sum, topic) => sum + topic.testCount, 0), TEST_SIZE, subject.id);
      for (const topic of subject.topics) {
        const questions = subject.questions.filter((question) => question.topic === topic.id);
        assert.ok(questions.length >= topic.testCount, topic.id);
        assert.ok(filterByStage(questions, STAGE_PICK).length > 0, topic.id);
        assert.ok(filterByStage(questions, STAGE_WRITE).length > 0, topic.id);
      }
    }
  });
});

describe('makeTopic', () => {
  it('builds choice and typing questions with ids numbered within the topic', () => {
    const topic = makeTopic('demo', 'przypomnienie');
    const pick = topic.pick('Pytanie?', 'tak', ['nie']);
    const write = topic.write('Luka ___.', ['słowo']);
    assert.deepEqual([pick.id, pick.type, write.id, write.type], ['demo-pick-1', 'choice', 'demo-write-2', 'type']);
    assert.equal(pick.hint, 'przypomnienie');
  });

  it('builds one question per pair with the other categories as wrong options', () => {
    const questions = makeTopic('demo', 'h').classify('Co to?', [['a', 'x'], ['b', 'y'], ['c', 'x']]);
    assert.equal(questions.length, 3);
    assert.deepEqual(questions[0].answers, ['x']);
    assert.deepEqual(questions[0].distractors, ['y']);
    assert.equal(questions[0].rule, 'h');
  });

  it('builds no questions from an empty list of pairs', () => {
    assert.deepEqual(makeTopic('demo', 'h').classify('Co to?', []), []);
  });
});
