# CHANGES — Level 3 Performance Optimization (OpenShelf)

## Summary

Performance-focused changes were applied to `level-2/rest-api-integration/` to reduce LCP/TBT and improve loading behavior, while preserving existing functionality and recent user fixes.

## Changed Files

### `level-2/rest-api-integration/index.html`
- Added `preconnect` and `dns-prefetch` hints for `https://covers.openlibrary.org`.
- Added `preconnect` and `dns-prefetch` hints for `https://openlibrary.org`.

**Reason:** Reduce connection setup latency for cover images and API requests (supports LCP).

### `level-2/rest-api-integration/src/App.jsx`
- Added route-based code splitting using `React.lazy` and `Suspense` for non-home routes (`Categories`, `BookDetails`, `About`, `NotFound`).
- Kept `Home` eagerly imported.
- Added a small route-loading fallback for lazy routes.

**Reason:** Reduce initial/unused JS for non-home navigations while avoiding an initial home-page CLS regression.

### `level-2/rest-api-integration/src/components/BookCard.jsx`
- Added `priority` prop to `Cover` and `BookCard`.
- Priority cover images now use `loading="eager"`, `fetchPriority="high"`, `decoding="async"`.
- Non-priority images remain lazy-loaded.
- Added explicit image `width` and `height` attributes.

**Reason:** Improve LCP/image delivery and provide intrinsic sizing.

### `level-2/rest-api-integration/src/components/BookGrid.jsx`
- Passes `priority={index === 0}` to the first card.

**Reason:** Prioritize the first visible cover image (likely LCP candidate).

### `level-2/rest-api-integration/src/pages/BookDetails.jsx`
- Marked detail-page cover image as `priority`.

**Reason:** Prioritize the primary image on the book details page.

### `level-2/rest-api-integration/src/pages/Home.jsx`
- Reduced featured subject fetch limit from default 40 to 12 (`searchBySubject(..., 12)`).

**Reason:** Reduce payload/processing for the featured shelf while keeping enough items to select covered books.

### `level-2/rest-api-integration/src/services/bookApi.js`
- Extended `searchBySubject(subject, signal, limit = RESULT_LIMIT)` with a backward-compatible optional `limit` parameter.
- Preserved existing subject ranking logic and user changes.

**Reason:** Enable smaller featured fetch without breaking existing callers.

### `level-2/rest-api-integration/public/_headers` (new)
- Added Cloudflare Pages cache headers:
  - `/assets/*` immutable long cache
  - `/index.html` and `/` no-cache

**Reason:** Improve static asset cache lifetimes in Cloudflare deployments.

## Documentation Files Created

- `level-3/performance-optimization/README.md`
- `level-3/performance-optimization/optimization-report.md`
- `level-3/performance-optimization/testing-checklist.md`
- `level-3/performance-optimization/CHANGES.md`

## Not Changed / Preserved

- Existing user modifications in `src/context/AppContext.jsx`, `src/services/bookApi.js` (ranking/filter logic), and `src/utils/bookHelpers.js` were preserved.
- No Level 1 or unrelated Level 2 project files modified.
- No dependencies added.
- No commits, pushes, or deployments performed.
