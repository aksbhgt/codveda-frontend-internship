# Optimization Report — OpenShelf

## 1. Scope

- **Project:** `level-2/rest-api-integration/` (OpenShelf)
- **Date:** 2026-12-27
- **Goal:** Reduce performance bottlenecks identified by Lighthouse, prioritizing LCP, without breaking existing functionality.

## 2. Baseline (Supplied)

| Metric | Value |
|---|---:|
| First Contentful Paint | 0.8 s |
| Largest Contentful Paint | 7.0 s |
| Total Blocking Time | 260 ms |
| Cumulative Layout Shift | 0 |
| Speed Index | 3.0 s |

Baseline opportunities reported:
- Render-blocking requests: ~140 ms savings
- Efficient cache lifetimes: ~134 KiB savings
- Image delivery: ~92 KiB savings
- Unused JavaScript: ~42.7 KiB savings
- 6 long main-thread tasks

## 3. Audit Findings (Code Inspection)

### Primary LCP risk
- The home page renders the hero immediately, but the featured discovery section fetches data client-side from Open Library (`searchBySubject`) and then renders cover images.
- The first featured book cover was a likely LCP candidate once loaded.
- All cover images were lazy-loaded (`loading="lazy"`), including the first visible/likely-LCP image.
- No explicit image dimensions were provided on cover `<img>` elements.
- No preconnect hints existed for Open Library API/cover domains.

### JavaScript / main-thread
- All routes were eagerly imported in `App.jsx`, increasing initial JS evaluation.
- Featured shelf requested 40 subject results even though only 5 covered books are displayed.

### Caching
- No Cloudflare Pages `_headers` file existed for static asset cache TTL control.

### Existing behavior to preserve
- Recent user changes in `AppContext.jsx`, `bookApi.js`, and `bookHelpers.js` (category ranking and filter-clear/sort behavior) were preserved.

## 4. Optimizations Implemented

### 4.1 LCP / image loading (high impact)
**Files:** `src/components/BookCard.jsx`, `src/components/BookGrid.jsx`, `src/pages/BookDetails.jsx`

- Added `priority` support to `Cover`/`BookCard`.
- First visible grid card image now loads with:
  - `loading="eager"`
  - `fetchPriority="high"`
  - `decoding="async"`
- Non-priority images remain `loading="lazy"` to avoid unnecessary downloads.
- Added explicit `width`/`height` attributes for cover images (M/L sizes) to provide intrinsic layout sizing.
- Book details cover image (`L`) marked as priority because it is the primary content image on the detail page.

**Why:** Prevents lazy-loading the likely LCP image and gives the browser a stronger prioritization signal.

### 4.2 Network connection warmup
**File:** `index.html`

- Added `preconnect` + `dns-prefetch` to:
  - `https://covers.openlibrary.org`
  - `https://openlibrary.org`

**Why:** Reduces connection/setup latency for cover images and API requests.

### 4.3 Route-based code splitting
**File:** `src/App.jsx`

- Lazy-loaded non-home routes with `React.lazy` + `Suspense`:
  - `Categories`
  - `BookDetails`
  - `About`
  - `NotFound`
- Kept `Home` eager.

**Why:** Reduces unused route JS on initial load while avoiding a CLS regression on the landing page.
**Note:** An initial experiment lazy-loading `Home` caused a measurable CLS regression (see section 6) and was reverted.

### 4.4 Featured data payload reduction
**Files:** `src/services/bookApi.js`, `src/pages/Home.jsx`

- Extended `searchBySubject(subject, signal, limit = RESULT_LIMIT)` with a backward-compatible optional `limit` parameter.
- Home featured shelf now requests 12 items instead of 40, then selects up to 5 covered books.

**Why:** Reduces response payload/parse work for the home featured shelf without changing category page behavior.

### 4.5 Cloudflare Pages static cache headers
**File:** `public/_headers` (new)

Added:
- `/assets/*` -> `Cache-Control: public, max-age=31536000, immutable`
- `/index.html` and `/` -> `Cache-Control: public, max-age=0, must-revalidate`

**Why:** Improves cache lifetimes for hashed static assets on Cloudflare Pages while keeping HTML fresh.

## 5. Files Changed (Implementation)

- `level-2/rest-api-integration/index.html`
- `level-2/rest-api-integration/src/App.jsx`
- `level-2/rest-api-integration/src/components/BookCard.jsx`
- `level-2/rest-api-integration/src/components/BookGrid.jsx`
- `level-2/rest-api-integration/src/pages/BookDetails.jsx`
- `level-2/rest-api-integration/src/pages/Home.jsx`
- `level-2/rest-api-integration/src/services/bookApi.js`
- `level-2/rest-api-integration/public/_headers` (new)

No unrelated Level 1/Level 2 projects were modified.

## 6. Before/After Measurements (Actual)

### Baseline (supplied by user)
- FCP: 0.8 s
- LCP: 7.0 s
- TBT: 260 ms
- CLS: 0
- Speed Index: 3.0 s

### Post-optimization local lab measurements (measured)
Environment:
- Date: 2026-12-27
- Tool: Lighthouse 13.9.1
- Browser: Headless Chrome (`--headless=new --no-sandbox --disable-gpu`)
- Server: `vite preview` (local production build), `http://127.0.0.1:4176/`
- Note: Results vary with network and live Open Library API response times.

#### Mobile
| Metric | Baseline | After | Delta |
|---|---:|---:|---:|
| Performance score | — | 0.99 | n/a |
| FCP | 0.8 s | 0.8 s | 0.0 s |
| LCP | 7.0 s | 2.0 s | -5.0 s |
| TBT | 260 ms | 70 ms | -190 ms |
| CLS | 0 | 0 | 0 |
| Speed Index | 3.0 s | 1.3 s | -1.7 s |

#### Desktop
| Metric | After |
|---|---:|
| Performance score | 1.00 |
| FCP | 0.2 s |
| LCP | 0.4 s |
| TBT | 0 ms |
| CLS | 0 |
| Speed Index | 0.9 s |

### Iteration note (important)
An intermediate build lazy-loaded the Home route too. Lighthouse (mobile) showed CLS regression to 0.268 (desktop 0.147). This was fixed by keeping Home eager and lazy-loading only non-home routes. Final measured runs returned CLS to 0.

## 7. Build / Test Results

- `npm run build` (`level-2/rest-api-integration`): **PASS**
- Existing automated tests: **not present** (no `test` script / test files in project)
- Lighthouse (mobile/desktop): **PASS (executed locally)**
- Full manual browser click-through: **not fully completed in this environment** (see testing checklist)

## 8. Remaining Limitations

- LCP is still influenced by external Open Library API and cover image response times.
- "Efficient cache lifetimes" improvement depends on Cloudflare Pages honoring `public/_headers` in deployment (not verifiable on local preview).
- No automated UI tests were added because the project has no existing test harness; adding one would introduce new dependencies/scope.
- Manual cross-browser/mobile visual QA should still be performed by the user before final submission.
