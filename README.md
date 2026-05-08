# Jingwen Feng Portfolio 2026

A production-ready multilingual personal academic portfolio for Jingwen Feng.

## What changed in this version

This version keeps the visual direction of the edited portfolio, but adds the pages that were linked or implied and not fully built before:

- `/projects` — complete project library with current research, publications, applied ML, music AI, and old archived projects
- `/projects/:slug` — detail pages for every current and archive project
- `/artwork` — professional art portfolio entry page
- `/drawings` — drawing and painting gallery from the old site
- `/ai-art` — AI art gallery from the old site
- `/music` — piano performance archive, using browser-friendly compressed MP4 videos
- `/personal` — warm personal page with international background and Owen's story
- `/support` — optional legacy support/payment page, intentionally not in the main navigation

Old HTML paths redirect to the new routes:

- `academic.html` → `/projects`
- `art-portfolio.html` → `/artwork`
- `drawings.html` → `/drawings`
- `ai-art.html` → `/ai-art`
- `music.html` → `/music`
- `puppy.html` → `/personal`
- `payment.html` → `/support`

## Local preview

```bash
npm install
npm run dev
```

Open the local URL shown by Vite, usually:

```text
http://localhost:5173
```

## Production build

```bash
npm run build
npm run preview
```

## Deployment

This project is ready for GitHub + DigitalOcean App Platform.

The `.npmrc` file forces the normal public npm registry:

```text
registry=https://registry.npmjs.org/
```

This prevents npm from trying to use an inaccessible internal registry.

## Structure

```text
public/
  archive/              legacy Java/PDF/source downloads
  downloads/            resume
  media/                hero, research, art, music, personal, support assets
  papers/               research paper PDFs
src/
  content/              profile, skills, projects, galleries, creative sections
  i18n/                 English, Chinese, German translations
  routes/               all website pages
  styles/               global design system
```
