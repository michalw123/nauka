/** Ujednolica zapis: wielkość liter, apostrofy, spacje, kropkę na końcu i polskie znaki. */
export function normalizeText(value) {
  return value
    .trim()
    .toLowerCase()
    .replace(/[’‘`´]/g, "'")
    .replace(/ł/g, 'l')
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replace(/\s+/g, ' ')
    .replace(/[.!?]+$/, '')
    .trim();
}
