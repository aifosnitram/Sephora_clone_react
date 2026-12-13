# Sephora clone, ported to React

React port of the Sephora clone built in 1st DAW (`github.com/aifosnitram/Web_project`), which was
vanilla JavaScript ES modules on top of a Laravel API. This version is front-end only: the products
come from local JSON files, and no backend is needed to run it.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build into dist/
```

## What it does

- **Home**: hero banner with a discount card, two featured products, and a tile per category.
- **Categories**: `/categoria/:slug`, four-column grid, filtered by whatever is in the header search.
- **Product**: `/producto/:categoria/:id`, image, price, description, add to cart, favourite and a
  link back to its category.
- **Cart**: `/carrito`, quantities, remove, totals stored in `localStorage`.
- **Details modal**: "Ver detalles" on any card opens the product without leaving the page.
- **Header**: live search over brand and type, cart counter and favourites counter.
- **Favourites**: toggled from the heart on a card or on the product page, persisted too.

## Structure

```
src/
  components/  Header, Footer, ProductCard, Modal
  pages/       Home, Category, Product, Cart
  data/        makeup, skincare, perfume, champus, cepillos (JSON) and productos.js
  index.css    all the styling
public/img/    product images, one folder per category
```

`src/data/productos.js` exports `DATA`, the five categories keyed by slug, and `TODOS`, every
product in one flat array with its `categoria` kept. Ids restart per category, so a product is
identified by `categoria` plus `id` everywhere, including React keys and routes.

## Notes

- Routing is `react-router-dom`, so pages are real URLs; the dev server needs no rewrites.
- State lives in `App` (search, cart, favourites, open modal) and is passed down as props. No Redux.
- Images are referenced as `/img/<categoria>/<file>`, served from `public/`.
