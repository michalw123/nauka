# Nauka – trener dla Natana i Oliwii

Stan na 31.12.2026. Ten plik opisuje całość rozwiązania, żeby dało się je dalej rozwijać lokalnie.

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
- `js/data/calendar.js` – **kalendarz sprawdzianów** obojga dzieci: `{ id, page, label, topicCount, testDate?, addedOn?, librus? }`. Tu dopisuje się nowe sprawdziany. Przedmiot bez `testDate` jest „już za nami”. Daty z Librusa nadpisują `testDate` (sekcja „Kalendarz z Librusa”).
- `js/logic/reward-rules.js` – zasady monet (`RULES`, stare `LEGACY_RULES`).
- `js/logic/rewards.js` – skarbonka: saldo, nagrody, premie. Monety za naukę w `learning-coins.js`, raty za sprawdziany w `test-awards.js`.
- `js/logic/rewards-store.js` – zapis/odczyt skarbonki w `localStorage` (`skarbonka-<dziecko>`), `recordRound`.
- `js/logic/rewards-sync.js` – synchronizacja z GitHubem (`nauka-dane`).
- `js/logic/game-time.js` – ocena rundy i minuty grania (sekcja „Czas nauki i minuty grania”); `activity-timer.js` – czas aktywnej nauki, zegar w `js/ui/study-clock.js`, kafelek i karta rodzica w `js/ui/game-time-view.js`.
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

Pomocnicy: `makeTopic` (`nature-builders.js`: `pick`, `write`, `classify`, `skip` – zajmuje numer usuniętego pytania, żeby id dalszych się nie zmieniły) dla pytań opisowych, `makeNumberTopic` (`number-builders.js`: `ask(text, wynik, rozwiązanie, typoweBłędy)`) dla rachunkowych – tworzy od razu wersję do wyboru i do wpisania. `check-answer.js` ignoruje wielkość liter, polskie znaki i kropkę na końcu.

### Jak dodać nowy test

1. Plik `js/data/<dziecko>/<nazwa>-questions.js` z tematami i pytaniami.
2. Natan: dopisać przedmiot do `SUBJECTS` w `subjects.js` i stworzyć `natan/<slug>/index.html` (kopia istniejącej podstrony ze zmienionym `id`). Oliwia: wyeksportować obiekt przedmiotu, stworzyć `oliwia/<slug>/index.html` i dopisać kartę w `oliwia/index.html`.
3. Dopisać wpis w `js/data/calendar.js` z `page`, `testDate`, `addedOn` (dzień dodania testu – reguła spóźnionych materiałów) i `librus: { subject, keywords }` (przedmiot jak w Librusie, słowa z zakresu).
4. `npm test`.

## Skarbonka – zasady (RULES w reward-rules.js)

Decyzje Michała z 13.12.2026 („nowe zasady monet v2” w wymianie z Hermesem), obowiązują od pon 14.12.2026 (`RULES.newRulesFrom`). Test akceptacyjny z przykładem tygodnia: `js/logic/rewards-acceptance.test.js`.

- **Nauka za działy (`learning-coins.js`):** dział zaliczony dziś = ukończona runda z działu na min. 80% → 25 / liczba działów przedmiotu. Ten sam dział drugi raz tego dnia nic nie dodaje. Mieszanka albo test na min. 80% = wszystkie działy (25). „Powtórz moje błędy” – 0. Zaokrąglenie w dół dopiero na sumie dnia puli (komplet działów = równo 25).
- **Pule:** przedmiot ze sprawdzianem w oknie ma własną pulę – max 25 dziennie i 125 tygodniowo (pon–ndz); dwa przedmioty ze sprawdzianami = do 50 dziennie. Bez sprawdzianu w oknie – jedna pula ogólna (25 / 125). **Wszystkie pule razem: max 50 dziennie i 250 tygodniowo** od 1.01.2027 (`RULES.totalCapFrom`; wcześniejsze dni bez zmian, żeby nie ubyło zarobionych monet); gdy limit łączny tnie, wygrywają działy zaliczone wcześniej tego dnia. Pula zapisuje się przy rundzie (`pool`), żeby późniejsza zmiana kalendarza nie zmieniała zarobionych monet.
- **Wpis rundy:** `topic` (id działu, `'mix'`, `'test'`, `'mistakes'`), `topicCount` (liczba działów z chwili rundy), `pool`. Stare wpisy bez `topic` = jeden dział; ich `topicCount` z `calendar.js` (test pilnuje zgodności z przedmiotami).
- **Odpowiedź z wyboru kliknięta w mniej niż 1,2 s** nie liczy się jako dobra (strzelanie).
- **Okno 7 dni:** od `testDate − 7` do `testDate`. Gdy dziś jest w oknie jakiegoś sprawdzianu, monety za naukę są tylko za przedmioty z takim sprawdzianem (skupienie).
- **Sprawdziany i kartkówki (też odpytywanie, dyktando, test) z testem w apce (`test-awards.js`):** 60 monet = 2 raty po 30 za cały sprawdzian, bez limitu łącznego. Rata = pełny test (20 pytań) na min. 90% w oknie, każda w innym dniu. Bez puli i bez dzielenia. Przedmiot może mieć kilka sprawdzianów (każdy wpis z Librusa osobno); wynik idzie do najbliższego. Wpis bez testu w apce i `praca` – 0 monet.
- **Spóźnione materiały:** test w apce mniej niż 2 dni przed sprawdzianem (późniejsza z: `addedOn` w `calendar.js` i `firstSeen` z `kalendarz.json` – dzień, w którym skrypt pierwszy raz zobaczył wpis w Librusie; `seenOn` z telefonu tylko, gdy brak `firstSeen`) → obie raty mogą być jednego dnia.
- **Zdobyte monety nigdy nie maleją:** raty zapisują się na stałe w `state.awards` z kwotą z dnia zdobycia (stare raty bez `testDate` przypisują się do najbliższego sprawdzianu przedmiotu i nie wypłacają się drugi raz). Dzień sprzed 14.12 dostaje więcej z dwóch zasad: starej (`LEGACY_RULES`: 25 za dzień z rundą od 10 pytań na 70%, najwyżej 5 dni) i nowej.
- **Ekran przedmiotu:** przy teście „🪙 Gotowy na sprawdzian: 1/2 × 30” (w oknie), na kafelku działu wynik ostatniej ukończonej rundy i „✅ dziś”, gdy dział jest dziś zaliczony.
- **Nagrody:** dziecko stuka „Chcę odebrać” (monety się rezerwują), rodzic zatwierdza albo odrzuca na swojej stronie. Dzieci nie mają PIN-u. Domyślne: lody 60, pizza 150, kino/basen 300, karnet Fortnite (Natan) / kosmetyki (Oliwia) 500.
- **Premie i kary** dodaje rodzic ręcznie.

Stan skarbonki (`localStorage`, klucz `skarbonka-<dziecko>`, ten sam kształt w plikach JSON w `nauka-dane`):

```js
{ rewards: [{ id, name, price }], settingsAt,
  activity: [{ day, at, kind: 'practice'|'test', correct, total, label, subjectId, focus, fast, topic, topicCount, pool, activeSeconds?, grade?, stage? }], // trzy ostatnie: Natan, od wersji z minutami grania
  awards:   [{ at, day, subjectId, testDate, step, coins, label }],   // testDate od 14.12.2026
  bonuses:  [{ at, coins, reason }],
  requests: [{ at, rewardId, name, price }],
  redeemed: [{ at, approvedAt, rewardId, name, price }],
  rejected: [{ at }] }
```

Saldo liczy się zawsze od nowa z tych list (`walletOf`). Zmiana `RULES` działa na dni od `newRulesFrom`; przy kolejnej zmianie zasad trzeba zamrozić stare dni tak samo (przesunąć `newRulesFrom`, stare zasady do `LEGACY_RULES`), żeby nikt nie stracił monet.

## Czas nauki i minuty grania (tylko Natan)

Decyzja Michała z 31.12.2026. Osobny licznik – nie rusza monet. Włącza go `hasGameTime` w `CHILDREN` (`rewards.js`).

- **Zegar w rundzie:** biegnie, gdy karta jest widoczna i od ostatniej interakcji minęło najwyżej 60 s; potem „pauza”. Czas od poprzedniej odpowiedzi do odpowiedzi `isFast` przepada. Sesja ma pole `activeSeconds` (obok `durationSeconds`).
- **Ocena rundy:** 6 = 100%, 5 od 90%, 4 od 75%, 3 od 60%, 2 od 50%, niżej 1; `isFast` = błędna.
- **Minuty (`GAME_TIME_RULES`):** czas aktywny × 3 × mnożnik (ocena 5–6: 1, 4: 0,75, 1–3: 0,5), suma dnia zaokrąglona w dół. Mniej niż 10 min nauki w dniu = 0. Limit pon–pt 90, sob–nd 120. Bez przenoszenia na następny dzień.
- **Powtórki:** runda działu zaliczonego wcześniej tego samego dnia w tym samym etapie (od 80%) liczy się × 0,25. Etap I i II liczą się osobno (w monetach razem). Test, mieszanka i „błędy” zawsze w całości. Minimum 10 min liczy się z pełnego czasu.
- Liczone z `activity` w skarbonce, więc **tylko z ukończonych rund** (przerwana nie daje minut), tak samo u dziecka i u rodzica. Wpis bez `activeSeconds` = 0 min.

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
- Do monet liczą się dopasowane `sprawdzian`, `kartkowka`, `test`, `odpytywanie`, `dyktando` (każdy wpis to osobny sprawdzian, patrz Skarbonka). `inne` do przedmiotu z apki → karta „Poćwicz w teście”; wpis bez testu w apce → „Brak testu – poproś tatę”; `praca` → „Termin”, bez monet.
- Przy pobraniu telefon dopisuje do wpisów `seenOn` (dzień pierwszego zobaczenia) – do reguły spóźnionych materiałów.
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
