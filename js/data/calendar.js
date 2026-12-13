/**
 * Kalendarz: przedmioty każdego dziecka, adres podstrony i data sprawdzianu ('RRRR-MM-DD').
 * Przedmiot bez testDate jest „już za nami”. Tu dopisuje się nowe sprawdziany.
 * librus: { subject, keywords } – jak rozpoznać sprawdzian z kalendarz.json (przedmiot jak w Librusie
 * i co najmniej jedno słowo z zakresu). Data z Librusa ma pierwszeństwo przed testDate (patrz applyLibrus).
 */
export const CALENDAR = {
  natan: [
    { id: 'narnia', page: 'polski-narnia', label: 'Polski – Narnia', testDate: '2026-12-14', librus: { subject: 'Język polski', keywords: ['narnia', 'lew, czarownica'] } },
    { id: 'muldiv', page: 'matematyka-mnozenie-dzielenie', label: 'Matematyka – mnożenie i dzielenie', testDate: '2026-12-17', librus: { subject: 'Matematyka', keywords: ['mnożenie i dzielenie'] } },
    { id: 'english3', page: 'angielski-unit3', label: 'Angielski – Unit 3', librus: { subject: 'Język angielski', keywords: ['unit 3'] } },
    { id: 'english', page: 'angielski-unit2', label: 'Angielski – Unit 2', librus: { subject: 'Język angielski', keywords: ['unit 2'] } },
    { id: 'nature', page: 'przyroda', label: 'Przyroda' },
    { id: 'math', page: 'matematyka', label: 'Matematyka – mnożenie do 100' },
  ],
  oliwia: [
    { id: 'chem-hydrocarbons', page: 'chemia-weglowodory', label: 'Chemia – naturalne źródła węglowodorów', testDate: '2026-12-15', addedOn: '2026-12-13', librus: { subject: 'Chemia', keywords: ['węglowodor'] } },
    { id: 'percent', page: 'matematyka-procenty', label: 'Matematyka – procenty', testDate: '2026-12-17', librus: { subject: 'Matematyka', keywords: ['procent'] } },
    { id: 'angles', page: 'matematyka-katy', label: 'Matematyka – kąty', librus: { subject: 'Matematyka', keywords: ['kąt'] } },
    { id: 'africa', page: 'geografia-afryka', label: 'Geografia – mapa Afryki', librus: { subject: 'Geografia', keywords: ['afryk'] } },
  ],
};

/** Dopisuje do przedmiotów adres podstrony i datę sprawdzianu z kalendarza dziecka (np. z childCalendar). */
export function withCalendar(subjects, calendar) {
  const entries = new Map(calendar.map((entry) => [entry.id, entry]));
  return subjects.map((subject) => ({ ...subject, page: entries.get(subject.id)?.page, testDate: entries.get(subject.id)?.testDate }));
}
