import front600 from '../img/product/hoodie-front-600.jpg';
import front1024 from '../img/product/hoodie-front-1024.jpg';
import back600 from '../img/product/hoodie-back-600.jpg';
import back1024 from '../img/product/hoodie-back-1024.jpg';
import detail600 from '../img/product/hoodie-detail-600.jpg';
import detail1024 from '../img/product/hoodie-detail-1024.jpg';
import { products, categories, badges } from './products.js';
import { lang, t, formatPrice } from './i18n.js';
import { addToCart } from './cart.js';
import { closeOnBackdrop } from './dialog.js';

const DEFAULT_ID = 'hoodie';
const gallery = [
  [front600, front1024],
  [back600, back1024],
  [detail600, detail1024],
];

const initGallery = () => {
  const img = document.querySelector('[data-gallery-img]');
  const counter = document.querySelector('[data-gallery-counter]');
  const buttons = document.querySelectorAll('[data-gallery-index]');

  buttons.forEach(button => {
    button.addEventListener('click', () => {
      const index = Number(button.dataset.galleryIndex);
      const [small, large] = gallery[index];
      img.src = small;
      img.srcset = `${small} 600w, ${large} 1024w`;
      img.alt = t.galleryAlts[index];
      counter.textContent = `${index + 1} / ${gallery.length}`;
      buttons.forEach(other => {
        other.setAttribute(
          'aria-pressed',
          String(Number(other.dataset.galleryIndex) === index)
        );
      });
    });
  });
};

// product.html?id=mug — the Figma PDP shows the hoodie; other products
// reuse the layout with their card image and without hoodie-only content.
const applyProduct = id => {
  const product = products[id];
  const name = product.name[lang];

  document.title = `${name} — Never Too Late`;
  document.querySelectorAll('[data-product-name]').forEach(node => {
    node.textContent = name;
  });
  document.querySelector('[data-product-category]').textContent =
    `${categories[product.category][lang]} · Never Too Late`;
  document.querySelector('[data-product-price]').textContent = formatPrice(
    product.price
  );

  const img = document.querySelector('[data-gallery-img]');
  img.src = product.image;
  img.srcset = `${product.image} 344w, ${product.image2x} 688w`;
  img.alt = product.alt[lang];
  document.querySelector('.pdp-gallery').classList.add('is-single');

  const badge = document.querySelector('[data-product-badge]');
  badge.hidden = !product.badge;
  if (product.badge) {
    badge.textContent = badges[product.badge][lang];
    badge.classList.toggle('is-archive', product.badge === 'archive');
  }

  document.querySelector('[data-product-desc]').hidden = true;
  document.querySelector('[data-product-sizes]').hidden =
    product.category !== 'clothing';
};

const initSizes = () => {
  const selected = document.querySelector('[data-size-selected]');
  document.querySelectorAll('.size-option-input').forEach(input => {
    input.addEventListener('change', () => {
      selected.textContent = t.sizeSelected(input.value);
    });
  });
};

const initSizeGuide = () => {
  const dialog = document.querySelector('[data-size-guide]');
  document
    .querySelector('[data-size-guide-open]')
    .addEventListener('click', () => dialog.showModal());
  dialog
    .querySelector('[data-size-guide-close]')
    .addEventListener('click', () => dialog.close());
  closeOnBackdrop(dialog);
};

export const initProduct = () => {
  const requested = new URLSearchParams(window.location.search).get('id');
  const id = products[requested] ? requested : DEFAULT_ID;
  if (id !== DEFAULT_ID) applyProduct(id);

  initGallery();
  initSizes();
  initSizeGuide();

  const form = document.querySelector('[data-add-to-cart]');
  const sizes = document.querySelector('[data-product-sizes]');
  form.addEventListener('submit', event => {
    event.preventDefault();
    const size = sizes.hidden ? null : form.elements.size.value;
    addToCart(id, size);
  });
};
