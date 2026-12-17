'use strict';
(() => {
  const root = document.documentElement;
  const system = matchMedia('(prefers-color-scheme: dark)');
  const key = 'jemphia.appearance';
  const read = () => {
    try { return localStorage.getItem(key); } catch { return null; }
  };
  let preference = read();
  function apply() {
    const mode = ['day','night'].includes(preference) ? preference : 'auto';
    const night = mode === 'auto' ? system.matches : mode === 'night';
    root.dataset.theme = night ? 'night' : 'day';
    root.style.colorScheme = night ? 'dark' : 'light';
    const sheet = document.getElementById('evening');
    if (sheet) sheet.media = night ? 'all' : 'not all';
    const toggle = document.getElementById('appearance');
    if (!toggle) return;
    const action = night ? 'Switch to day mode' : 'Switch to night mode';
    toggle.title = action;
    toggle.setAttribute('aria-label',action);
    document.querySelectorAll('[data-mode]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.mode === mode));
    });
  }
  function choose(mode) {
    preference = mode;
    try {
      if (mode === 'auto') localStorage.removeItem(key);
      else localStorage.setItem(key, mode);
    } catch { /* Keep the choice for this page when storage is unavailable. */ }
    apply();
  }
  apply();
  system.addEventListener('change', apply);
  window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) { preference = read(); apply(); }
  });
  document.addEventListener('DOMContentLoaded', () => {
    apply();
    document.getElementById('appearance')?.addEventListener('click', () =>
      choose(root.dataset.theme === 'night' ? 'day' : 'night'));
    document.querySelectorAll('[data-mode]').forEach(button =>
      button.addEventListener('click', () => choose(button.dataset.mode)));
  });
})();
