import { initMenu } from './js/menu.js';
import { initCart, clearCart } from './js/cart.js';
import { initCatalog } from './js/catalog.js';
import { initProduct } from './js/product.js';
import { syncLangLinks } from './js/i18n.js';

initMenu();
initCart();
syncLangLinks();

const { page } = document.body.dataset;

if (page === 'catalog') initCatalog();
if (page === 'product') initProduct();
// Checkout is a placeholder: reaching the confirmation page empties the cart
if (page === 'order-confirmed') clearCart();
