(() => {
  const toggle = document.getElementById('darkModeToggle');
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  let preference;
  try {
    preference = localStorage.getItem('darkMode');
  } catch {
    // Storage may be disabled in private browsing.
  }

  function apply() {
    const dark = preference == null ? system.matches : preference === 'true';
    document.body.classList.toggle('dark-mode', dark);
    toggle.setAttribute('aria-pressed', String(dark));
  }

  toggle.addEventListener('click', () => {
    preference = String(!document.body.classList.contains('dark-mode'));
    apply();
    try {
      localStorage.setItem('darkMode', preference);
    } catch {
      // Keep the current selection for this page.
    }
  });
  system.addEventListener('change', apply);
  apply();
})();
