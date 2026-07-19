# Shelfverse

A dark, cinematic e-commerce catalog for movies, manga, and books — built as a learning project to practice React fundamentals: component architecture, Context API, client-side routing, role-based access control, and integrating multiple external APIs.

**Note:** This is a personal learning project. No real payments, orders, or accounts are processed — the "checkout" flow and staff/manager tools are functional simulations built entirely on `localStorage`.

---

## Features

### Public storefront
- Live product catalog combining local inventory with three free external APIs
- Category filtering (All / Manga / Book / Movie)
- Live search-as-you-type across titles
- Product detail pages with related-item suggestions
- Persistent shopping cart (survives page refresh) with quantity controls
- Checkout flow with an order confirmation screen and local order history

### Role-based backend
- **Guest** — browse, search, add to cart, checkout
- **Staff** — dashboard to adjust stock levels on local inventory, with a low-stock warning banner
- **Manager** — create staff accounts; suspend, ban, reactivate, or permanently remove them
- **Admin** — full product management (add / edit / delete local catalog items)

Suspended and banned accounts are blocked at login, not just hidden from the UI — the restriction is enforced in the same place authentication happens, so it can't be bypassed by navigating directly to a URL.

---

## Tech stack

| Tool | Why |
|---|---|
| **React + Vite** | Fast dev server, minimal config, standard for modern React projects |
| **React Router** | Client-side routing for the public site, auth pages, and role-gated dashboards |
| **Tailwind CSS v4** | Utility-first styling; theme customized via `@theme` in `index.css` (no `tailwind.config.js` needed in v4) |
| **Context API** | Global state for auth, product data, and cart — no external state library needed at this scale |
| **`localStorage` / `sessionStorage`** | Acts as the "database" for products, users, cart, and orders; session data is kept separate from persistent data |

---

## APIs used

All three are free and require no payment:

| Source | Data | Auth required |
|---|---|---|
| [TMDB](https://www.themoviedb.org/) | Movies | Free API key |
| [Google Books API](https://developers.google.com/books) | Books | Free API key |
| [Jikan API](https://jikan.moe/) (unofficial MyAnimeList wrapper) | Manga | None |

Each API response is normalized into a shared product shape (`title`, `category`, `price`, `image`, `description`, `stock`) so the UI never needs to know which source a product came from.

**Caching & resilience:** API responses are cached in `sessionStorage` for 30 minutes, and concurrent requests for the same data are deduplicated (important in development, since React StrictMode intentionally double-invokes effects). If the network request fails, the app falls back to the last successful cached result rather than showing nothing. Requests to all three sources run in parallel and fail independently — if one API is slow or down, the others still load.

---

## Environment setup

Create a `.env` file in the project root (never committed — see `.gitignore`):

```
VITE_TMDB_TOKEN=your_tmdb_read_access_token
VITE_GOOGLE_BOOKS_KEY=your_google_books_api_key
```

Then install and run:

```bash
npm install
npm run dev
```

---

## Architecture notes

### Why Context API instead of Redux/Zustand
The app has three genuinely global pieces of state — who's logged in, what products exist, and what's in the cart. Context API handles this cleanly at this scale without adding a dependency; each concern (`AuthContext`, `ProductsContext`, `CartContext`) is isolated in its own provider rather than one large global store.

### Why localStorage instead of a real backend
The assignment scope called for a self-contained "database" with no server. `localStorage` (persistent) is used for products, user accounts, cart contents, and order history; `sessionStorage` (cleared when the tab closes) is used for the active login session and API response caching — a deliberate split between data that should survive a browser restart and data that shouldn't.

### Route protection
A single `ProtectedRoute` component wraps any page that requires a specific role, checking against the logged-in user's role before rendering. Roles are cumulative — Manager can access everything Staff can, Admin can access everything Manager can — which is enforced by passing an array of allowed roles per route rather than a single required role.

### Data normalization
Products from different sources — local inventory, TMDB, Google Books, Jikan — arrive in completely different shapes. Each API module (`src/api/`) is responsible for reshaping its own response into the app's common product format before it ever reaches a component, so `ProductCard` and `ProductDetail` never need to know or care where a given product came from.

---

## Known limitations

- Checkout is a simulation — no real payment processing
- Passwords are stored in plain text in `localStorage`, acceptable only because this is a local learning project with no real user data
- Jikan's free tier occasionally returns slow or failed responses under load; the app degrades gracefully to local manga data when this happens rather than showing an error