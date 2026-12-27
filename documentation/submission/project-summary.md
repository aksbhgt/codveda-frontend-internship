# Project Summary

## Repository

- **GitHub:** https://github.com/aksbhgt/codveda-frontend-internship
- **Local repo:** `codveda-internship`
- **Intern:** Akash Bhagat (Codveda Technologies, Front-End Development Internship)

## Level 1 — Basic

### 1. SkillSpring — Responsive Landing Page
- **Location:** `level-1/responsive-landing-page/`
- **Description:** Static responsive landing page for a fictional learning platform (hero, features, about, footer/navigation).
- **Tech stack:** HTML5, CSS3, vanilla JavaScript.
- **Key features (verified):** semantic layout, responsive styling, scroll-reveal (IntersectionObserver) with `prefers-reduced-motion` guard, active nav link on scroll/hash.
- **GitHub:** https://github.com/aksbhgt/codveda-frontend-internship/tree/main/level-1/responsive-landing-page
- **Deployment:** N/A (static local project; no verified deployment URL recorded).

### 2. FormCraft — Interactive Registration Form
- **Location:** `level-1/interactive-form/`
- **Description:** Client-side registration form demo with real-time validation and accessible feedback.
- **Tech stack:** HTML5, CSS3, vanilla JavaScript.
- **Key features (verified):** custom validation (name/email/Indian phone/password rules), live error/success messages, password checklist, show/hide password, accessible ARIA feedback/focus management, demo success state (no data sent).
- **GitHub:** https://github.com/aksbhgt/codveda-frontend-internship/tree/main/level-1/interactive-form
- **Deployment:** N/A (static local project; no verified deployment URL recorded).

## Level 2 — Intermediate

### 3. CampusFlow — React SPA
- **Location:** `level-2/react-spa/`
- **Description:** Student productivity single-page app with dashboard, courses, and profile pages.
- **Tech stack:** React 19, Vite 8, React Router DOM 7, Context API + `useReducer`, Framer Motion, Lucide React, Fontsource, plain CSS.
- **Key features (verified):** client-side routing (`/`, `/courses`, `/profile`), shared state, demo course data, localStorage persistence, profile reset, animated transitions.
- **GitHub:** https://github.com/aksbhgt/codveda-frontend-internship/tree/main/level-2/react-spa
- **Deployment (verified by HTTP access 2026-12-27):** https://campusflow-student.pages.dev

### 4. OpenShelf — REST API Integration
- **Location:** `level-2/rest-api-integration/`
- **Description:** Book discovery app using the Open Library API.
- **Tech stack:** React 19, Vite 8, React Router DOM 7, Context API, Fetch API, Lucide React, Fontsource, plain CSS.
- **Key features (verified):** debounced search (title/author/keyword), subject/category browsing, book details, sort/year filters, clear-filters, loading/error/empty states, AbortController cancellation, timeout, in-memory cache, responsive/accessible UI.
- **GitHub:** https://github.com/aksbhgt/codveda-frontend-internship/tree/main/level-2/rest-api-integration
- **Deployment (verified by HTTP access 2026-12-27):** https://openshelf-discover.pages.dev

## Level 3 — Advanced

### 5. OpenShelf — Performance Optimization
- **Source location:** `level-2/rest-api-integration/`
- **Documentation:** `level-3/performance-optimization/`
- **Description:** Performance audit and optimization pass on OpenShelf (LCP-focused) with local Lighthouse verification.
- **Key changes (verified from reports):** preconnect hints, prioritized cover image loading, image dimensions, route code-splitting for non-home routes, reduced featured fetch payload, Cloudflare `_headers` cache rules.
- **Verification (reported):** production build pass; Lighthouse mobile LCP improved 7.0s -> 2.0s in local lab run (details in `testing-evidence.md`).
- **GitHub:** https://github.com/aksbhgt/codveda-frontend-internship/tree/main/level-3/performance-optimization

### 6. CampusFlow — Advanced Animations
- **Source location:** `level-2/react-spa/`
- **Documentation:** `level-3/advanced-animations/`
- **Description:** Framer Motion animation enhancements for CampusFlow (transitions, staggered/reveal animations, progress animation, interaction feedback) with reduced-motion support.
- **Key changes (verified from reports):** refined page transitions, staggered list entrances, scroll-triggered reveals (`once: true`), animated progress fill, restrained hover/tap feedback, toast animation.
- **Verification (reported):** production build pass; 14/14 Playwright smoke tests passed including reduced-motion checks.
- **GitHub:** https://github.com/aksbhgt/codveda-frontend-internship/tree/main/level-3/advanced-animations

## Status Note

- Level 3 source changes and task docs are present in the working tree at audit time; this evidence pack does not commit/push/deploy them.
