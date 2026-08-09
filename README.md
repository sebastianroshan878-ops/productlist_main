# ProductList — Product Listing (React)

A product listing page built with React + Vite. Users can browse products in a
grid, search by name, filter by category, sort by price or rating, and add
items to a cart (logs the product name to the console).

## Folder structure

```
product-list/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── main.jsx          # React entry point
    ├── App.jsx           # Top-level component, holds all state
    ├── App.css           # Styles for the app
    ├── index.css         # Global reset + design tokens
    ├── data/
    │   └── products.js   # Mock product data
    └── components/
        ├── Navbar.jsx
        ├── SearchBar.jsx
        ├── CategoryFilter.jsx
        ├── SortOptions.jsx
        ├── ProductList.jsx
        └── ProductCard.jsx
```

## How to run it on your laptop

You need [Node.js](https://nodejs.org/) installed (version 18 or newer).
Check with:

```bash
node -v
```

Then, inside this folder:

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev
```

Vite will print a local URL (usually `http://localhost:5173`). Open it in
your browser — the app will hot-reload as you edit files.

## Build for production

```bash
npm run build
```

This creates an optimized `dist/` folder you can deploy anywhere static
files are served (Netlify, Vercel, GitHub Pages, etc.).

## Features implemented

- **Promo strip + header** — logo, live search, nav links, wishlist/cart/account icons.
- **Hero banner** — CTA that scrolls down to the product grid.
- **Shop by Category** — clickable category cards that jump to the grid and filter it.
- **Display Product List** — grid of cards with image, name, price, category,
  and rating.
- **Search** — filters products live by name as you type (in the header).
- **Category Filter** — pill buttons generated from the product data, in the grid toolbar.
- **Sorting** — price (low→high, high→low) and rating (high→low).
- **Add to Cart** — logs the product name to the browser console and bumps a
  cart counter in the navbar.
- Responsive layout with a sticky navbar and mobile breakpoints.

## About the product images

Every product links to a real photo of that exact kind of item, hand-picked
from Pexels (a free stock-photo site — no sign-up, free for personal and
commercial use) — e.g. the headphones product shows an actual pair of
wireless headphones, not a random unrelated photo. Photos were chosen to
avoid pictures of people. This needs an internet connection to load. If a
photo ever fails (no internet, a link goes stale, etc.), `ProductCard`
automatically falls back to a matching icon tile instead of a broken-image
icon, so the layout never looks broken.

### Want to use your own photos instead?

**Option 1 — Your own image files (recommended for an assignment):**
1. Create a folder: `src/assets/products/`
2. Drop your image files in there, e.g. `headphones.jpg`.
3. In `src/data/products.js`, import it at the top:
   ```js
   import headphonesImg from '../assets/products/headphones.jpg';
   ```
4. Replace that product's `image` value with the import, e.g.
   `image: headphonesImg`.

**Option 2 — Link to any other image already on the web:**
Replace a product's `image` value with a direct URL (right-click any web
image → "Copy image address").

### Want real product photos instead?

**Option 1 — Your own image files (recommended for an assignment):**
1. Create a folder: `src/assets/products/`
2. Drop your image files in there, e.g. `headphones.jpg`, `smartwatch.jpg`.
3. In `src/data/products.js`, import each image at the top:
   ```js
   import headphonesImg from '../assets/products/headphones.jpg';
   ```
4. Replace that product's generated `image` with the import, e.g.:
   ```js
   { id: 1, name: 'Wireless Over-Ear Headphones', price: 2499,
     category: 'Electronics', rating: 4.5, image: headphonesImg },
   ```
   (Do this only for the products you have photos for — the rest can keep
   the auto-generated placeholder tile.)

**Option 2 — Link to any image already on the web:**
Just paste the direct image URL into that product's `image` field, e.g.
`image: 'https://example.com/my-headphones.jpg'`. Right-click any web
image → "Copy image address" to get a direct link.

## Notes for submission

- Take screenshots of: the full grid, a search in progress, a category
  filtered view, a sorted view, and the browser console after clicking
  "Add to Cart".
- Push this folder to a GitHub repo, then zip it as well per the assignment's
  submission guidelines.
