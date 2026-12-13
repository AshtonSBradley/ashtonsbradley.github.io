(() => {
  const toggle = document.querySelector('.navbar-toggle');
  const menu = document.getElementById('navbar-menu');
  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('in', open);
  }
  toggle.addEventListener('click', () => setMenu(!menu.classList.contains('in')));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('in')) {
      setMenu(false);
      toggle.focus();
    }
  });

  const dialog = document.getElementById('site-search');
  const input = dialog.querySelector('input');
  const status = dialog.querySelector('[role="status"]');
  const results = dialog.querySelector('ul');
  let index;

  function search() {
    if (!index) return;
    results.replaceChildren();
    const query = input.value.trim().toLowerCase();
    if (!query) {
      status.textContent = 'Search pages, news, people, publications, theses and code.';
      return;
    }
    const words = query.split(/\s+/);
    const matches = index.filter(item => words.every(word => item.searchText.includes(word)));
    // Put titles containing the entire phrase first.
    const rank = item => item.title.toLowerCase().includes(query) ? 1 : 0;
    matches.sort((a, b) => rank(b) - rank(a));
    status.textContent = matches.length === 1 ? '1 result' : matches.length + ' results';
    for (const item of matches) {
      const li = document.createElement('li');
      const link = document.createElement('a');
      link.href = item.url;
      link.textContent = item.title;
      li.append(link);
      results.append(li);
    }
  }

  document.getElementById('search-toggle').addEventListener('click', async () => {
    setMenu(false);
    dialog.showModal();
    input.select();
    if (!index) {
      status.textContent = 'Loading…';
      try {
        const response = await fetch(dialog.dataset.index);
        if (!response.ok) throw new Error();
        const data = await response.json();
        index = data.filter(item => item.url.startsWith('/') && new URL(item.url, location.href).origin === location.origin)
          .map(item => ({ ...item, searchText: (item.title + ' ' + item.text).toLowerCase() }));
      } catch {
        status.textContent = 'Search is unavailable. Close and reopen to try again.';
        return;
      }
    }
    search();
  });
  input.addEventListener('input', search);
  input.addEventListener('keydown', event => {
    if (event.key === 'Enter') results.querySelector('a')?.click();
  });
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  results.addEventListener('click', event => {
    if (event.target.closest('a')) dialog.close();
  });
})();
