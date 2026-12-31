/**
 * Kalendarz: przedmioty każdego dziecka, adres podstrony i data sprawdzianu ('RRRR-MM-DD').
 * Przedmiot bez testDate jest „już za nami”. Tu dopisuje się nowe sprawdziany.
 * topicCount: liczba działów przedmiotu (stare wpisy skarbonki bez działu – patrz learning-coins.js).
 * librus: { subject, keywords } – jak rozpoznać sprawdzian z kalendarz.json (przedmiot jak w Librusie
 * i co najmniej jedno słowo z zakresu). Data z Librusa ma pierwszeństwo przed testDate (patrz applyLibrus).
 */
export const CALENDAR = {
  natan: [
    { id: 'narnia', page: 'polski-narnia', label: 'Polski – Narnia', topicCount: 5, testDate: '2026-12-14', librus: { subject: 'Język polski', keywords: ['narnia', 'lew, czarownica'] } },
    { id: 'muldiv', page: 'matematyka-mnozenie-dzielenie', label: 'Matematyka – mnożenie i dzielenie', topicCount: 6, testDate: '2026-12-17', librus: { subject: 'Matematyka', keywords: ['mnożenie i dzielenie'] } },
    { id: 'english3', page: 'angielski-unit3', label: 'Angielski – Unit 3', topicCount: 7, librus: { subject: 'Język angielski', keywords: ['unit 3'] } },
    { id: 'english', page: 'angielski-unit2', label: 'Angielski – Unit 2', topicCount: 6, librus: { subject: 'Język angielski', keywords: ['unit 2'] } },
    { id: 'nature', page: 'przyroda', label: 'Przyroda', topicCount: 7 },
    { id: 'math', page: 'matematyka', label: 'Matematyka – mnożenie do 100', topicCount: 9 },
  ],
  oliwia: [
    { id: 'english-unit11', page: 'angielski-unit11', label: 'Angielski – Unit 11 Zdrowie', topicCount: 7, testDate: '2026-12-21', addedOn: '2026-12-14', librus: { subject: 'Język angielski', keywords: ['unit 11'] } },
    { id: 'chem-hydrocarbons', page: 'chemia-weglowodory', label: 'Chemia – naturalne źródła węglowodorów', topicCount: 5, testDate: '2026-12-15', addedOn: '2026-12-13', librus: { subject: 'Chemia', keywords: ['węglowodor'] } },
    { id: 'percent', page: 'matematyka-procenty', label: 'Matematyka – procenty', topicCount: 7, testDate: '2026-12-17', librus: { subject: 'Matematyka', keywords: ['procent'] } },
    { id: 'angles', page: 'matematyka-katy', label: 'Matematyka – kąty', topicCount: 6, librus: { subject: 'Matematyka', keywords: ['kąt'] } },
    { id: 'africa', page: 'geografia-afryka', label: 'Geografia – mapa Afryki', topicCount: 1, librus: { subject: 'Geografia', keywords: ['afryk'] } },
    { id: 'bio-evolution', page: 'biologia-ewolucja', label: 'Biologia – ewolucja', topicCount: 6, testDate: '2027-01-12', addedOn: '2026-12-15', librus: { subject: 'Biologia', keywords: ['ewolucj'] } },
    { id: 'chem-alkanes', page: 'chemia-alkany', label: 'Chemia – alkany od metanu do dekanu', topicCount: 5, testDate: '2027-01-19', addedOn: '2026-12-22', librus: { subject: 'Chemia', keywords: ['alkan'] } },
  ],
};

/** Dopisuje do przedmiotów adres podstrony i datę sprawdzianu z kalendarza dziecka (np. z childCalendar). */
export function withCalendar(subjects, calendar) {
  const entries = new Map(calendar.map((entry) => [entry.id, entry]));
  return subjects.map((subject) => ({ ...subject, page: entries.get(subject.id)?.page, testDate: entries.get(subject.id)?.testDate }));
}
