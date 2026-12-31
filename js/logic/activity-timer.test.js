import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { createActivityTimer } from './activity-timer.js';

/** Timer z ręcznym zegarem: wait(sekundy) przesuwa czas. */
function setup(options = {}) {
  let nowMs = 1_000_000;
  const timer = createActivityTimer({ now: () => nowMs, ...options });
  return { timer, wait: (seconds) => { nowMs += seconds * 1000; } };
}

describe('activity timer', () => {
  it('counts time between answers', () => {
    const { timer, wait } = setup();
    wait(20);
    timer.answer(false);
    wait(30);
    timer.answer(false);
    assert.deepEqual(timer.read(), { activeSeconds: 50, isPaused: false });
  });

  it('stops after 60 s without interaction and starts again with the next one', () => {
    const { timer, wait } = setup();
    wait(60);
    assert.deepEqual(timer.read(), { activeSeconds: 60, isPaused: false });
    wait(240);
    assert.deepEqual(timer.read(), { activeSeconds: 60, isPaused: true });
    timer.interact();
    wait(10);
    assert.deepEqual(timer.read(), { activeSeconds: 70, isPaused: false });
  });

  it('gives the same time no matter how often the clock is read', () => {
    const { timer, wait } = setup();
    for (let second = 0; second < 90; second += 1) {
      wait(1);
      timer.read();
    }
    assert.equal(timer.read().activeSeconds, 60);
  });

  it('keeps running while the child types', () => {
    const { timer, wait } = setup();
    wait(50);
    timer.interact();
    wait(50);
    timer.answer(false);
    assert.equal(timer.read().activeSeconds, 100);
  });

  it('does not count time with the card hidden', () => {
    const { timer, wait } = setup();
    wait(10);
    timer.setVisible(false);
    wait(30);
    assert.deepEqual(timer.read(), { activeSeconds: 10, isPaused: true });
    timer.setVisible(true);
    wait(5);
    assert.deepEqual(timer.read(), { activeSeconds: 15, isPaused: false });
  });

  it('stays paused after a long time in the background until the child does something', () => {
    const { timer, wait } = setup();
    wait(10);
    timer.setVisible(false);
    wait(600);
    timer.setVisible(true);
    wait(5);
    assert.deepEqual(timer.read(), { activeSeconds: 10, isPaused: true });
    timer.interact();
    wait(5);
    assert.deepEqual(timer.read(), { activeSeconds: 15, isPaused: false });
  });

  it('drops the time from the previous answer to a fast answer', () => {
    const { timer, wait } = setup();
    wait(20);
    timer.answer(false);
    wait(15);
    timer.answer(true);
    assert.equal(timer.read().activeSeconds, 20);
    wait(5);
    timer.answer(false);
    assert.equal(timer.read().activeSeconds, 25);
  });
});
