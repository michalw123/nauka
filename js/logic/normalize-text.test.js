import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { normalizeText } from './normalize-text.js';

describe('normalize text', () => {
  it('ignores case, Polish letters, extra spaces and a final dot', () => {
    assert.equal(normalizeText('  Naturalne   ŹRÓDŁA węglowodorów. '), 'naturalne zrodla weglowodorow');
  });

  it('keeps different words different', () => {
    assert.notEqual(normalizeText('Matematyka'), normalizeText('Chemia'));
  });
});
