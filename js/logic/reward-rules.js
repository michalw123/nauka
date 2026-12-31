/** Zasady monet (decyzje Michała z 13.12.2026, wymiana z Hermesem: „nowe zasady monet v2”). */
export const RULES = {
  newRulesFrom: '2026-12-14', // od tego dnia nauka liczy się po nowemu; dzień wcześniejszy dostaje więcej z dwóch zasad (LEGACY_RULES)
  topicMinPercent: 80, // dział zaliczony dziś = ukończona runda z działu na tyle procent
  fastAnswerMs: 1200, // szybsza odpowiedź z wyboru to klik bez czytania – nie liczy się jako dobra
  dayMaxCoins: 25, // komplet działów przedmiotu; każdy dział = dayMaxCoins / liczba działów
  weekMaxCoins: 125, // za naukę w jednej puli, tydzień pon–ndz
  totalCapFrom: '2027-01-01', // limit łączny od tego dnia; dni wcześniejsze zostają, jak były, żeby nikomu nie ubyło monet
  dayTotalMaxCoins: 50, // za naukę ze wszystkich pul razem (decyzja Michała po 7e7aed1: 3+ sprawdziany w oknie dawały do ~555 tygodniowo)
  weekTotalMaxCoins: 250,
  testStepCoins: 30, // rata za sprawdzian…
  testSteps: 2, // …każda w innym dniu (chyba że test doszedł późno, patrz lateDays)
  testMinAnswers: 20,
  readyPercent: 90,
  windowDays: 7, // raty i „skupienie” tylko od testDate − windowDays do testDate
  lateDays: 2, // test w apce mniej niż tyle dni przed sprawdzianem → obie raty mogą być jednego dnia
};

/** Zasady sprzed RULES.newRulesFrom: dzień nauki za rundę od 10 pytań na 70%, najwyżej 5 dni w tygodniu. */
export const LEGACY_RULES = {
  roundMinAnswers: 10,
  roundMinPercent: 70,
  dayCoins: 25,
  weekMaxDays: 5,
};
