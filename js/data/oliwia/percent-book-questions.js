// Matematyka kl. 8 – procenty, dział „Z podręcznika” (test 17.12.2026).
// Źródło: podręcznik Oliwii, „VI. Powtórzenie wiadomości ze szkoły podstawowej – 3. Procenty”, s. 246–249
// (zdjęcia: _pliki/Projekty/Nauka/materialy/oliwia/2026-12-17 matematyka procenty). Zadania przepisane własnymi słowami.
// Dokłada to, czego brakowało w percent-questions.js: mnożnik (a = 1,08·b), kolejne zmiany ceny,
// netto z brutto, stosunki, stężenie po dosypaniu, „o ile procent więcej/mniej”, „o 300% więcej”.
import { makeNumberTopic } from '../builders/number-builders.js';

export const PERCENT_BOOK_TOPIC = { id: 'pc-book', label: 'Z podręcznika (s. 246–249)', icon: '📖', testCount: 4 };

const book = makeNumberTopic('pc-book', 'Ustal, co jest całością (100%). Większa o p% to (100 + p)%, mniejsza o p% to (100 − p)% – zapisane jako mnożnik, np. 108% = 1,08.');

export const PERCENT_BOOK_QUESTIONS = [
  ['Liczba a jest o 8% większa od liczby b. Przez ile trzeba pomnożyć b, żeby otrzymać a?', 1.08, '100% + 8% = 108% = 1,08, więc a = 1,08 · b.', [0.08, 1.8]],
  ['Liczba b jest o 8% mniejsza od liczby a. Przez ile trzeba pomnożyć a, żeby otrzymać b?', 0.92, '100% − 8% = 92% = 0,92, więc b = 0,92 · a.', [0.08, 1.08, 0.8]],
  ['Liczba a jest o 15% mniejsza od liczby b. Uzupełnij: a = … · b', 0.85, '100% − 15% = 85% = 0,85, więc a = 0,85 · b.', [1.15, 0.15]],
  ['Liczba 42 stanowi 10,5% pewnej liczby. Jaka to liczba?', 400, '10,5% to 42, więc 1% to 4, a 100% to 400.', [4.41, 420]],
  ['Cenę książki zmniejszono z 25 zł do 18 zł. O ile procent ją obniżono?', 28, 'Obniżka o 7 zł, a 7 z 25 to 0,28 = 28%.', [72, 38]],
  ['Bluza po obniżce o 30% kosztuje 56 zł. Ile złotych kosztowała przed obniżką?', 80, '56 zł to 70% ceny. 1% = 0,80 zł, więc 100% = 80 zł.', [72.8, 16.8]],
  ['Cena brutto korali to 24,60 zł, a VAT wynosi 23%. Ile złotych wynosi cena netto?', 20, 'Brutto to 123% ceny netto: 24,60 : 1,23 = 20 zł. (Nie odejmuj 23% od ceny brutto!)', [18.94, 30.26]],
  ['Przed sezonem cenę nart podniesiono o 15%, a po sezonie nową cenę obniżono o 10%. O ile procent cena wzrosła w porównaniu z początkową?', 3.5, '1,15 · 0,9 = 1,035, czyli 103,5% ceny początkowej – wzrost o 3,5%.', [5, 25]],
  ['Cenę rakiety podniesiono o 15%, a potem obniżono o 15%. Ile procent ceny początkowej wynosi cena końcowa?', 97.75, '1,15 · 0,85 = 0,9775 = 97,75%. Cena końcowa NIE jest równa początkowej – obniżkę liczymy od wyższej ceny.', [100, 85]],
  ['Agnieszka dostaje 20 zł kieszonkowego, a Tomek 15 zł. O ile procent kieszonkowe Tomka jest mniejsze od kieszonkowego Agnieszki?', 25, 'Różnica 5 zł. Porównujemy do Agnieszki (20 zł = 100%): 5 z 20 = 25%.', [33, 5]],
  ['Agnieszka dostaje 20 zł kieszonkowego, a Tomek 15 zł. O ile procent kieszonkowe Agnieszki jest większe od kieszonkowego Tomka? Zaokrąglij do całości.', 33, 'Różnica 5 zł. Porównujemy do Tomka (15 zł = 100%): 5 z 15 = 1/3 ≈ 33%.', [25, 5]],
  ['Alkohol zmieszano z wodą w stosunku 2 : 3. Ile procent roztworu stanowi alkohol?', 40, 'Razem 5 części, alkohol to 2 z nich: 2/5 = 40%.', [67, 60]],
  ['Mama rozpuściła 10 g soli w 150 g wody. Ile procent masy solanki stanowi sól?', 6.25, 'Solanka waży 150 + 10 = 160 g. 10 : 160 = 0,0625 = 6,25% (czyli 6¼%).', [6.67, 15]],
  ['W 320-gramowej paczce są orzechy laskowe i włoskie w stosunku wagowym 3 : 5. Ile gramów orzechów laskowych jest w paczce?', 120, 'Razem 8 części: 320 : 8 = 40 g, laskowe to 3 · 40 = 120 g.', [200, 96]],
  ['W sklepie płacisz tylko 4/5 starej ceny. O ile procent obniżono cenę?', 20, '4/5 = 80% starej ceny, więc obniżka wynosi 100% − 80% = 20%.', [80, 45]],
  ['W sklepie płacisz 75% starej ceny. O ile procent obniżono cenę?', 25, 'Płacisz 75%, więc obniżka to 100% − 75% = 25%.', [75, 7.5]],
  ['Jedna liczba jest o 300% większa od drugiej. Ile razy jest od niej większa?', 4, '100% + 300% = 400%, czyli 4 razy tyle.', [3, 300]],
  ['Kierownik zarabia 5000 zł, a magazynier o 30% mniej. Ile złotych zarabia magazynier?', 3500, '30% z 5000 zł = 1500 zł, więc 5000 − 1500 = 3500 zł.', [1500, 4970]],
  ['Zysk ze sprzedaży jednej płyty to 8% jej ceny, a płyta kosztuje 40 zł. Ile najmniej płyt trzeba sprzedać, żeby zarobić co najmniej 1800 zł?', 563, 'Zysk z płyty: 8% z 40 zł = 3,20 zł. 1800 : 3,20 = 562,5, więc trzeba sprzedać 563 płyty.', [562, 45]],
].flatMap((task) => book.ask(...task));
