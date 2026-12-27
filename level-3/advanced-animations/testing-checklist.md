# Testing Checklist — CampusFlow Advanced Animations

## Environment

- Date: 2026-12-27
- Project: `level-2/react-spa/`
- Build: `npm run build` (Vite 8.4.6) — **PASS**
- Preview server: `vite preview` (`http://127.0.0.1:4177/`)
- Browser automation: Playwright (headless Chromium via Google Chrome)

## Required Checks

- [x] Dashboard loads and animations complete (hero/stats/cards rendered after settle delay)
- [x] Courses page and course cards render correctly (6 cards)
- [x] Profile page renders correctly
- [x] Navigation works during and after transitions (Dashboard -> Courses -> Profile -> Dashboard)
- [x] Existing course interactions still work (Enroll action)
- [x] Existing progress displays still work (Complete lesson updated 0% -> 10%)
- [x] Mobile layout and navigation remain functional (bottom nav links, route navigation, no horizontal overflow)
- [x] Reduced-motion preference is respected (Playwright `reducedMotion: 'reduce'`; CSS transitions/animations disabled; content visible)
- [x] No horizontal overflow observed (desktop and mobile smoke checks)
- [x] No significant console errors during smoke test
- [x] No broken routes observed in tested flows

## Additional Observations

- [x] Toast animation renders (code-level) / no regressions in toast region during smoke test
- [ ] Manual keyboard-only walkthrough across every control (not fully performed)
- [ ] Manual screen-reader walkthrough (not performed)
- [ ] Cross-browser visual QA (Firefox/Safari/real device) (not performed)

## Evidence (local)

- `/tmp/opencode/cf-dashboard.png`
- `/tmp/opencode/cf-courses.png`
- `/tmp/opencode/cf-profile.png`
- `/tmp/opencode/cf-mobile-dashboard.png`
- `/tmp/opencode/cf-mobile-courses.png`
- `/tmp/opencode/cf-mobile-profile.png`
- `/tmp/opencode/cf-reduced-motion.png`
- `/tmp/opencode/campusflow-smoke.json`
