# Nauka – trener dla Natana i Oliwii

Stan na 13.12.2026. Ten plik opisuje całość rozwiązania, żeby dało się je dalej rozwijać lokalnie.

## Co to jest

Statyczna strona (GitHub Pages) z testami do nauki przed sprawdzianami, systemem monet za naukę („skarbonka”) i stroną rodzica. Bez builda, bez zależności: czysty HTML + CSS + moduły ES. Testy logiki uruchamia `node --test` (Node 20+).

- Repozytorium z kodem: `michalw123/nauka` (publiczne, gałąź `main`, Pages z katalogu głównego). Do 13.12.2026 nazywało się `unit2-trener`; stare adresy stron nie działają. Wszystkie ścieżki w kodzie są względne.
- Repozytorium na dane: `michalw123/nauka-dane` (prywatne). Trzyma `natan.json` i `oliwia.json`. Do sprawdzenia, czy istnieje; jeśli nie, założyć puste prywatne.

## Adresy

| Co | Adres |
|---|---|
| Wybór dziecka | `https://michalw123.github.io/nauka/` |
| Natan | `…/natan/` (podstrony: `polski-narnia/`, `matematyka-mnozenie-dzielenie/`, `angielski-unit3/`, `angielski-unit2/`, `przyroda/`, `matematyka/`) |
| Oliwia | `…/oliwia/` (podstrony: `chemia-weglowodory/`, `matematyka-procenty/`, `matematyka-katy/`, `geografia-afryka/`) |
| Skarbonka dziecka | `…/skarbonka/?kto=natan` lub `?kto=oliwia` |
| Strona rodzica | `…/rodzic/` |

Podstrony nazywamy `przedmiot-temat`. Zmiana nazwy folderu nie rusza monet ani statystyk – w `localStorage` zapisuje się `id` przedmiotu, nie adres.

## Struktura plików

```
index.html                 wybór: Natan / Oliwia / Dla rodzica
natan/index.html           lista przedmiotów Natana (hub)
natan/<przedmiot>/         jedna strona = jeden przedmiot (startApp z jednym przedmiotem)
oliwia/index.html          hub Oliwii (lista przedmiotów wpisana w pliku)
oliwia/<przedmiot>/        przedmioty na wspólnym silniku (poza mapą Afryki)
oliwia/geografia-afryka/   osobna, samodzielna mapa (własny kod w jednym pliku)
skarbonka/index.html       ekran monet i nagród dziecka
rodzic/index.html          strona rodzica
styles.css                 jeden arkusz dla wszystkiego poza mapą Afryki
js/app.js                  silnik: ekran przedmiotu, ćwiczenia, test, wynik
js/data/calendar.js        kalendarz sprawdzianów obojga dzieci
js/data/natan/             pytania i przedmioty Natana
js/data/oliwia/            pytania i przedmioty Oliwii
js/data/builders/          wspólne helpery do budowania pytań
js/logic/                  czysta logika (z testami *.test.js)
js/ui/                     widoki (DOM budowany funkcją el() z js/ui/dom.js)
```

Najważniejsze moduły:

- `js/data/natan/subjects.js` – przedmioty Natana (`SUBJECTS`): `{ id, label, icon, description, topics, questions }`.
- `js/data/calendar.js` – **kalendarz sprawdzianów** obojga dzieci: `{ id, page, label, testDate?, librus? }`. Tu dopisuje się nowe sprawdziany. Przedmiot bez `testDate` jest „już za nami”. Daty z Librusa nadpisują `testDate` (sekcja „Kalendarz z Librusa”).
- `js/logic/rewards.js` – zasady monet (`RULES`) i cała logika skarbonki.
- `js/logic/rewards-store.js` – zapis/odczyt skarbonki w `localStorage` (`skarbonka-<dziecko>`), `recordRound`.
- `js/logic/rewards-sync.js` – synchronizacja z GitHubem (`nauka-dane`).
- `js/logic/upcoming.js` – podział na „Nadchodzące” i „Już za nami”, etykiety dni.
- `js/ui/subject-view.js` – lista przedmiotów z podziałem na nadchodzące i zwiniętą listę starszych.
- `js/ui/rewards-view.js` – pasek skarbonki, ramka po rundzie, ekran skarbonki dziecka.
- `js/ui/family-panel.js` – strona rodzica.

## Format pytań

Każdy temat musi mieć pytania obu typów (etap I – wybieram, etap II – wpisuję), a `testCount` tematów w przedmiocie sumuje się do 20.

```js
// wybór
{ id, topic, type: 'choice', prompt, text, answers: ['dobra'], distractors: ['zła', …], hint, rule? }
// wpisywanie (answers: wszystkie zaliczane formy, pierwsza wzorcowa)
{ id, topic, type: 'type', prompt, text, answers: ['…'], hint, rule? }
```

Pomocnicy: `makeTopic` (`nature-builders.js`: `pick`, `write`, `classify`) dla pytań opisowych, `makeNumberTopic` (`number-builders.js`: `ask(text, wynik, rozwiązanie, typoweBłędy)`) dla rachunkowych – tworzy od razu wersję do wyboru i do wpisania. `check-answer.js` ignoruje wielkość liter, polskie znaki i kropkę na końcu.

### Jak dodać nowy test

1. Plik `js/data/<dziecko>/<nazwa>-questions.js` z tematami i pytaniami.
2. Natan: dopisać przedmiot do `SUBJECTS` w `subjects.js` i stworzyć `natan/<slug>/index.html` (kopia istniejącej podstrony ze zmienionym `id`). Oliwia: wyeksportować obiekt przedmiotu, stworzyć `oliwia/<slug>/index.html` i dopisać kartę w `oliwia/index.html`.
3. Dopisać wpis w `js/data/calendar.js` z `page`, `testDate` i `librus: { subject, keywords }` (przedmiot jak w Librusie, słowa z zakresu).
4. `npm test`.

## Skarbonka – zasady (RULES w rewards.js)

Cel: równowartość karnetu Fortnite (500 monet) w dwa tygodnie, czyli ok. 100 zł miesięcznie na dziecko. Tydzień (pon–ndz) daje najwyżej 250 monet.

- **Regularność, do 125:** 25 monet za dzień nauki, najwyżej 5 dni w tygodniu.
- **Dzień nauki** = co najmniej jedna runda z min. 10 pytań i celnością min. 70%.
- **Odpowiedź z wyboru kliknięta w mniej niż 1,2 s** nie liczy się jako dobra (strzelanie).
- **Gdy są nadchodzące sprawdziany, monety są tylko za naukę do nich** (flaga `focus` zapisywana przy rundzie).
- **Sprawdziany, do 125:** pula dzielona po równo na sprawdziany z danego tygodnia. Część za sprawdzian w dwóch ratach: test (20 pytań) na 90% w dwóch różnych dniach, najpóźniej w dniu sprawdzianu.
- **Zdobyte monety nigdy nie maleją:** raty zapisują się na stałe w `state.awards` z kwotą z dnia zdobycia. Dodanie sprawdzianu do tygodnia zmienia tylko raty jeszcze niezdobyte.
- **Nagrody:** dziecko stuka „Chcę odebrać” (monety się rezerwują), rodzic zatwierdza albo odrzuca na swojej stronie. Dzieci nie mają PIN-u. Domyślne: lody 60, pizza 150, kino/basen 300, karnet Fortnite (Natan) / kosmetyki (Oliwia) 500.
- **Premie i kary** dodaje rodzic ręcznie.

Stan skarbonki (`localStorage`, klucz `skarbonka-<dziecko>`, ten sam kształt w plikach JSON w `nauka-dane`):

```js
{ rewards: [{ id, name, price }], settingsAt,
  activity: [{ day, at, kind: 'practice'|'test', correct, total, label, subjectId, focus, fast }],
  awards:   [{ at, day, subjectId, step, coins, label }],
  bonuses:  [{ at, coins, reason }],
  requests: [{ at, rewardId, name, price }],
  redeemed: [{ at, approvedAt, rewardId, name, price }],
  rejected: [{ at }] }
```

Saldo liczy się zawsze od nowa z tych list (`walletOf`), więc zmiana `RULES` działa wstecz na dni nauki – tylko `awards` są zamrożone.

## Zapis w GitHubie

- Strona czyta i zapisuje `nauka-dane/<dziecko>.json` przez GitHub Contents API, tokenem zapisanym w `localStorage` (`skarbonka-github`: `{ repo, token, role }`).
- Łączenie wersji (`mergeStates`): listy są sumowane (nic się nie kasuje), lista nagród brana z nowszego `settingsAt`, przy dwóch wersjach tej samej raty zostaje wyższa kwota.
- Synchronizacja odpala się przy otwarciu strony i po każdej rundzie lub zmianie. Bez internetu dane zostają na telefonie i wysyłają się później.

Uruchomienie (jednorazowo, **jeszcze niezrobione**):

1. Fine-grained token: dostęp tylko do `nauka-dane`, uprawnienie Contents: Read and write.
2. Wkleić go na `…/rodzic/` na telefonie rodzica.
3. Przy każdym dziecku „Połącz telefon dziecka” → skopiować link i otworzyć go raz na telefonie dziecka (link ma token w `#polacz=`, strona go zapisuje i usuwa z adresu).

Znane ograniczenia: token leży w przeglądarce dziecka; blokada strony rodzica na telefonie dziecka to tylko rola w `localStorage`, nie hasło. Sprawdzone na udawanym GitHubie w testach i w przeglądarce, **nie na prawdziwym repozytorium**.

## Kalendarz z Librusa (`kalendarz.json`)

Ustalone z Hermesem 13.12.2026. Discord odpada jako źródło danych.

- Skrypt Librusa na PC Michała (Hermes, `E:\program\librus`, poza tym repo) codziennie ok. 16:05 nadpisuje `nauka-dane/kalendarz.json`: sprawdziany i terminy obojga dzieci od dziś do +28 dni. Format: `E:\OBSY_MW\Projekty\Nauka\Kontrakt kalendarz.json.md`.
- **Apka ten plik tylko czyta** (`js/logic/librus-sync.js`, tym samym tokenem co skarbonka) i trzyma ostatnią wersję w `localStorage` pod `nauka-kalendarz` (`librus-store.js`). Bez pliku, tokenu albo internetu działa na samym `calendar.js`. `version` > 1 → plik ignorowany.
- Dopasowanie (`librus-calendar.js`): przedmiot w `calendar.js` ma `librus: { subject, keywords }`; wpis pasuje, gdy przedmiot jest ten sam (bez wielkości liter i polskich znaków), a w `scope` jest jedno ze słów. Data z Librusa ma pierwszeństwo przed `testDate`.
- Do monet liczą się tylko dopasowane `sprawdzian` i `test`. Kartkówka itp. do przedmiotu z apki → karta „Poćwicz w teście”; wpis bez testu w apce → „Brak testu – poproś tatę” (nie dzieli puli); `praca` → „Termin”, bez monet.
- Pobieranie odpala się na stronie głównej dziecka (`js/ui/child-hub.js`) i na stronie rodzica.
- Fixture do testów: `tests/fixtures/kalendarz.json`.

## Do zrobienia

1. Rozesłać dzieciom nowe linki (`…/nauka/natan/`, `…/nauka/oliwia/`).
2. Token + połączenie telefonów (kroki wyżej), sprawdzić zapis na prawdziwym `nauka-dane`.
3. Kalendarz z Librusa: odczyt w apce jest; czeka na pierwszy prawdziwy `kalendarz.json` (Michał doda token dla skryptu Hermesa). Sprawdzić dopasowanie na prawdziwych wpisach.
4. Sobotnie info dla rodzica (do których sprawdzianów jest test, do których trzeba zebrać materiały) – robi skrypt Hermesa na Telegramie, nie ta apka.
5. Nowy sprawdzian bez testu: Librus pokaże go dzieciom jako „brak testu”, test i wpis w `calendar.js` (z `librus`) dalej dodajemy ręcznie.
6. Chemia Oliwii (wtorek 15.12) – test jest (`oliwia/chemia-weglowodory/`, wsad od Hermesa z podręcznika, rozdz. 17); do korekty po karcie pracy.
7. Narnia powstała z samej książki, procenty z typowych zadań egzaminacyjnych – do korekty po materiałach od nauczycieli.

## Zasady pracy z kodem

- Polski w interfejsie i komentarzach, angielskie nazwy w kodzie.
- Logika w `js/logic` bez DOM, zawsze z testem. Widoki tylko składają DOM.
- Po zmianie: `npm test`, potem `git push` na `main` – Pages publikuje w 1–2 minuty, przeglądarki trzymają stare pliki do ok. 10 minut.
- Nie zmieniać kluczy `localStorage` (`skarbonka-*` i klucza sesji w `session-store.js`), bo dzieci stracą monety i statystyki.
