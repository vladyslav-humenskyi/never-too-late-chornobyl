import { products } from './products.js';
import { lang, t, formatPrice } from './i18n.js';
import { closeMenu } from './menu.js';
import { closeOnBackdrop } from './dialog.js';

const STORAGE_KEY = 'ntl-cart';

const dialog = document.querySelector('[data-cart]');
const list = dialog.querySelector('[data-cart-list]');
const subtotal = dialog.querySelector('[data-cart-subtotal]');
const titleCount = dialog.querySelector('[data-cart-title-count]');
const closeBtn = dialog.querySelector('.cart-close');
// Sprite URL as rewritten by Vite (works with any base path)
const sprite = closeBtn.querySelector('use').getAttribute('href').split('#')[0];

const read = () => {
  try {
    const items = JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? [];
    return items.filter(item => products[item.id] && item.qty > 0);
  } catch {
    return [];
  }
};

let items = read();

const save = () => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  } catch {
    // storage unavailable (private mode) — cart lives for this page only
  }
};

const escape = text =>
  text.replace(
    /[&<>"']/g,
    char =>
      ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[
        char
      ]
  );

const icon = (name, size) =>
  `<svg width="${size}" height="${size}" aria-hidden="true"><use href="${sprite}#icon-${name}"></use></svg>`;

const itemMarkup = ({ id, size, qty }, index) => {
  const product = products[id];
  const name = escape(product.name[lang]);
  return `<li class="cart-item">
  <img class="cart-item-img" src="${product.image}" srcset="${product.image} 344w, ${product.image2x} 688w" sizes="80px" width="80" height="100" alt="" loading="lazy" />
  <div class="cart-item-info">
    <div class="cart-item-row">
      <h3 class="cart-item-name">${name}</h3>
      <p class="cart-item-price">${formatPrice(product.price * qty)}</p>
    </div>
    ${size ? `<p class="cart-item-size">${t.size(size)}</p>` : ''}
    <div class="cart-item-actions">
      <div class="qty">
        <button class="qty-btn" type="button" aria-label="${escape(t.decrease(product.name[lang]))}" data-qty="-1" data-index="${index}"${qty <= 1 ? ' disabled' : ''}>${icon('minus', 20)}</button>
        <span class="qty-value">${qty}</span>
        <button class="qty-btn" type="button" aria-label="${escape(t.increase(product.name[lang]))}" data-qty="1" data-index="${index}">${icon('plus', 20)}</button>
      </div>
      <button class="cart-item-remove" type="button" aria-label="${escape(t.removeLabel(product.name[lang]))}" data-remove data-index="${index}">${t.remove}</button>
    </div>
  </div>
</li>`;
};

const render = () => {
  const count = items.reduce((sum, item) => sum + item.qty, 0);
  const total = items.reduce(
    (sum, item) => sum + products[item.id].price * item.qty,
    0
  );

  document.querySelectorAll('[data-cart-count]').forEach(badge => {
    badge.textContent = count;
    badge.hidden = count === 0;
  });
  document.querySelectorAll('.header-cart').forEach(button => {
    button.setAttribute('aria-label', t.cartLabel(count));
  });
  document.querySelectorAll('[data-cart-meta]').forEach(meta => {
    meta.textContent = t.items(count);
  });

  titleCount.textContent = count ? ` (${count})` : '';
  subtotal.textContent = formatPrice(total);
  list.innerHTML = items.map(itemMarkup).join('');
  dialog.classList.toggle('is-empty', items.length === 0);
};

const update = () => {
  save();
  render();
};

export const openCart = () => {
  closeMenu();
  if (!dialog.open) dialog.showModal();
};

export const addToCart = (id, size = null) => {
  const existing = items.find(item => item.id === id && item.size === size);
  if (existing) existing.qty += 1;
  else items.push({ id, size, qty: 1 });
  update();
  openCart();
};

export const clearCart = () => {
  items = [];
  update();
};

export const initCart = () => {
  render();

  document.querySelectorAll('[data-cart-open]').forEach(button => {
    button.addEventListener('click', openCart);
  });
  dialog.querySelectorAll('[data-cart-close]').forEach(button => {
    button.addEventListener('click', () => dialog.close());
  });
  closeOnBackdrop(dialog);

  list.addEventListener('click', event => {
    const button = event.target.closest('[data-index]');
    if (!button) return;
    const index = Number(button.dataset.index);

    if (button.hasAttribute('data-remove')) {
      items.splice(index, 1);
      update();
      closeBtn.focus();
      return;
    }

    items[index].qty = Math.max(
      1,
      items[index].qty + Number(button.dataset.qty)
    );
    update();
    // re-rendered: keep focus on the same control (or the other one if disabled)
    const [minus, plus] = list.querySelectorAll(
      `[data-index="${index}"][data-qty]`
    );
    const target = button.dataset.qty === '1' || minus.disabled ? plus : minus;
    target.focus();
  });

  // other tabs
  window.addEventListener('storage', event => {
    if (event.key === STORAGE_KEY) {
      items = read();
      render();
    }
  });
};
