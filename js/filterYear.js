(() => {
  const controls = document.getElementById('yearButtonsContainer');
  const items = Array.from(document.querySelectorAll('.publi_div'));
  const years = ['All', ...new Set(items.map(item => item.dataset.year))];

  function filter(year) {
    for (const button of controls.children) {
      button.setAttribute('aria-pressed', String(button.dataset.year === year));
    }
    for (const item of items) {
      item.hidden = year !== 'All' && item.dataset.year !== year;
    }
  }

  for (const year of years) {
    const count = items.filter(item => year === 'All' || item.dataset.year === year).length;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'btn year-button';
    button.dataset.year = year;
    button.textContent = year + ' (' + count + ')';
    button.addEventListener('click', () => filter(year));
    controls.append(button);
  }
  filter('All');

  // A search result can point to a paper hidden by the current year filter.
  function revealPaper(hash) {
    const target = document.getElementById(hash.slice(1));
    if (target?.matches('.publi_div[hidden]')) {
      filter('All');
      target.scrollIntoView();
    }
  }
  window.addEventListener('hashchange', () => revealPaper(location.hash));
  document.getElementById('site-search').addEventListener('click', event => {
    const link = event.target.closest('a');
    if (link && link.pathname === location.pathname) revealPaper(link.hash);
  });
})();
