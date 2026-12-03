const STORAGE_KEY = 'yashinsights-theme';

export function initThemeToggle(buttonEl) {
  const saved = localStorage.getItem(STORAGE_KEY) || 'dark';
  applyTheme(saved, buttonEl);

  buttonEl?.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next, buttonEl);
    localStorage.setItem(STORAGE_KEY, next);
  });
}

function applyTheme(mode, buttonEl) {
  document.documentElement.setAttribute('data-theme', mode);
  if (buttonEl) {
    buttonEl.textContent = mode === 'dark' ? '☀️' : '🌙';
    buttonEl.setAttribute('aria-label', mode === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  }
}
