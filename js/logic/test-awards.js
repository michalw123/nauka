/**
 * Raty za sprawdziany: każdy sprawdzian z testem w apce jest wart testSteps × testStepCoins.
 * Rata = pełny test na readyPercent w oknie testDate − windowDays … testDate, każda w innym dniu.
 * Przyznane raty zapisują się w state.awards z kwotą z dnia przyznania i nigdy nie maleją.
 */
import { addDays } from './days.js';
import { RULES } from './reward-rules.js';

/**
 * Sprawdziany z kalendarza dziecka: [{ subjectId, label, testDate, availableOn? }].
 * Przedmiot może mieć kilka (tests z Librusa); inaczej jego testDate z calendar.js.
 * availableOn: od kiedy test jest w apce (patrz applyLibrus i addedOn w calendar.js).
 */
export function testsOf(calendar) {
  return calendar
    .flatMap((entry) => (entry.tests ?? (entry.testDate ? [{ testDate: entry.testDate, availableOn: entry.addedOn }] : []))
      .map((test) => ({ subjectId: entry.id, label: entry.label, testDate: test.testDate, availableOn: test.availableOn })))
    .sort((a, b) => a.testDate.localeCompare(b.testDate));
}

/** Czy dzień jest w oknie sprawdzianu (od testDate − windowDays do testDate włącznie). */
export function isInWindow(test, day, rules = RULES) {
  return day >= addDays(test.testDate, -rules.windowDays) && day <= test.testDate;
}

/** Test doszedł do apki później niż lateDays przed sprawdzianem – obie raty wolno zdobyć jednego dnia. */
function isLate(test, rules) {
  return Boolean(test.availableOn) && test.availableOn > addDays(test.testDate, -rules.lateDays);
}

/** Klucz raty; stare raty (sprzed 14.12.2026) nie mają testDate. */
export function awardKey(award) {
  return `${award.subjectId}|${award.testDate ?? ''}|${award.step}`;
}

/** Stara rata bez testDate należy do najbliższego sprawdzianu tego przedmiotu od dnia przyznania (albo ostatniego). */
function withTestDates(awards, tests) {
  return awards.map((award) => {
    if (award.testDate) return award;
    const own = tests.filter((test) => test.subjectId === award.subjectId);
    const owner = own.find((test) => test.testDate >= award.day) ?? own.at(-1);
    return owner ? { ...award, testDate: owner.testDate } : award;
  });
}

function percentOf(correct, total) {
  return total === 0 ? 0 : Math.round((correct / total) * 100);
}

function isReadyTest(entry, rules) {
  return entry.kind === 'test' && entry.total >= rules.testMinAnswers && percentOf(entry.correct, entry.total) >= rules.readyPercent;
}

/** Dni rat każdego sprawdzianu: slots[step] = dzień albo null. Przyznane raty zajmują swoje miejsca i swoje wyniki. */
function fillSlots(state, tests, awards, rules) {
  const slots = new Map(tests.map((test) => [test, Array(rules.testSteps).fill(null)]));
  const used = new Map();
  const useResult = (subjectId, day) => used.set(`${subjectId}|${day}`, (used.get(`${subjectId}|${day}`) ?? 0) + 1);
  for (const award of awards) {
    const test = tests.find((item) => item.subjectId === award.subjectId && item.testDate === award.testDate);
    if (!test || award.step >= rules.testSteps) continue;
    slots.get(test)[award.step] = award.day;
    useResult(award.subjectId, award.day);
  }
  const ready = state.activity.filter((entry) => isReadyTest(entry, rules)).sort((a, b) => a.at.localeCompare(b.at));
  for (const result of ready) {
    const key = `${result.subjectId}|${result.day}`;
    if ((used.get(key) ?? 0) > 0) {
      used.set(key, used.get(key) - 1); // ten wynik dał już przyznaną ratę
      continue;
    }
    const test = tests.find((item) => item.subjectId === result.subjectId && isInWindow(item, result.day, rules)
      && slots.get(item).includes(null) && (isLate(item, rules) || !slots.get(item).includes(result.day)));
    if (test) slots.get(test)[slots.get(test).indexOf(null)] = result.day;
  }
  return slots;
}

/**
 * Raty za każdy sprawdzian z kalendarza. Przyznane mają kwotę z chwili przyznania, reszta po testStepCoins.
 * Zwraca [{ id, label, testDate, steps: [coins…], share, readyDays: [dzień|null…] }] (readyDays[step]).
 */
export function testShares(state, calendar, rules = RULES) {
  const tests = testsOf(calendar);
  const awards = withTestDates(state.awards ?? [], tests);
  const slots = fillSlots(state, tests, awards, rules);
  const frozen = new Map(awards.map((award) => [awardKey(award), award.coins]));
  return tests.map((test) => {
    const steps = Array.from({ length: rules.testSteps }, (_, step) => frozen.get(awardKey({ ...test, step })) ?? rules.testStepCoins);
    return { id: test.subjectId, label: test.label, testDate: test.testDate, steps, share: steps.reduce((total, coins) => total + coins, 0), readyDays: slots.get(test) };
  });
}

/**
 * Przyznaje na stałe zdobyte raty, których nie ma jeszcze w state.awards.
 * Zwraca ten sam obiekt, gdy nie ma nic nowego.
 */
export function settleAwards(state, calendar, at = new Date(), rules = RULES) {
  const known = new Set(withTestDates(state.awards ?? [], testsOf(calendar)).map(awardKey));
  const fresh = testShares(state, calendar, rules).flatMap((test) => test.readyDays
    .map((day, step) => ({ at: at.toISOString(), day, subjectId: test.id, testDate: test.testDate, step, coins: test.steps[step], label: test.label }))
    .filter((award) => award.day !== null && !known.has(awardKey(award))));
  return fresh.length === 0 ? state : { ...state, awards: [...(state.awards ?? []), ...fresh] };
}
