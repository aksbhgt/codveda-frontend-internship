# OpenShelf

A book discovery app built on the Open Library REST API, made for Front End Development Internship, Level 2, Task 2: REST API Integration.

## Features

- Search by keywords, title or author, debounced by 450 ms (Enter searches at once; minimum 3 characters)
- Featured shelf and eight subject categories, all from live API data
- Book detail pages with description, publishers, ISBNs and subjects
- Sort by title or year, filter by year range, clear filters
- Loading skeletons, error state with retry, empty states, cover fallbacks, 404 page
- Responsive layout, keyboard navigation, visible focus and reduced-motion support

## Technology

React, Vite, JavaScript (JSX), React Router DOM, Context API, Fetch API, plain CSS, Lucide React, Fontsource (Playfair Display and DM Sans).

## Architecture

```text
src/
├── components/   Reusable UI (search bar, cards, grid, filters, states)
├── context/      Shared sort and year filters
├── hooks/        useDebounce, useFetch (cancellation and retry)
├── pages/        Home, SearchResults, BookDetails, Categories, About, NotFound
├── services/     bookApi.js (all API calls)
└── utils/        bookHelpers.js (safe formatting of API data)
```

| Route | Page |
|---|---|
| `/` | Discover |
| `/?q=dune&type=title` | Search results (shown on the Discover page) |
| `/categories?subject=history` | Category browsing |
| `/book/OL45804W` | Book details |
| `/about` | About |

## Open Library integration

| Purpose | Endpoint |
|---|---|
| Search | `/search.json?q=` / `title=` / `author=` |
| Subjects | `/search.json?q=subject:"history"` |
| Work | `/works/{id}.json` |
| Editions (publishers, ISBN) | `/works/{id}/editions.json?limit=50` |
| Author names | `/authors/{id}.json` |
| Covers | `covers.openlibrary.org/b/id/{cover_id}-M.jpg` (`-L` on detail pages) |

- Requests are cancelled with `AbortController` when the input changes, so old responses cannot overwrite new ones.
- Successful responses are cached in memory until the page is reloaded.
- Requests time out after 20 seconds.
- Every field is treated as optional.

## Installation and development

Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Deploy to Cloudflare Pages

1. Push this folder to a GitHub repository.
2. In Cloudflare, create a Pages project and connect the repository.
3. Use framework preset **Vite**, build command `npm run build`, output directory `dist`.
4. If the repository contains `openshelf/` as a subfolder, set it as the root directory.

No `_redirects` file is needed: without a `404.html`, Pages serves `index.html` for unknown paths, so React Router links work. See [Serving Pages](https://developers.cloudflare.com/pages/configuration/serving-pages/).

## Limitations

- Each search loads up to 40 books; sorting and filtering apply to those, not the whole catalogue.
- Publishers and ISBNs come from the first 50 editions.
- Publisher and subject on cards are the first values Open Library lists, and may not be the best-known ones.

## Screenshots

> Placeholder: `screenshots/home.png`
>
> Placeholder: `screenshots/search.png`
>
> Placeholder: `screenshots/details.png`
>
> Placeholder: `screenshots/mobile.png`

## Credits

Book data and covers from [Open Library](https://openlibrary.org), a project of the Internet Archive. Icons by Lucide.
