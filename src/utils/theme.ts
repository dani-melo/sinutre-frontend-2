
export type Theme = 'sinutre' | 'sinutre-dark';

const THEME_KEY = 'sinutre.theme';

export function getTheme(): Theme {
  const savedTheme = localStorage.getItem(THEME_KEY);

  return savedTheme === 'sinutre-dark'
    ? 'sinutre-dark'
    : 'sinutre';
}

export function setTheme(theme: Theme): void {
  document.documentElement.setAttribute('data-theme', theme);

  localStorage.setItem(THEME_KEY, theme);
}

export function initializeTheme(): void {
  setTheme(getTheme());
}
