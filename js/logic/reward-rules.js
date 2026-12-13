/** Zasady monet (wariant „A”, decyzje Michała z 13.12.2026). */
export const RULES = {
  newRulesFrom: '2026-12-14', // od tego dnia nauka liczy się po nowemu; wcześniejsze dni po staremu (LEGACY_RULES), żeby nic nie zmalało
  coinsPerQuestion: 2.5, // za każde pytanie w rundzie z wynikiem od roundMinPercent
  roundMinPercent: 70, // strzelanie daje ok. 25%
  fastAnswerMs: 1200, // szybsza odpowiedź z wyboru to klik bez czytania – nie liczy się jako dobra
  dayMaxCoins: 25,
  weekMaxCoins: 125, // za naukę, tydzień pon–ndz
  testStepCoins: 30, // rata za sprawdzian…
  testSteps: 2, // …każda w innym dniu (chyba że test doszedł późno, patrz lateDays)
  testMinAnswers: 20,
  readyPercent: 90,
  windowDays: 7, // raty i „skupienie” tylko od testDate − windowDays do testDate
  lateDays: 2, // test w apce mniej niż tyle dni przed sprawdzianem → obie raty mogą być jednego dnia
};

/** Zasady sprzed RULES.newRulesFrom: dzień nauki za rundę od 10 pytań, najwyżej 5 dni w tygodniu. */
export const LEGACY_RULES = {
  roundMinAnswers: 10,
  dayCoins: 25,
  weekMaxDays: 5,
};
