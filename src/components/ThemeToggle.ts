import { appStore } from '../state/store.js';
import { portfolioBus } from '../utils/eventBus.js';

export function toggleTheme(): 'dark' | 'light' {
  const nextMode = appStore.getState().theme === 'dark' ? 'light' : 'dark';
  appStore.setState({ theme: nextMode });
  portfolioBus.publish('theme:toggled', { mode: nextMode });
  return nextMode;
}

export function renderThemeToggle(currentTheme: 'dark' | 'light'): string {
  const label = currentTheme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme';
  const icon = currentTheme === 'dark' ? '☀️' : '🌙';
  return `<button class="theme-toggle" type="button" aria-label="${label}" data-theme="${currentTheme}">${icon}</button>`;
}
