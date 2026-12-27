# Codveda Front-End Development Internship

A portfolio repository containing the work completed during the **Codveda Technologies Front-End Development Internship**. The repository is organized by internship level and preserves each project in its own independent folder.

## Internship Details

- **Organization:** Codveda Technologies
- **Program:** Front-End Development Internship
- **Intern:** Akash Bhagat
- **Internship period (as recorded in repository history):** 27 December 2026 – 27 January 2027
- **Repository:** [aksbhgt/codveda-frontend-internship](https://github.com/aksbhgt/codveda-frontend-internship)

## Repository Structure

```text
codveda-internship/
├── README.md
├── .gitignore
├── level-1/
│   ├── responsive-landing-page/      # SkillSpring (static landing page)
│   └── interactive-form/             # FormCraft (registration form)
├── level-2/
│   ├── react-spa/                    # CampusFlow (React SPA)
│   └── rest-api-integration/         # OpenShelf (Open Library API app)
├── level-3/
│   ├── performance-optimization/     # OpenShelf performance optimization docs
│   └── advanced-animations/          # CampusFlow advanced animations docs
└── documentation/
    ├── daily-progress.md
    ├── level-1.md
    ├── level-2.md
    └── level-3.md
```

## Progress Summary

| Level | Task | Project | Status |
|---|---|---|---|
| Level 1 | Task 1: Responsive Landing Page | SkillSpring | Completed |
| Level 1 | Task 2: Interactive Form | FormCraft | Completed |
| Level 2 | Task 1: React Single Page Application | CampusFlow | Completed |
| Level 2 | Task 2: REST API Integration | OpenShelf | Completed |
| Level 3 | Task 1: Performance Optimization (OpenShelf) | `level-2/rest-api-integration/` | Implemented (local verification documented; uncommitted at audit time) |
| Level 3 | Task 2: Advanced Animations (CampusFlow) | `level-2/react-spa/` | Implemented (local verification documented; uncommitted at audit time) |

## Level 1 Projects

### 1. SkillSpring — Responsive Landing Page

**Location:** `level-1/responsive-landing-page/`

A static, responsive landing page for a fictional learning platform called SkillSpring.

**Technologies:** HTML5, CSS3, JavaScript (vanilla)

**Features implemented (verified in source):**
- Semantic page structure with header/navigation, hero, features, about, and footer sections.
- Responsive layout styled with plain CSS (`style.css`).
- Scroll-reveal animation for feature cards and the about section using `IntersectionObserver` (with a `prefers-reduced-motion` guard and graceful fallback when JS/observer is unavailable).
- Active navigation link highlighting based on scroll position, including hash/bottom-of-page handling.
- No external runtime dependencies or build step.

**Run locally:**
1. Open `level-1/responsive-landing-page/index.html` directly in a browser, **or**
2. Serve the folder with any static file server (for example: `python3 -m http.server` from inside the project folder) and open the local URL shown in the terminal.

### 2. FormCraft — Interactive Registration Form

**Location:** `level-1/interactive-form/`

A client-side registration form demo with real-time validation and accessible feedback.

**Technologies:** HTML5, CSS3, JavaScript (vanilla)

**Features implemented (verified in source):**
- Registration fields for full name, email, phone number, and password.
- Custom JavaScript validation (browser default popups disabled via `form.noValidate = true`).
- Real-time validation on blur/input after first interaction, with inline error/success messages.
- Password rules checklist (minimum 8 characters, one capital letter, one small letter, one number) with live status updates.
- Show/hide password toggle.
- Indian mobile number validation (10 digits starting with 6–9, optional `+91`).
- Accessible attributes/messages (`aria-describedby`, `aria-live`, `aria-invalid`) and focus management.
- Demo success view on valid submission; no data is sent or stored.
- No external runtime dependencies or build step.

**Run locally:**
1. Open `level-1/interactive-form/index.html` directly in a browser, **or**
2. Serve the folder with any static file server (for example: `python3 -m http.server` from inside the project folder) and open the local URL shown in the terminal.

## Level 2 Projects

### 1. CampusFlow — React SPA

**Location:** `level-2/react-spa/`

A student productivity single-page application built with React and Vite.

**Technologies:** React 19, Vite 8, React Router DOM 7, Context API + `useReducer`, Framer Motion, Lucide React, Fontsource (DM Sans, DM Serif Display), plain CSS.

**Features implemented (verified in source/README):**
- Client-side routing with React Router (`/`, `/courses`, `/profile`).
- Dashboard, Courses, and Profile pages.
- Shared app state managed with Context + `useReducer`.
- Demo course data stored locally in `src/data/courses.js` (no backend/authentication).
- User changes persisted to `localStorage`, with a Profile action to reset demo data.
- Animated page transitions (Framer Motion) and iconography (Lucide).
- Local fonts bundled via Fontsource (no external font requests at runtime).

**Installation and development:**

```bash
cd level-2/react-spa
npm install
npm run dev
```

- Dev server: `http://localhost:5173` (Vite default)
- Requires Node.js 20.19+ or 22.12+ (per project README).

**Production build:**

```bash
cd level-2/react-spa
npm run build
npm run preview
```

- Build output: `dist/`
- Preview server: `http://localhost:4173` (Vite default)

### 2. OpenShelf — REST API Integration

**Location:** `level-2/rest-api-integration/`

A book discovery app that integrates live data from the Open Library REST API.

**Technologies:** React 19, Vite 8, React Router DOM 7, Context API, Fetch API, Lucide React, Fontsource (Playfair Display, DM Sans), plain CSS.

**Features implemented (verified in source/README):**
- Search by keywords, title, or author with 450 ms debounce (Enter searches immediately; minimum 3 characters).
- Featured shelf and subject/category browsing powered by live API data.
- Book detail pages with description, publishers, ISBNs, and subjects.
- Sort by title or year and filter by year range, with clear-filters support.
- Loading skeletons, error state with retry, empty states, cover fallbacks, and a 404 page.
- Responsive layout with keyboard navigation, visible focus, and reduced-motion support.
- Request cancellation via `AbortController`, in-memory response caching (until reload), and a 20-second request timeout.
- Defensive handling of optional/missing API fields.

**Routes (from project README):**

| Route | Page |
|---|---|
| `/` | Discover |
| `/?q=dune&type=title` | Search results (shown on Discover page) |
| `/categories?subject=history` | Category browsing |
| `/book/OL45804W` | Book details |
| `/about` | About |

**Open Library API integration (endpoints used):**

| Purpose | Endpoint |
|---|---|
| Search | `/search.json?q=` / `title=` / `author=` |
| Subjects | `/search.json?q=subject:"history"` |
| Work details | `/works/{id}.json` |
| Editions (publishers, ISBNs) | `/works/{id}/editions.json?limit=50` |
| Author names | `/authors/{id}.json` |
| Covers | `covers.openlibrary.org/b/id/{cover_id}-M.jpg` (`-L` on detail pages) |

**Installation and development:**

```bash
cd level-2/rest-api-integration
npm install
npm run dev
```

- Requires Node.js 20.19+ or 22.12+ (per project `engines`/README).

**Production build:**

```bash
cd level-2/rest-api-integration
npm run build
npm run preview
```

- Build output: `dist/`

**Cloudflare Pages deployment (configuration reference):**
- Framework preset: **Vite**
- Build command: `npm run build`
- Output directory: `dist`
- If deploying from this monorepo-style repository, set the app folder (for example `level-2/rest-api-integration`) as the project root in Cloudflare Pages.
- SPA routing: without a `404.html`, Cloudflare Pages serves `index.html` for unknown paths, so React Router links work (no `_redirects` file required for this case).

## Level 3 Projects (Implemented / Locally Verified)

Level 3 implementation and task documentation are present in the repository working tree (uncommitted at audit time).

### 1. Performance Optimization (OpenShelf)

**Source location:** `level-2/rest-api-integration/`  
**Documentation:** `level-3/performance-optimization/`

**Status:** Implemented and locally verified (see Level 3 docs). Lighthouse local lab results (2026-12-27) showed mobile LCP 7.0s -> 2.0s, TBT 260ms -> 70ms, CLS 0 retained, Speed Index 3.0s -> 1.3s (baseline supplied by user; post-run measured locally). Production build passed; Playwright smoke checks passed.

### 2. Advanced Animations (CampusFlow)

**Source location:** `level-2/react-spa/`  
**Documentation:** `level-3/advanced-animations/`

**Status:** Implemented and locally verified (see Level 3 docs). Production build passed; 14/14 Playwright smoke tests passed including reduced-motion verification.

## Deployment Information

No verified live deployment URLs are recorded in this repository.

## API Attribution

- Book data and cover images used by **OpenShelf** are provided by [Open Library](https://openlibrary.org), an Internet Archive project.
- Open Library APIs/endpoints are used for search, subject browsing, work details, editions, author names, and cover images (see the OpenShelf section above).

## Documentation

Additional project documentation is available in the [`documentation/`](./documentation/) directory:

- [`daily-progress.md`](./documentation/daily-progress.md) — verified progress log
- [`level-1.md`](./documentation/level-1.md) — Level 1 project details
- [`level-2.md`](./documentation/level-2.md) — Level 2 project details
- [`level-3.md`](./documentation/level-3.md) — Level 3 planning/status

## Credits

- **Intern:** Akash Bhagat
- **Internship program:** Codveda Technologies — Front-End Development
- **OpenShelf data/covers:** [Open Library](https://openlibrary.org) (Internet Archive)
- **Icons (React projects):** [Lucide](https://lucide.dev/)
- **Fonts (React projects):** Fontsource (DM Sans, DM Serif Display, Playfair Display)
