# Testing Checklist — OpenShelf Performance Optimization

## Environment

- Date: 2026-12-27
- Project: `level-2/rest-api-integration/`
- Build: `npm run build` (Vite v8.4.6) — passed after smoke-test verification
- Local preview: `vite preview` on `http://127.0.0.1:4176/`
- Browser automation: Playwright (Chromium via Google Chrome headless) + Lighthouse 13.9.1
- Note: OpenShelf uses live Open Library API data; results/content may vary by network/time.

## Automated / Command Verification

- [x] Production build passes (`npm run build`) — final rebuild passed
- [x] `dist/_headers` present in build output
- [x] Lighthouse mobile performance audit executed (local)
- [x] Lighthouse desktop performance audit executed (local)
- [ ] Project unit/integration tests executed — **not available** (no test script/config in project)

## Browser Smoke Tests (Playwright, actual run)

### Desktop (1280x800)

- [x] Homepage loads and featured books render (5 cards)
- [x] Search works (`dune`, results rendered; 40 cards)
- [x] Title sort works (A–Z) — verified order (`Chapterhouse Dune` first in sampled result)
- [x] Newest sort works — verified descending years (`2023,2022,2020,2016,2014,2014`)
- [x] Year filter applies (From year `2000` => all displayed years >= 2000)
- [x] Clear filters clears year filters without resetting sort (sort remained `newest`, year inputs cleared)
- [x] Book details page loads (opened "Princess of Dune")
- [x] Back navigation returns to previous results (`/?q=dune&type=title`)
- [x] Category page loads: Fiction (40 cards)
- [x] Category page loads: Science (40 cards)
- [x] Category page loads: Technology (40 cards)
- [x] Category page loads: History (40 cards)
- [x] Category page loads: Philosophy (40 cards)
- [x] Category page loads: Biography (40 cards)
- [x] Category page loads: Fantasy (40 cards)
- [x] Category page loads: Mystery (40 cards)
- [x] Category relevance ordering inspected on Science page (results loaded; top sampled titles recorded during smoke run)
- [x] About page loads
- [x] 404 route shows not-found page (`Error 404` / "This page is off the shelf.") — confirmed by Playwright debug check (initial automated string-check had a timing issue)

### Mobile (390x844)

- [x] Home page loads with no horizontal overflow
- [x] Mobile menu button visible
- [x] Mobile menu opens
- [x] Mobile screenshot captured (`/tmp/opencode/smoke-home-mobile.png`)
- [ ] Full mobile interaction pass across all routes (only home/menu smoke-checked)

## Not Fully Tested / Manual Follow-up

- [ ] Manual cross-browser visual QA (Firefox/Safari/real mobile device)
- [ ] Keyboard-only navigation audit across all interactive controls (partial confidence from code review; not fully manual-tested)
- [ ] Screen reader verification
- [ ] Reduced-motion manual OS setting verification (code supports `prefers-reduced-motion`)
- [ ] Cloudflare Pages deployment/cache-header verification (`_headers`) in production
- [ ] Lighthouse run in your own Chrome profile/network for submission screenshots

## Evidence (local)

- `/tmp/opencode/smoke-home-desktop.png`
- `/tmp/opencode/smoke-search.png`
- `/tmp/opencode/smoke-details.png`
- `/tmp/opencode/smoke-category-science.png`
- `/tmp/opencode/smoke-404.png`
- `/tmp/opencode/smoke-home-mobile.png`
- `/tmp/opencode/smoke-mobile-menu.png`
- `/tmp/opencode/openshelf-smoke.json`
