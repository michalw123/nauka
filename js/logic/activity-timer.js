/**
 * Czas aktywnej nauki w rundzie. Biegnie, gdy karta jest widoczna i od ostatniej interakcji minęło najwyżej IDLE_LIMIT_MS.
 * Czas od poprzedniej odpowiedzi do odpowiedzi „na szybko” (isFast) przepada.
 * now: zegar w milisekundach (w testach podstawiany).
 */
export const IDLE_LIMIT_MS = 60_000;
const MILLISECONDS_IN_SECOND = 1000;

export function createActivityTimer({ now = Date.now, isVisible = true } = {}) {
  let isCardVisible = isVisible;
  let lastInteractionMs = now();
  let countedUntilMs = lastInteractionMs;
  let confirmedMs = 0; // czas do ostatniej odpowiedzi
  let pendingMs = 0; // czas od ostatniej odpowiedzi – następna go zatwierdzi albo skasuje

  function countUntilNow() {
    const nowMs = now();
    const activeUntilMs = Math.min(nowMs, lastInteractionMs + IDLE_LIMIT_MS);
    if (isCardVisible) pendingMs += Math.max(0, activeUntilMs - countedUntilMs);
    countedUntilMs = nowMs;
    return nowMs;
  }

  return {
    /** Dziecko coś zrobiło: klik, wpisywanie. */
    interact() {
      lastInteractionMs = countUntilNow();
    },
    setVisible(isNowVisible) {
      countUntilNow();
      isCardVisible = isNowVisible;
    },
    answer(isFast) {
      lastInteractionMs = countUntilNow();
      if (!isFast) confirmedMs += pendingMs;
      pendingMs = 0;
    },
    /** Stan na teraz: { activeSeconds, isPaused }. */
    read() {
      const nowMs = countUntilNow();
      return {
        activeSeconds: Math.floor((confirmedMs + pendingMs) / MILLISECONDS_IN_SECOND),
        isPaused: !isCardVisible || nowMs - lastInteractionMs > IDLE_LIMIT_MS,
      };
    },
  };
}
