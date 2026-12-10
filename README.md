# Thalia

Thalia Mental Healthcare is a mental health support and awareness website. It introduces the organisation and its founding team, shows its community impact, and points visitors to resources: an assessment form, a self-care guide, anonymous therapist chat and a personal journal.

Built with **React 19**, **React Router 7** and **Vite**.

## Getting started

Requirements: **Node.js 20.19+** (22 LTS recommended; see `.nvmrc`).

```bash
npm install
npm run dev
```

The dev server starts at http://localhost:5173.

## Scripts

| Command           | What it does                                  |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Start the dev server with hot reload          |
| `npm run build`   | Build for production into `dist/`             |
| `npm run preview` | Serve the production build locally            |
| `npm run lint`    | Lint the source with ESLint                   |

## Project structure

```
thalia-react/
├── docs/                    # Design reference (colour palette)
├── public/                  # Static files served as-is
│   └── documents/           # Downloadable PDFs (assessment, self-care guide)
├── src/
│   ├── assets/images/       # Images imported by components (team photos, etc.)
│   ├── components/          # Shared UI: Layout, Navbar, Footer, VideoEmbed, StoryCard
│   ├── data/                # Page content (team, stats, testimonials, resources, contact)
│   ├── pages/               # Route pages: Home, About, Impact, NotFound
│   ├── styles/global.css    # Global styles and design tokens
│   ├── App.jsx              # Routes
│   └── main.jsx             # Entry point
├── index.html
├── vite.config.js
└── eslint.config.js
```

Most text lives in `src/data/`, so content can be updated without touching page layouts.

## Routes

| Path      | Page       |
| --------- | ---------- |
| `/`       | Home       |
| `/about`  | About Us   |
| `/impact` | Our Impact |

The old paths (`/home`, `/aboutus`, `/ourimpact`) redirect to the new ones.

## Deployment

`npm run build` outputs a static site to `dist/`. Because the app uses client-side routing, configure your host to serve `index.html` for unknown paths (for example, a `_redirects` file on Netlify or a rewrite rule on Vercel).

## Colour palette

| Teal      | Sky       | Deep teal | Slate     | Cream     | Navy      |
| --------- | --------- | --------- | --------- | --------- | --------- |
| `#20c1bf` | `#a7cae3` | `#057672` | `#6a8189` | `#ece9d9` | `#2e3e61` |

These are defined as CSS variables at the top of `src/styles/global.css`.
