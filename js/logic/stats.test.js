import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { countHints, lastRoundByTopic, scoreSession, sessionsOfSubject, summarizeSessions } from './stats.js';

function answer(questionId, topic, isCorrect, given = 'x') {
  return { questionId, topic, isCorrect, given };
}

const sessions = [
  {
    startedAt: '2026-11-28T10:00:00.000Z',
    durationSeconds: 120,
    answers: [answer('q1', 'time', false, 'half'), answer('q2', 'time', true), answer('q3', 'clothes', false, 'cap')],
  },
  {
    startedAt: '2026-11-28T17:00:00.000Z',
    durationSeconds: 60,
    answers: [answer('q1', 'time', false, 'to'), answer('q3', 'clothes', true)],
  },
  { startedAt: '2026-11-29T09:00:00.000Z', durationSeconds: 30, answers: [answer('q2', 'time', true)] },
];

describe('scoreSession', () => {
  it('counts correct answers and the percentage', () => {
    assert.deepEqual(scoreSession(sessions[0]), { correct: 1, total: 3, percent: 33 });
  });

  it('gives zero percent for a session without answers', () => {
    assert.deepEqual(scoreSession({ answers: [] }), { correct: 0, total: 0, percent: 0 });
  });
});

describe('sessionsOfSubject', () => {
  const mixed = [{ id: 'old' }, { id: 'e', subject: 'english' }, { id: 'n', subject: 'nature' }];

  it('returns only sessions of the given subject', () => {
    assert.deepEqual(sessionsOfSubject(mixed, 'nature').map((session) => session.id), ['n']);
  });

  it('counts sessions saved without a subject as English', () => {
    assert.deepEqual(sessionsOfSubject(mixed, 'english').map((session) => session.id), ['old', 'e']);
  });

  it('returns nothing for a subject without sessions', () => {
    assert.deepEqual(sessionsOfSubject(mixed, 'maths'), []);
  });
});

describe('countHints', () => {
  it('counts only answers given after using a hint', () => {
    const answers = [{ hasUsedHint: true }, { hasUsedHint: false }, { hasUsedHint: true }];
    assert.equal(countHints(answers), 2);
  });

  it('treats answers saved without hint information as no hint', () => {
    assert.equal(countHints([answer('q1', 'time', true)]), 0);
  });

  it('adds hints from all sessions to the summary', () => {
    const hinted = { startedAt: '2026-11-28T10:00:00.000Z', durationSeconds: 5, answers: [{ ...answer('q1', 'time', true), hasUsedHint: true }] };
    assert.equal(summarizeSessions([hinted, hinted]).totalHints, 2);
  });
});

describe('summarizeSessions', () => {
  const summary = summarizeSessions(sessions);

  it('adds up answers, time and practice days', () => {
    assert.equal(summary.totalAnswers, 6);
    assert.equal(summary.totalCorrect, 3);
    assert.equal(summary.totalSeconds, 210);
    assert.equal(summary.practiceDays, 2);
  });

  it('groups results by topic', () => {
    assert.deepEqual(summary.byTopic, {
      time: { correct: 2, total: 4 },
      clothes: { correct: 1, total: 2 },
    });
  });

  it('remembers the latest result for each question', () => {
    assert.equal(summary.lastResults.get('q1'), false);
    assert.equal(summary.lastResults.get('q3'), true);
  });

  it('lists mistakes from the most frequent, with the last wrong answer', () => {
    assert.deepEqual(summary.mistakes, [
      { questionId: 'q1', wrongCount: 2, lastGiven: 'to' },
      { questionId: 'q3', wrongCount: 1, lastGiven: 'cap' },
    ]);
  });

  it('returns empty statistics when there are no sessions', () => {
    const empty = summarizeSessions([]);
    assert.equal(empty.totalAnswers, 0);
    assert.deepEqual(empty.mistakes, []);
    assert.deepEqual(empty.byTopic, {});
  });
});

describe('lastRoundByTopic', () => {
  const answer = (isCorrect) => ({ questionId: 'q', topic: 'pc-of', isCorrect });
  const round = (mode, topic, results, plannedCount = results.length) => ({ mode, topic, plannedCount, answers: results.map(answer) });

  it('shows the score of the last finished practice round of a topic', () => {
    const result = lastRoundByTopic([round('practice', 'pc-of', [true, false]), round('practice', 'pc-of', [true, true, true, false])]);
    assert.deepEqual(result['pc-of'], { correct: 3, total: 4 });
  });

  it('ignores a round left in the middle, a test and a mixed round', () => {
    const result = lastRoundByTopic([
      round('practice', 'pc-of', [true, true]),
      round('practice', 'pc-of', [false], 10),
      round('test', 'all', [false, false]),
    ]);
    assert.deepEqual(result['pc-of'], { correct: 2, total: 2 });
    assert.equal(lastRoundByTopic([round('practice', 'pc-of', [false], 10)])['pc-of'], undefined);
  });
});
