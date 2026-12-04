# Sephora in React — port plan

Due **14 December 2026**. Source of truth for what to port: `~/projects/Web_project/Sephora2`
(`app.js` 406 lines of DOM manipulation, `index.html` 284 lines of markup, `style.css`, `sephora-style.css`).

## Where the project is now (7 November)

- React 19.3 + Vite 8.3, `main.jsx` correct, `index.html` bare with `<div id="root">`.
- `src/data/` has all five JSON files (`makeup`, `skincare`, `perfume`, `champus`, `cepillos`); each is
  `{ "<category>": [ { id, categoria, marca, tipo, precio, tamaño, img } ] }`.
- `src/css/style.css` (664 lines) and `src/css/sephora-style.css` (280) came across. **Checked 4 December
  2026:** `src/index.css` is already style.css and `src/App.css` is already sephora-style.css, byte for
  byte apart from line endings, and `main.jsx` imports index.css while `App.jsx` imports App.css. So the
  stylesheets are loaded once each already, and there is nothing to import; what is left is that the
  components use `grid` and `card` while the CSS styles `.product-grid` and `.products`.
- `App.jsx` had an empty component body and imported `../data/makeup.json` (should be `./data/...`).
- `ProductCard.jsx`, `Header.jsx`, `Footer.jsx` are empty files.

## The idea

Almost none of the old code is markup you have to recreate — it is *behaviour* that has to move into
state. One concept per step, each one typeable in a single sitting.

| Step | What | Concept |
| --- | --- | --- |
| 1 | `App.jsx` renders the makeup list from JSON | JSX is a function returning markup; `map()` returns an array React renders |
| 2 | `ProductCard` with props | components, props, `key` |
| 3 | `Header` and `Footer`, stylesheet imported once | composition, where CSS belongs |
| 4 | Search box | `useState` + derived data instead of querying the DOM |
| 5 | Cart | `useState` + `localStorage` through `useEffect`; the old `Cart` object survives as plain functions |
| 6 | Favourites badge and the product modal | one state each, conditional rendering |

## Mapping from `app.js`

| Old | New |
| --- | --- |
| `document.getElementById("dynamic-grid")` | a container in `App.jsx` |
| `UI.renderProducts(grid, list, favourites)` | `list.map(p => <ProductCard … />)` |
| `Cart` over `localStorage` | `useCart()` hook: state + `useEffect` persistence |
| `favorites` + `updateFavIcon()` | `useFavorites()` + a badge in `Header` |
| `modal` show/hide by class | `selectedProduct` state, render or not |
| `fetch`/`API.getAllProducts()` | static JSON imports, five files |
| page checks on `window.location.href` | `react-router` routes: `/`, `/cesta`, `/login` |

## Rules

- She types each step; the old version stays commented out rather than deleted (unless it's in a git
  commit already).
- Nothing is called done until `npm run dev` shows it in the browser.
- No Laravel API: the app reads the local JSON (decided 2 November).
