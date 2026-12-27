# Level 2 Documentation

## Overview

Level 2 contains two completed React applications built with Vite. Each project is independent and has its own `package.json`, lockfile, and build configuration.

## Task 1: CampusFlow — React SPA

- **Project name:** CampusFlow (`campusflow`)
- **Location:** `level-2/react-spa/`
- **Status:** Completed (verified by repository source and commit `d5dcb1c`)

### Description

CampusFlow is a student productivity single-page application. It uses client-side routing and local demo data to present a dashboard, course views, and a profile page.

### Features (verified in source/README)

- React Router routes: `/` (Dashboard), `/courses` (Courses), `/profile` (Profile).
- Shared application state using Context + `useReducer` (`src/context/AppContext.jsx`).
- Demo course data in `src/data/courses.js`.
- Local persistence via `localStorage` (with a reset-demo-data action on the Profile page, per README).
- Animated transitions using Framer Motion.
- UI icons using Lucide React.
- Fonts bundled locally via Fontsource (DM Sans, DM Serif Display).
- No backend or authentication (demo data only).

### Technologies

- React 19
- Vite 8
- React Router DOM 7
- Framer Motion
- Lucide React
- Fontsource (`@fontsource/dm-sans`, `@fontsource/dm-serif-display`)
- Plain CSS
- JavaScript (ES modules / JSX)

### React Architecture (observed)

- `src/main.jsx` — app bootstrap/entry.
- `src/App.jsx` — top-level app/routing composition.
- `src/pages/` — route-level pages (`Dashboard.jsx`, `Courses.jsx`, `Profile.jsx`).
- `src/components/` — reusable UI components (Navbar, Sidebar, CourseCard, ProgressBar, PageTransition).
- `src/context/AppContext.jsx` — shared state provider/reducer.
- `src/data/courses.js` — local demo data source.
- `src/assets/` — local image/SVG assets.

### Build / Run / Verification

- Install: `npm install`
- Dev server: `npm run dev` (Vite, default `http://localhost:5173`)
- Production build: `npm run build` (output: `dist/`)
- Preview build: `npm run preview` (default `http://localhost:4173`)
- Node requirement (per README): Node 20.19+ or 22.12+.
- Build verification during this cleanup: `npm run build` passed (see final report in chat for this cleanup session).

### Deployment

- No verified live deployment URL is recorded in this repository.
- README notes that static-host deployments should redirect unknown paths to `index.html` for direct-link routing.

## Task 2: OpenShelf — REST API Integration

- **Project name:** OpenShelf (`openshelf`)
- **Location:** `level-2/rest-api-integration/`
- **Status:** Completed (verified by repository source and commit `6db9091`)

### Description

OpenShelf is a book discovery React application that fetches live data from the Open Library API. It supports search, category browsing, and book detail views.

### Features (verified in source/README)

- Search by keywords/title/author with 450 ms debounce (Enter triggers immediate search; minimum 3 characters).
- Featured shelf and subject/category browsing from live API data.
- Book details page with description, publishers, ISBNs, and subjects.
- Sort by title/year and year-range filtering with clear-filters support.
- Loading skeletons, error state with retry, empty states, cover fallbacks, and 404 page.
- Responsive UI with keyboard navigation, visible focus, and reduced-motion support.
- Request cancellation using `AbortController`.
- In-memory response cache (until page reload).
- 20-second request timeout.
- Defensive handling for optional/missing API fields.

### Technologies

- React 19
- Vite 8
- React Router DOM 7
- Context API
- Fetch API
- Lucide React
- Fontsource (`@fontsource/dm-sans`, `@fontsource/playfair-display`)
- Plain CSS
- JavaScript (ES modules / JSX)

### React Architecture (observed)

- `src/main.jsx` — app bootstrap/entry.
- `src/App.jsx` — top-level app/routing composition.
- `src/pages/` — route-level pages (`Home`, `SearchResults`, `BookDetails`, `Categories`, `About`, `NotFound`).
- `src/components/` — reusable UI (search, cards/grid, filters, loading/error/empty states, layout).
- `src/context/AppContext.jsx` — shared filter/sort state.
- `src/hooks/` — `useDebounce`, `useFetch` (cancellation/retry behavior).
- `src/services/bookApi.js` — Open Library API calls.
- `src/utils/bookHelpers.js` — safe formatting/normalization of API data.

### Open Library API Integration (verified in README/source)

| Purpose | Endpoint |
|---|---|
| Search | `/search.json?q=` / `title=` / `author=` |
| Subjects | `/search.json?q=subject:"history"` |
| Work details | `/works/{id}.json` |
| Editions (publishers, ISBNs) | `/works/{id}/editions.json?limit=50` |
| Author names | `/authors/{id}.json` |
| Covers | `covers.openlibrary.org/b/id/{cover_id}-M.jpg` (`-L` on detail pages) |

### Build / Run / Verification

- Install: `npm install`
- Dev server: `npm run dev`
- Production build: `npm run build` (output: `dist/`)
- Preview build: `npm run preview`
- Node requirement (per README/package engines): Node 20.19+ or 22.12+.
- Build verification during this cleanup: `npm run build` passed (see final report in chat for this cleanup session).

### Deployment

- No verified live deployment URL is recorded in this repository.
- Cloudflare Pages configuration reference (from project README): Vite preset, build command `npm run build`, output directory `dist`; set the app folder as root when deploying from a repository subfolder.
- SPA routing note (from README): without a `404.html`, Cloudflare Pages serves `index.html` for unknown paths, so React Router links work.
