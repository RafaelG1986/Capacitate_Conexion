(function(){
  const STORAGE_KEY = 'theme';
  const root = document.documentElement;

  function applyTheme(theme) {
    if (theme === 'light' || theme === 'dark') {
      root.setAttribute('data-theme', theme);
    } else {
      root.removeAttribute('data-theme'); // fallback to system
    }
    const btn = document.getElementById('themeToggle');
    if (btn) {
      const label = theme === 'dark' ? 'Tema: Oscuro' : theme === 'light' ? 'Tema: Claro' : 'Tema: Sistema';
      btn.textContent = label;
    }
  }

  function init() {
    const saved = localStorage.getItem(STORAGE_KEY);
    applyTheme(saved || '');
    const btn = document.getElementById('themeToggle');
    if (btn) {
      btn.addEventListener('click', () => {
        const current = root.getAttribute('data-theme') || '';
        const next = current === 'dark' ? 'light' : 'dark';
        localStorage.setItem(STORAGE_KEY, next);
        applyTheme(next);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
