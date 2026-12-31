import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { addDays, dayKey, isWeekend, weekKey } from './days.js';

describe('days', () => {
  it('finds Monday of the week', () => {
    assert.equal(weekKey('2026-12-14'), '2026-12-14');
    assert.equal(weekKey('2026-12-20'), '2026-12-14');
    assert.equal(weekKey('2026-12-21'), '2026-12-21');
  });

  it('moves a day across months and years in both directions', () => {
    assert.equal(addDays('2026-12-16', -7), '2026-12-09');
    assert.equal(addDays('2026-12-30', 3), '2027-01-02');
    assert.equal(dayKey(new Date(2026, 0, 5, 23, 59)), '2026-01-05');
  });

  it('knows Saturday and Sunday', () => {
    assert.deepEqual(['2027-01-01', '2027-01-02', '2027-01-03', '2027-01-04'].map(isWeekend), [false, true, true, false]);
  });
});
