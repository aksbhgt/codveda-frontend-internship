# Level 1 Documentation

## Overview

Level 1 contains two completed static front-end projects built with vanilla HTML, CSS, and JavaScript.

## Task 1: SkillSpring — Responsive Landing Page

- **Project name:** SkillSpring
- **Location:** `level-1/responsive-landing-page/`
- **Status:** Completed (verified by repository source and commit `36cdffb`)

### Description

SkillSpring is a responsive landing page for a fictional learning platform. The page presents a hero section, feature highlights, an about section, and footer/contact information.

### Features (verified in source)

- Semantic HTML structure (`header`, `nav`, `main`, `section`, `footer`).
- Navigation links to on-page sections (Home, Features, About, Contact).
- Hero section with calls to action.
- Feature cards describing platform benefits.
- Scroll-reveal animation for `.feature-card` and `.about` using `IntersectionObserver`.
- Motion/accessibility guard: reveal animation is skipped when `prefers-reduced-motion: reduce` is enabled.
- Active navigation state updates on scroll/resize/hash change (including bottom-of-page handling).
- Responsive styling in plain CSS.

### Technologies

- HTML5
- CSS3
- Vanilla JavaScript

### Files

- `index.html` — page markup
- `style.css` — styles
- `script.js` — scroll reveal and active-nav behavior

### Verification Status

- Source files inspected.
- Static project (no package build step).
- No automated tests were found in the repository for this project.

## Task 2: FormCraft — Interactive Registration Form

- **Project name:** FormCraft
- **Location:** `level-1/interactive-form/`
- **Status:** Completed (verified by repository source and commit `405a168`)

### Description

FormCraft is a client-side registration form demo that validates user input in real time and shows an accessible success state without sending data to a server.

### Features (verified in source)

- Input fields: full name, email, phone number, password.
- Custom validation logic in JavaScript (native browser popup validation disabled).
- Field-level validation on blur and live re-validation on input after interaction.
- Inline validation messages with success/error states.
- Password rules checklist with live updates:
  - at least 8 characters
  - one capital letter
  - one small letter
  - one number
- Show/hide password toggle with focus-preserving pointer handling.
- Phone validation for a 10-digit mobile number starting with 6–9 (optional `+91`).
- Accessibility attributes: `aria-describedby`, `aria-live="polite"`, `aria-invalid`, and focus management on submit/reset/success.
- Demo submission flow that displays a confirmation message and resets the form; no data is sent or saved.

### Technologies

- HTML5
- CSS3
- Vanilla JavaScript

### Files

- `index.html` — form markup
- `style.css` — styles
- `script.js` — validation and interaction logic

### Verification Status

- Source files inspected.
- Static project (no package build step).
- No automated tests were found in the repository for this project.
