import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { CALENDAR, withCalendar } from './calendar.js';
import { SUBJECTS } from './natan/subjects.js';
import { ANGLES_SUBJECT } from './oliwia/angles-subject.js';
import { BIOLOGY_EVOLUTION_SUBJECT } from './oliwia/biology-evolution-questions.js';
import { CHEMISTRY_ALKANES_SUBJECT } from './oliwia/chemistry-alkanes-questions.js';
import { CHEMISTRY_SUBJECT } from './oliwia/chemistry-hydrocarbons-questions.js';
import { PERCENT_SUBJECT } from './oliwia/percent-questions.js';

const SUBJECTS_OF = { natan: SUBJECTS, oliwia: [CHEMISTRY_SUBJECT, PERCENT_SUBJECT, ANGLES_SUBJECT, BIOLOGY_EVOLUTION_SUBJECT, CHEMISTRY_ALKANES_SUBJECT] };

describe('calendar', () => {
  it('knows how many topics every subject has, as in its questions', () => {
    for (const [child, subjects] of Object.entries(SUBJECTS_OF)) {
      for (const subject of subjects) {
        assert.equal(CALENDAR[child].find((entry) => entry.id === subject.id)?.topicCount, subject.topics.length, subject.id);
      }
    }
    assert.equal(CALENDAR.oliwia.find((entry) => entry.id === 'africa').topicCount, 1, 'the map is one test');
  });

  it('adds the page and the test date to subjects and leaves unknown ones without them', () => {
    const [known, unknown] = withCalendar([{ id: 'percent' }, { id: 'nope' }], CALENDAR.oliwia);
    assert.equal(known.page, 'matematyka-procenty');
    assert.equal(unknown.page, undefined);
  });
});
