import hoodie from '../img/products/hoodie.jpg';
import hoodie2x from '../img/products/hoodie@2x.jpg';
import wheel from '../img/products/wheel.jpg';
import wheel2x from '../img/products/wheel@2x.jpg';
import nature from '../img/products/nature.jpg';
import nature2x from '../img/products/nature@2x.jpg';
import archive from '../img/products/archive.jpg';
import archive2x from '../img/products/archive@2x.jpg';
import cap from '../img/products/cap.jpg';
import cap2x from '../img/products/cap@2x.jpg';
import mug from '../img/products/mug.jpg';
import mug2x from '../img/products/mug@2x.jpg';
import tote from '../img/products/tote.jpg';
import tote2x from '../img/products/tote@2x.jpg';
import poster from '../img/products/poster.jpg';
import poster2x from '../img/products/poster@2x.jpg';

export const categories = {
  clothing: { en: 'Clothing', ua: 'Одяг' },
  accessories: { en: 'Accessories', ua: 'Аксесуари' },
  prints: { en: 'Prints', ua: 'Принти' },
};

export const badges = {
  new: { en: 'New', ua: 'Нове' },
  archive: { en: 'Archive', ua: 'Архів' },
};

export const products = {
  hoodie: {
    category: 'clothing',
    price: 69,
    badge: 'new',
    image: hoodie,
    image2x: hoodie2x,
    name: { en: 'Never Too Late Hoodie', ua: 'Худі Never Too Late' },
    alt: {
      en: 'Black hoodie with a print of an apartment block in a wreath of leaves',
      ua: 'Чорне худі з принтом багатоповерхівки у вінку з листя',
    },
  },
  wheel: {
    category: 'clothing',
    price: 34,
    image: wheel,
    image2x: wheel2x,
    name: { en: 'Pripyat Wheel T-Shirt', ua: 'Футболка «Колесо Прип’яті»' },
    alt: {
      en: 'Off-white T-shirt with a Pripyat Ferris wheel print',
      ua: 'Світла футболка з принтом колеса огляду в Прип’яті',
    },
  },
  nature: {
    category: 'clothing',
    price: 36,
    badge: 'new',
    image: nature,
    image2x: nature2x,
    name: {
      en: 'Nature Reclaims T-Shirt',
      ua: 'Футболка «Природа повертається»',
    },
    alt: {
      en: 'Dark green T-shirt with a print of a window overgrown with ferns and ivy',
      ua: 'Темно-зелена футболка з принтом вікна, порослого папороттю й плющем',
    },
  },
  archive: {
    category: 'clothing',
    price: 74,
    badge: 'archive',
    image: archive,
    image2x: archive2x,
    name: { en: 'Archive 1986 Hoodie', ua: 'Худі «Архів 1986»' },
    alt: {
      en: 'Charcoal hoodie with a technical line drawing and the year 1986',
      ua: 'Графітове худі з технічним кресленням і роком 1986',
    },
  },
  cap: {
    category: 'accessories',
    price: 24,
    image: cap,
    image2x: cap2x,
    name: { en: 'The Zone Cap', ua: 'Кепка «Зона»' },
    alt: {
      en: 'Olive cap with an embroidered sprout emblem',
      ua: 'Оливкова кепка з вишитою емблемою паростка',
    },
  },
  mug: {
    category: 'accessories',
    price: 18,
    image: mug,
    image2x: mug2x,
    name: { en: 'Chornobyl Enamel Mug', ua: 'Емальована кружка «Чорнобиль»' },
    alt: {
      en: 'White enamel mug with a green print of an apartment block among trees',
      ua: 'Біла емальована кружка із зеленим принтом багатоповерхівки серед дерев',
    },
  },
  tote: {
    category: 'accessories',
    price: 22,
    image: tote,
    image2x: tote2x,
    name: { en: 'Never Too Late Tote Bag', ua: 'Шопер Never Too Late' },
    alt: {
      en: 'Natural canvas tote bag with the apartment-block wreath emblem',
      ua: 'Шопер із натурального полотна з емблемою багатоповерхівок у вінку',
    },
  },
  poster: {
    category: 'prints',
    price: 29,
    image: poster,
    image2x: poster2x,
    name: { en: 'Pripyat Poster', ua: 'Постер «Прип’ять»' },
    alt: {
      en: 'Poster of the Pripyat Ferris wheel surrounded by trees',
      ua: 'Постер із колесом огляду в Прип’яті серед дерев',
    },
  },
};
