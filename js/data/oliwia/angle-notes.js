/** Ściąga do kartkówki z kątów: najważniejsze reguły, w kolejności tematów. */
export const ANGLE_NOTES = [
  {
    title: '1. Rodzaje kątów',
    points: [
      'ostry – mniej niż 90°',
      'prosty – dokładnie 90°',
      'rozwarty – więcej niż 90°, mniej niż 180°',
      'półpełny – dokładnie 180° (ramiona tworzą prostą)',
      'wklęsły – więcej niż 180°, mniej niż 360°',
      'pełny – 360°, zerowy – 0°',
      'Kąt wypukły i wklęsły o tych samych ramionach mają razem 360°.',
    ],
  },
  {
    title: '2. Kąty wierzchołkowe i przyległe',
    figures: [{ kind: 'cross', labels: { a: 'α', b: 'β', c: 'α', d: 'β' } }],
    points: [
      'Wierzchołkowe leżą naprzeciw siebie (jak w literze X) – są RÓWNE.',
      'Przyległe leżą obok siebie na prostej – mają RAZEM 180°.',
      'Przy przecięciu dwóch prostych są tylko dwie miary: α i β = 180° − α.',
      'Kąty wokół jednego punktu mają razem 360°.',
    ],
  },
  {
    title: '3. Kąty odpowiadające i naprzemianległe',
    figures: [{ kind: 'parallel', top: { a: 'α', c: 'γ' }, bottom: { a: 'β' } }],
    points: [
      'Odpowiadające (α i β) – w tym samym miejscu przy obu prostych.',
      'Naprzemianległe (γ i β) – po przeciwnych stronach prostej przecinającej (litera Z).',
      'Gdy proste a i b są RÓWNOLEGŁE, kąty odpowiadające są równe i naprzemianległe są równe.',
      'Gdy proste nie są równoległe – te równości nie zachodzą.',
      'Sposób na zadanie: przenieś znany kąt na drugą prostą, potem użyj kątów przyległych (180°) lub wierzchołkowych.',
    ],
  },
  {
    title: '4. Trójkąty',
    figures: [
      { kind: 'triangle', shape: 'isosceles', labels: { A: 'α', B: 'α', C: 'γ' } },
      { kind: 'triangle', labels: { A: 'α' }, altitude: 'C', letters: true },
    ],
    points: [
      'Suma kątów każdego trójkąta: 180°.',
      'Równoboczny: każdy kąt ma 60°.',
      'Równoramienny: kąty przy podstawie są równe. Kąt przy podstawie = (180° − γ) : 2, kąt między ramionami = 180° − 2α.',
      'Prostokątny: kąty ostre mają razem 90°.',
      'Ostrokątny – wszystkie kąty ostre; rozwartokątny – jeden kąt rozwarty.',
      'Wysokość jest prostopadła do boku (90°) – odcina trójkąt prostokątny, np. kąt ACD = 90° − α.',
      'Dwusieczna dzieli kąt na dwa równe kąty.',
    ],
  },
  {
    title: '5. Czworokąty',
    figures: [
      { kind: 'quad', shape: 'parallelogram', labels: { A: 'α', B: 'β', C: 'α', D: 'β' } },
      { kind: 'quad', shape: 'trapezoid', labels: { A: 'α', B: 'γ', C: 'δ', D: 'β' } },
      { kind: 'quad', shape: 'kite', labels: { B: 'β', D: 'β' } },
    ],
    points: [
      'Suma kątów każdego czworokąta: 360°.',
      'Równoległobok: dwie pary boków równoległych; kąty przeciwległe równe; kąty przy jednym boku razem 180° (α + β = 180°).',
      'Romb: równoległobok o wszystkich bokach równych; przekątne prostopadłe i dzielą kąty na pół.',
      'Trapez: co najmniej jedna para boków równoległych; kąty przy ramieniu razem 180° (α + β = 180°, γ + δ = 180°).',
      'Trapez równoramienny: kąty przy tej samej podstawie są równe.',
      'Deltoid: dwie pary sąsiednich boków równych; jedna para równych kątów (między bokami różnej długości); przekątne prostopadłe. Romb też jest deltoidem.',
    ],
  },
  {
    title: '6. Zadania z literami',
    points: [
      'Oznacz najmniejszy kąt literą (np. α), pozostałe zapisz za jej pomocą.',
      'Ułóż równanie: trójkąt = 180°, czworokąt = 360°, kąty przyległe = 180°.',
      'Przykład: kąty α, α + 20°, 3α → 5α + 20° = 180° → 5α = 160° → α = 32°.',
      'Gdy odejmujesz całe wyrażenie, weź je w nawias: 180° − α − (α + 10°) = 170° − 2α.',
      'Na końcu sprawdź, czy kąty dają właściwą sumę.',
    ],
  },
];
