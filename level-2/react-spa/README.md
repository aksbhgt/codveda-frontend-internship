# CampusFlow

A student productivity single-page app built with Vite, React, React Router, Context + useReducer, Framer Motion, Lucide and plain CSS.

## Run

Requires Node 20.19+ or 22.12+.

```bash
npm install
npm run dev       # development server, http://localhost:5173
npm run build     # production build into dist/
npm run preview   # serve the build, http://localhost:4173
```

## Routes

| Path       | Page      |
|------------|-----------|
| `/`        | Dashboard |
| `/courses` | Courses   |
| `/profile` | Profile   |

## Notes

- All data is **demo data** (`src/data/courses.js`). There is no backend or authentication.
- Changes are saved to `localStorage`. Use Profile > Reset demo data to start over.
- DM Sans and DM Serif Display are bundled through Fontsource, so no external font requests.
- When deploying to a static host, redirect unknown paths to `index.html` so direct links work.
