const menu = document.querySelector('#mobile-menu');
const openBtn = document.querySelector('[data-menu-open]');
const closeBtn = document.querySelector('[data-menu-close]');

const toggleMenu = (isOpen, { restoreFocus = true } = {}) => {
  menu.classList.toggle('is-open', isOpen);
  document.body.classList.toggle('is-menu-open', isOpen);
  openBtn.setAttribute('aria-expanded', String(isOpen));
  if (isOpen) closeBtn.focus();
  else if (restoreFocus) openBtn.focus();
};

export const closeMenu = () => {
  if (menu.classList.contains('is-open')) {
    toggleMenu(false, { restoreFocus: false });
  }
};

export const initMenu = () => {
  openBtn.addEventListener('click', () => toggleMenu(true));
  closeBtn.addEventListener('click', () => toggleMenu(false));

  menu.addEventListener('click', event => {
    if (event.target.closest('a')) toggleMenu(false, { restoreFocus: false });
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.classList.contains('is-open')) {
      toggleMenu(false);
    }
  });

  window.matchMedia('(min-width: 768px)').addEventListener('change', event => {
    if (event.matches) closeMenu();
  });
};
