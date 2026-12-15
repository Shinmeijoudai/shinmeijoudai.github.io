(function () {
  'use strict';
  const filters = [...document.querySelectorAll('[data-chapter-filter]')];
  const chapters = [...document.querySelectorAll('[data-chapter]')];
  const translated = [...document.querySelectorAll('[data-bedtime-copy]')];
  const featured = document.querySelector('[data-featured-link]');
  const supported = new Set(filters.map(button => button.dataset.chapterFilter));

  function translate(language) {
    for (const element of translated) {
      const localized = element.getAttribute('data-copy-' + language.toLowerCase());
      element.textContent = localized || element.dataset.bedtimeCopy;
    }
  }

  function applyFilter() {
    const url = new URL(window.location.href);
    const requested = url.searchParams.get('chapter');
    const anchor = /^#ep\d{2}-title$/.test(url.hash) ? document.querySelector(url.hash) : null;
    const anchorChapter = anchor?.closest('[data-chapter]')?.dataset.chapter;
    const selected = supported.has(requested) && (!anchorChapter || anchorChapter === requested)
      ? requested : 'all';
    filters.forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.chapterFilter === selected));
    });
    chapters.forEach(chapter => {
      chapter.hidden = selected !== 'all' && selected !== chapter.dataset.chapter;
    });
    document.dispatchEvent(new Event('bedtime-chapter-change'));
  }

  for (const button of filters) {
    button.addEventListener('click', () => {
      const url = new URL(window.location.href);
      const selection = button.dataset.chapterFilter;
      if (selection === 'all') url.searchParams.delete('chapter');
      else url.searchParams.set('chapter', selection);
      if (/^#ep\d{2}-title$/.test(url.hash)) url.hash = '';
      if (url.href !== window.location.href) history.pushState(null, '', url);
      applyFilter();
    });
  }

  featured?.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const url = new URL(featured.href);
    url.searchParams.delete('chapter');
    event.preventDefault();
    history.pushState(null, '', url);
    applyFilter();
    const episode = document.querySelector(url.hash);
    episode?.scrollIntoView({block: 'center'});
    if (episode) {
      episode.tabIndex = -1;
      episode.focus({preventScroll: true});
    }
  });
  window.addEventListener('popstate', applyFilter);
  window.addEventListener('hashchange', applyFilter);
  document.addEventListener('momo-language-change', event => translate(event.detail.language));
  translate(document.documentElement.lang || 'en');
  applyFilter();
})();

