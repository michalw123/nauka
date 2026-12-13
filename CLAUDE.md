# Nauka – trener dla Natana i Oliwii

Pełny opis projektu (adresy, struktura, zasady monet, format pytań, „Do zrobienia”): **`PROJEKT.md`** – przeczytaj przed pracą.

## Zasady

- Statyczna strona bez builda i bez zależności: HTML + CSS + moduły ES. Nie dodawaj bibliotek.
- Polski w interfejsie i komentarzach, angielskie nazwy w kodzie.
- Logika w `js/logic` bez DOM, zawsze z testem obok (`*.test.js`). Widoki w `js/ui` tylko składają DOM.
- Przed i po zmianie: `npm test` (Node 20+, `node --test`).
- **Nie zmieniaj** kluczy `localStorage` (`skarbonka-*`, `unit2-trener-sessions`, `afryka-oliwia-*`) ani `id` przedmiotów – dzieci stracą monety i statystyki. Nazwy folderów podstron można zmieniać.

## Gałęzie i publikacja

- **Push na `main` publikuje stronę dzieciom** (GitHub Pages, 1–2 min). Nie pushuj na `main` bez wyraźnej zgody.
- Większe zmiany na `feature/<nazwa>` – push na taką gałąź niczego nie publikuje. Po akceptacji: merge do `main` i push.
- Skilli `/zmiana` i `/workspace-setup` tu nie używamy (są pod RespowerUP: `develop`, VM, PHP).

## Wymiana z Hermesem

- Folder wymiany: `E:\OBSY_MW\Projekty\Nauka\wymiana\` (zasady w `README.md` tam).
- Na początku sesji przeczytaj nowe pliki w `wymiana\do-vscode\` (od Hermesa: wsady pytań, ustalenia, prośby).
- Odpowiedzi, statusy i pytania do Hermesa zapisuj **tylko** w `wymiana\od-vscode\`, plik `RRRR-MM-DD temat.md`, na górze `Status: nowe` / `w toku` / `zrobione`; przy zrobionym link do commita.
- **Nigdy** nie zapisuj do `do-vscode\` ani nigdzie indziej w `E:\OBSY_MW`.
- Dane runtime (`kalendarz.json`, skarbonki) są w GitHubie `michalw123/nauka-dane`, nie w folderze wymiany. Format: `E:\OBSY_MW\Projekty\Nauka\Kontrakt kalendarz.json.md`.
- Bez tokenów i haseł w plikach wymiany.
