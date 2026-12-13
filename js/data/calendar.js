/**
 * Kalendarz: przedmioty każdego dziecka, adres podstrony i data sprawdzianu ('RRRR-MM-DD').
 * Przedmiot bez testDate jest „już za nami”. Tu dopisuje się nowe sprawdziany.
 */
export const CALENDAR = {
  natan: [
    { id: 'narnia', page: 'polski-narnia', label: 'Polski – Narnia', testDate: '2026-12-14' },
    { id: 'muldiv', page: 'matematyka-mnozenie-dzielenie', label: 'Matematyka – mnożenie i dzielenie', testDate: '2026-12-17' },
    { id: 'english3', page: 'angielski-unit3', label: 'Angielski – Unit 3' },
    { id: 'english', page: 'angielski-unit2', label: 'Angielski – Unit 2' },
    { id: 'nature', page: 'przyroda', label: 'Przyroda' },
    { id: 'math', page: 'matematyka', label: 'Matematyka – mnożenie do 100' },
  ],
  oliwia: [
    { id: 'chem-hydrocarbons', page: 'chemia-weglowodory', label: 'Chemia – naturalne źródła węglowodorów', testDate: '2026-12-15' },
    { id: 'percent', page: 'matematyka-procenty', label: 'Matematyka – procenty', testDate: '2026-12-17' },
    { id: 'angles', page: 'matematyka-katy', label: 'Matematyka – kąty' },
    { id: 'africa', page: 'geografia-afryka', label: 'Geografia – mapa Afryki' },
  ],
};

/** Dopisuje do przedmiotów dziecka adres podstrony i datę sprawdzianu z kalendarza. */
export function withCalendar(child, subjects) {
  const entries = new Map((CALENDAR[child] ?? []).map((entry) => [entry.id, entry]));
  return subjects.map((subject) => ({ ...subject, page: entries.get(subject.id)?.page, testDate: entries.get(subject.id)?.testDate }));
}
