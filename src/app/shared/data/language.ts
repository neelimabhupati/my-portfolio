export type Language = 'de' | 'en';

export const LANGUAGES: readonly Language[] = ['de', 'en'];

const STORAGE_KEY = 'language';

export function getSavedLanguage(): Language {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'de' ? 'de' : 'en';
  } catch {
    return 'en';
  }
}

export function saveLanguage(lang: Language): void {
  try {
    localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    return;
  }
}
