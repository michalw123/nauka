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
