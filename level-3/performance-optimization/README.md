# Level 3 — Task 2: Performance Optimization (OpenShelf)

## Project

- **Application:** OpenShelf (`level-2/rest-api-integration/`)
- **Task:** Performance Optimization (Codveda Front-End Development Internship, Level 3)
- **Status:** Implemented and locally verified (production build + Lighthouse lab runs)

## Objective

Improve OpenShelf performance based on the supplied Lighthouse audit, with priority on reducing Largest Contentful Paint (LCP) while preserving existing functionality (including recent category-ranking and filter/sorting fixes).

## Supplied Baseline (from task)

| Metric | Baseline |
|---|---:|
| First Contentful Paint (FCP) | 0.8 s |
| Largest Contentful Paint (LCP) | 7.0 s |
| Total Blocking Time (TBT) | 260 ms |
| Cumulative Layout Shift (CLS) | 0 |
| Speed Index | 3.0 s |

Reported opportunities (baseline): render-blocking requests (~140 ms savings), efficient cache lifetimes (~134 KiB savings), image delivery (~92 KiB savings), unused JavaScript (~42.7 KiB savings), 6 long main-thread tasks.

## What Was Implemented

- Added `preconnect`/`dns-prefetch` hints for `covers.openlibrary.org` and `openlibrary.org`.
- Optimized cover image loading in `BookCard`/`BookGrid`:
  - first visible card image loads eagerly with `fetchPriority="high"` and `decoding="async"`;
  - non-priority images remain lazy-loaded;
  - explicit image `width`/`height` attributes added.
- Made the Book Details cover image high-priority (likely LCP on detail route).
- Implemented route-based code splitting for non-home routes (`Categories`, `BookDetails`, `About`, `NotFound`) using `React.lazy` + `Suspense`.
- Kept the Home route eager to avoid an initial lazy-load layout shift (CLS regression was observed during iteration and fixed).
- Reduced featured-shelf payload by requesting a smaller subject result set for the home featured section (12 instead of 40) while preserving existing subject ranking behavior.
- Added Cloudflare Pages cache headers via `public/_headers` for hashed assets and no-cache HTML.

## Files Changed (code/config)

- `level-2/rest-api-integration/index.html`
- `level-2/rest-api-integration/src/App.jsx`
- `level-2/rest-api-integration/src/components/BookCard.jsx`
- `level-2/rest-api-integration/src/components/BookGrid.jsx`
- `level-2/rest-api-integration/src/pages/BookDetails.jsx`
- `level-2/rest-api-integration/src/pages/Home.jsx`
- `level-2/rest-api-integration/src/services/bookApi.js` (backward-compatible optional limit parameter)
- `level-2/rest-api-integration/public/_headers` (new)

## Measured Lighthouse Results (local lab run)

Measurements were captured locally on 2026-12-27 using Lighthouse 13.9.1 (headless Chrome) against a local `vite preview` build (`http://127.0.0.1:4176/`). Results depend on machine/network and live Open Library API response times.

### Mobile (Lighthouse performance run)

| Metric | Baseline (supplied) | After (measured) |
|---|---:|---:|
| Performance score | — | 0.99 |
| FCP | 0.8 s | 0.8 s |
| LCP | 7.0 s | 2.0 s |
| TBT | 260 ms | 70 ms |
| CLS | 0 | 0 |
| Speed Index | 3.0 s | 1.3 s |

### Desktop (Lighthouse performance run)

| Metric | After (measured) |
|---|---:|
| Performance score | 1.00 |
| FCP | 0.2 s |
| LCP | 0.4 s |
| TBT | 0 ms |
| CLS | 0 |
| Speed Index | 0.9 s |

## Verification Summary

- Production build: **passed** (`npm run build` in `level-2/rest-api-integration`).
- Existing tests: **none found** in the project (no test script/config present).
- Lighthouse mobile/desktop: **measured locally** (see report).
- Manual browser smoke test across all routes was **not fully automated** in this environment; route/code review + successful build + local preview serving were verified. See `testing-checklist.md` for remaining manual checks.

## Remaining Limitations / Manual Actions

- Run a manual smoke test in a browser (mobile + desktop) for all routes and the fixed category/filter flows.
- Run Lighthouse in your target Chrome profile/network conditions and capture screenshots/reports for submission.
- Deploy to Cloudflare Pages to validate `_headers` caching behavior in production (no deploy performed).
- LCP still depends on live Open Library API latency and cover image availability (external dependency).

## Documentation

- `optimization-report.md` — detailed findings, changes, and before/after results
- `testing-checklist.md` — verification checklist and status
- `CHANGES.md` — file-by-file change log
