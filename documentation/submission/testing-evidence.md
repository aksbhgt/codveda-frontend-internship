# Testing Evidence

All results below are taken from existing repository reports/code inspection and from commands/screenshots executed during this audit where explicitly noted. No results are invented.

## Level 1

### SkillSpring (Responsive Landing Page)
- **Build:** N/A (static HTML/CSS/JS).
- **Automated tests:** None found in repository.
- **Evidence:** source inspection; local screenshot captured (`evidence/local-skillspring-landing.png`, `evidence/local-skillspring-full.png`).
- **Manual QA still recommended:** cross-browser/device visual check.

### FormCraft (Interactive Registration Form)
- **Build:** N/A (static HTML/CSS/JS).
- **Automated tests:** None found in repository.
- **Evidence:** source inspection; local screenshots captured for form, validation errors, and success state (`evidence/local-formcraft-form.png`, `evidence/local-formcraft-validation.png`, `evidence/local-formcraft-success.png`).
- **Manual QA still recommended:** keyboard-only and screen-reader check.

## Level 2

### CampusFlow (React SPA)
- **Build:** `npm run build` passed (recorded in Level 2/Level 3 task docs).
- **Automated tests:** No project unit/integration test suite found; Playwright smoke tests were executed for Level 3 animation task (see Level 3 section).
- **Evidence:** deployed screenshots (`evidence/deployed-campusflow-dashboard.png`, `evidence/deployed-campusflow-courses.png`, `evidence/deployed-campusflow-profile.png`, `evidence/deployed-campusflow-mobile-dashboard.png`, `evidence/deployed-campusflow-mobile-courses.png`).

### OpenShelf (REST API Integration)
- **Build:** `npm run build` passed (recorded in Level 2/Level 3 task docs).
- **Automated tests:** No project unit/integration test suite found; Playwright smoke/Lighthouse checks were executed for Level 3 performance task (see Level 3 section).
- **Evidence:** deployed screenshots (`evidence/deployed-openshelf-home.png`, `evidence/deployed-openshelf-search-results.png`, `evidence/deployed-openshelf-book-details.png`, `evidence/deployed-openshelf-mobile-home.png`).

## Level 3

### Task 5 — OpenShelf Performance Optimization

**Source:** `level-3/performance-optimization/optimization-report.md` and `testing-checklist.md` (existing repo reports).

**Production build:** PASS (`npm run build`, `level-2/rest-api-integration`).

**Lighthouse (actual local lab run, not fabricated):**
- **Date:** 2026-12-27
- **Tool:** Lighthouse 13.9.1
- **Browser:** Headless Chrome (`--headless=new --no-sandbox --disable-gpu`)
- **Environment:** local `vite preview` production build, `http://127.0.0.1:4176/`
- **Note:** results vary with machine/network and live Open Library API response times.

| Metric | Baseline (supplied by user) | Mobile after (measured) | Desktop after (measured) |
|---|---:|---:|---:|
| Performance score | — | 0.99 | 1.00 |
| FCP | 0.8 s | 0.8 s | 0.2 s |
| LCP | 7.0 s | 2.0 s | 0.4 s |
| TBT | 260 ms | 70 ms | 0 ms |
| CLS | 0 | 0 | 0 |
| Speed Index | 3.0 s | 1.3 s | 0.9 s |

**Playwright smoke checks (reported as passed):** homepage/featured, search, title sort, newest sort, year filter, clear filters keeps sort, book details, back navigation, all 8 categories, category relevance ordering inspected, About, 404, mobile no-overflow/menu.

**Not completed/claimed:** full manual cross-browser/device QA, screen-reader walkthrough, Cloudflare production `_headers` verification.

### Task 6 — CampusFlow Advanced Animations

**Source:** `level-3/advanced-animations/implementation-report.md` and `testing-checklist.md` (existing repo reports).

**Production build:** PASS (`npm run build`, `level-2/react-spa`).

**Playwright smoke tests (actual local run):**
- **Date:** 2026-12-27
- **Environment:** local `vite preview` (`http://127.0.0.1:4177/`), headless Chromium/Google Chrome via Playwright
- **Result:** **14 passed, 0 failed**

Passed tests:
1. Dashboard loads and animations complete (stats/cards rendered)
2. Courses page renders with all 6 course cards
3. Enroll action works
4. Complete lesson updates progress display (0% -> 10%)
5. Profile page renders correctly
6. Navigation back to dashboard works after transitions
7. No horizontal overflow (desktop)
8. Mobile dashboard renders without horizontal overflow
9. Mobile bottom nav links present (3)
10. Mobile navigation to Courses works
11. Mobile navigation to Profile works
12. Reduced-motion CSS disables transitions/animations (`transition=0s`, `animation=0s`)
13. Content visible under reduced motion (`heroOpacity=1`)
14. No significant console errors during smoke test

**Reduced-motion verification:** Playwright emulation with `reducedMotion: 'reduce'` confirmed transitions/animations disabled and content visible.

**Not completed/claimed:** full manual keyboard-only walkthrough, screen-reader walkthrough, cross-browser/real-device visual QA.

## Remaining Manual QA (not completed)

- Real-device/mobile browser QA for all projects.
- Keyboard-only and screen-reader accessibility pass.
- Cross-browser checks (Firefox/Safari).
- Confirm deployed URLs are the intended final submission URLs.
- Confirm Cloudflare Pages `_headers` behavior on deployed OpenShelf.
- Capture/record demo videos and LinkedIn posts manually.
