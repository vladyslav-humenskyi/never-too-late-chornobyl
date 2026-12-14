import { t, syncLangLinks } from './i18n.js';

export const initCatalog = () => {
  const chips = document.querySelectorAll('[data-filter]');
  const items = document.querySelectorAll('.catalog-item');
  const count = document.querySelector('[data-catalog-count]');

  const applyFilter = category => {
    let visible = 0;
    items.forEach(item => {
      const isVisible =
        category === 'all' || item.dataset.category === category;
      item.hidden = !isVisible;
      if (isVisible) visible += 1;
    });
    chips.forEach(chip => {
      chip.setAttribute(
        'aria-pressed',
        String(chip.dataset.filter === category)
      );
    });
    count.textContent = t.products(visible);
  };

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      const category = chip.dataset.filter;
      applyFilter(category);
      const url = new URL(window.location.href);
      if (category === 'all') url.searchParams.delete('category');
      else url.searchParams.set('category', category);
      window.history.replaceState(null, '', url);
      syncLangLinks();
    });
  });

  const initial = new URLSearchParams(window.location.search).get('category');
  const isKnown = [...chips].some(chip => chip.dataset.filter === initial);
  if (isKnown) applyFilter(initial);
};
