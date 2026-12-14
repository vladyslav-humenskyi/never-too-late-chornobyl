export const lang = document.documentElement.lang === 'uk' ? 'ua' : 'en';

// 1 товар · 2–4 товари · 5+ товарів (11–14 → товарів)
const ukPlural = (n, [one, few, many]) => {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
};

const dictionary = {
  en: {
    items: n => `${n} ${n === 1 ? 'item' : 'items'}`,
    products: n => `${n} ${n === 1 ? 'product' : 'products'}`,
    cartLabel: n => (n ? `Cart, ${n} ${n === 1 ? 'item' : 'items'}` : 'Cart'),
    size: size => `Size ${size}`,
    sizeSelected: size => `${size} selected`,
    remove: 'Remove',
    removeLabel: name => `Remove ${name}`,
    decrease: name => `Decrease quantity of ${name}`,
    increase: name => `Increase quantity of ${name}`,
    galleryAlts: [
      'Black hoodie with a print of an apartment block in a wreath of leaves, front view',
      'Black hoodie, back view',
      'Close-up of the print: overgrown apartment blocks in a ring of leaves',
    ],
  },
  ua: {
    items: n => `${n} ${ukPlural(n, ['товар', 'товари', 'товарів'])}`,
    products: n => `${n} ${ukPlural(n, ['товар', 'товари', 'товарів'])}`,
    cartLabel: n =>
      n
        ? `Кошик, ${n} ${ukPlural(n, ['товар', 'товари', 'товарів'])}`
        : 'Кошик',
    size: size => `Розмір ${size}`,
    sizeSelected: size => `Обрано ${size}`,
    remove: 'Видалити',
    removeLabel: name => `Видалити ${name}`,
    decrease: name => `Зменшити кількість: ${name}`,
    increase: name => `Збільшити кількість: ${name}`,
    galleryAlts: [
      'Чорне худі з принтом багатоповерхівки у вінку з листя, вигляд спереду',
      'Чорне худі, вигляд ззаду',
      'Деталь принта: зарослі багатоповерхівки в колі з листя',
    ],
  },
};

export const t = dictionary[lang];

export const formatPrice = value => `€${value}`;

// EN | UA links keep the query string (?id=…, ?category=…)
export const syncLangLinks = () => {
  document.querySelectorAll('.lang-switch-link').forEach(link => {
    const base = link.getAttribute('href').split('?')[0];
    link.setAttribute('href', `${base}${window.location.search}`);
  });
};
