# Never Too Late — Chornobyl Merch

Storefront for an independent Ukrainian merch brand inspired by Chornobyl, its
history, and the places nature is reclaiming.

A static multi-page site built with HTML, CSS and vanilla JavaScript on
[Vite](https://vite.dev/). Two languages (EN / UA), responsive layouts for 390 /
768 / 1440 px, and a client-side cart. Deployed to GitHub Pages.

Design:
[Figma — NEVER TOO LATE — Chornobyl Merch](https://www.figma.com/design/P8KCEuiK9C7aHA04if81MV/NEVER-TOO-LATE-—-Chornobyl-Merch)
(pages `Desktop`, `03 — Tablet`, `04 — Mobile`).

## Pages

| Page               | EN                         | UA                            |
| ------------------ | -------------------------- | ----------------------------- |
| Home               | `src/index.html`           | `src/ua/index.html`           |
| Catalog            | `src/catalog.html`         | `src/ua/catalog.html`         |
| Product            | `src/product.html`         | `src/ua/product.html`         |
| Order confirmed    | `src/order-confirmed.html` | `src/ua/order-confirmed.html` |
| Shipping & returns | `src/shipping.html`        | `src/ua/shipping.html`        |
| Privacy policy     | `src/privacy.html`         | `src/ua/privacy.html`         |
| Terms of sale      | `src/terms.html`           | `src/ua/terms.html`           |
| Contact            | `src/contact.html`         | `src/ua/contact.html`         |

The cart drawer and the size guide are `<dialog>` modals on top of the pages and
have no URLs of their own.

## Getting started

```bash
npm install       # once after cloning
npm run dev       # dev server, usually http://localhost:5173
npm run build     # production build into dist/
npm run preview   # serve the built dist/ locally
```

## Project structure

```
src/
├── *.html               # EN pages
├── ua/*.html            # UA pages (same file names)
├── partials/
│   ├── en/              # header, mobile-menu, footer, cart-drawer, size-guide
│   └── ua/              # the same in Ukrainian
├── css/
│   ├── styles.css       # only @imports the files below
│   ├── base.css         # reset, body, .container, [hidden]
│   ├── components.css   # logo, icon-btn, lang-switch, .btn, breadcrumb, mono text styles
│   ├── header.css · mobile-menu.css · footer.css
│   ├── hero.css · trust.css · featured.css          # home page
│   ├── product-card.css                              # product card (home, catalog, related)
│   ├── catalog.css · product.css · size-guide.css
│   └── cart.css · order.css · info.css               # info = shipping/privacy/terms/contact
├── js/
│   ├── menu.js          # mobile menu
│   ├── cart.js          # cart: localStorage, rendering, counters
│   ├── catalog.js       # category filter (?category=)
│   ├── product.js       # gallery, sizes, size guide, "Add to cart" (?id=)
│   ├── products.js      # data for the 8 products (EN/UA names, prices, images)
│   ├── i18n.js          # JS strings, Ukrainian plurals, EN | UA link sync
│   └── dialog.js        # close a <dialog> on backdrop click
├── main.js              # entry point: initialises modules by <body data-page>
└── img/
    ├── icons.svg        # SVG sprite (stroke icons, currentColor)
    ├── header/          # logo mark
    ├── hero/            # hero background for mobile / tablet / desktop
    ├── products/        # product cards 344×430 and @2x
    └── product/         # product page gallery (600, 1024, thumbnails)
```

## How it works

### Partials

The header, mobile menu, footer, cart drawer and size guide are included with a
`<load>` tag:

```html
<load src="partials/en/header.html" page="catalog" shop=" is-current" />
```

This is handled by the small `htmlPartials` plugin in `vite.config.js` (no
third-party dependency). It inlines the file and replaces `{{page}}`, `{{shop}}`
and other placeholders with the tag's attribute values; unknown `{{…}}` become
empty strings. Editing a file in `partials/` triggers a full reload in dev mode.

- `page` — the current page name without `.html`, used by the EN | UA switch.
- `shop` — `" is-current"` highlights the Shop link (catalog and product pages).

### Languages

- EN pages live in `src/`, UA pages in `src/ua/` with the same names, so paths
  in UA files and `partials/ua/` start with `../img/`, `../css/`.
- The build picks up `*.html` and `ua/*.html` and keeps the `ua/` folder in
  `dist/`.
- `<html lang="uk">` switches the JS strings to Ukrainian (`src/js/i18n.js`).
- The EN | UA switch links to the same page in the other language and keeps the
  query string (`?id=…`, `?category=…`).

### Cart

- Stored in `localStorage` under the `ntl-cart` key as an array of
  `{ id, size, qty }` and synced across tabs.
- Opens from the header icon, from the mobile menu and after "Add to cart".
- "Checkout" goes to `order-confirmed.html`, which empties the cart (there is no
  real payment yet — the checkout platform has not been chosen).

### Catalog and product

- `catalog.html?category=clothing|accessories|prints` opens the catalog with
  that filter on (used by the mobile menu links).
- `product.html` is the hoodie page from the design (3 photos, description,
  sizes). `product.html?id=<id>` shows another product in the same template:
  card photo, name, price and badge, without the gallery and description;
  accessories and the print have no size picker. Product ids: `hoodie`, `wheel`,
  `nature`, `archive`, `cap`, `mug`, `tote`, `poster`.

## Conventions

- Mobile first: base styles target 390 px, followed by one
  `@media (min-width: 768px)` and one `@media (min-width: 1440px)` block at the
  end of each file.
- Class names in kebab-case, prefixed with the block name (`catalog-item`,
  `pdp-title`).
- Colours are Figma tokens (`#101715` forest-black, `#f3f2ea` surface-paper,
  `#91b67a` moss-500, `#4e5a52` text-muted, `#d3d4c6` border-light, …).
- Google Fonts: Oswald (headings), Inter (body), IBM Plex Mono (labels), Bebas
  Neue (logo).
- Transitions use `250ms cubic-bezier(0.4, 0, 0.2, 1)`; hover and
  `:focus-visible` are styled together; where Figma has no hover state,
  `opacity: 0.5` is used.
- Images use `./img/…` (or `../img/…` in UA pages), with `width`/`height`, 1x/2x
  or `srcset` with `w` descriptors, and `loading="lazy"` below the fold.
- Formatting: Prettier (`.prettierrc.json`).

## Deployment

`.github/workflows/deploy.yml` builds the project and publishes `dist/` to
GitHub Pages on every push to `main`. In the repository settings set **Settings
→ Pages → Source → GitHub Actions**. The `base` in `vite.config.js` is derived
from the repository name automatically, so the site is served at
`https://<username>.github.io/<repository-name>/`.

## Still to fill in

The design content is placeholder and must be replaced before launch:

- email, full name / FOP, tax ID (RNOKPP), address (Contact, Terms, Privacy,
  Shipping);
- social media links (currently the Instagram, Facebook and YouTube home pages);
- the "Last updated" date, size guide measurements, prices;
- the checkout platform ("Checkout" currently goes straight to the confirmation
  page);
- legal texts are drafts and must be reviewed by a lawyer;
- the "Print story" and "Shipping & returns" accordion texts on the product
  page;
- compressing heavy images (`src/img/hero/*`, `src/img/product/*-1024.jpg`) with
  Squoosh or TinyJPG.
