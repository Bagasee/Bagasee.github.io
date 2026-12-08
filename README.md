# bagasee.github.io

Portfolio of **Bagas Setya Nugraha**, full-stack web developer: https://bagasee.github.io

Built with Vite, React, TypeScript, Tailwind CSS v4 and Lenis. It is a static single page: there is no backend or database. All text lives in `content/*.json`, in English and Bahasa Indonesia.

## Run locally

Requires Node.js 20.19+ (LTS recommended).

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # type-check + production build into dist/
npm run preview    # serve dist/ at http://localhost:4173
npm run lint       # ESLint
npm run typecheck  # tsc --noEmit
```

## Project layout

```
content/          all site content (JSON), also edited through Pages CMS
  profile.json      hero, ID card facts, metrics, contact (statement and about are kept but not shown)
  experience.json   timeline
  projects.json     featured + other projects
  skills.json       toolkit rows, "beyond code" paragraph
  education.json    education & certifications
  ui.json           interface text: menu, buttons, section headings
public/
  uploads/          images uploaded through Pages CMS (served at /uploads/...)
  cv/               resume PDF
  favicon.svg, og-image.png, robots.txt, sitemap.xml
src/
  components/       one component per section + ui/ helpers
  lib/content.ts    JSON imports + TypeScript types + link helpers
  lib/i18n.tsx      LanguageProvider, useT(), pick()
  lib/theme.tsx     ThemeProvider (dark/light, saved in localStorage)
  styles/index.css  design tokens (CSS variables), Tailwind theme, keyframes
404.html          custom 404 page (second Vite entry)
.pages.yml        Pages CMS configuration
```

## Editing content

### Option A: Pages CMS (no code)

1. Go to https://app.pagescms.org and sign in with GitHub.
2. Give Pages CMS access to the `bagasee.github.io` repository.
3. Open the repository. Profile, Experience, Projects, Skills and Education each have a form. Interface text opens as raw JSON.
4. Save. Each save is a commit to `master`, and the deploy workflow publishes it automatically in about a minute.

Images (profile photo, project screenshots) are uploaded to `public/uploads/`. Set a project's **Screenshot** field and it fills the browser or phone frame. Use file names without spaces.

### Option B: edit the JSON directly

Edit the files in `content/`, then commit and push to `master`.

- Translatable text is `{ "en": "...", "id": "..." }`. If `id` is empty, English is shown.
- Values written like `[LINKEDIN URL]` are **placeholders**. They count as empty: nothing is shown for them (no link, no role line) until a real value is filled in.
- `projects.json`: `featured: true` puts a project under Selected work (the first is the full-width flagship, the second sits beside its diagram, the rest are shown side by side); the others go in the Other projects list. `order` sets the order.
- `panel.type` picks the frame: `browser`, `phone` or `diagram` (`sources`, then `via`, then `target`). Without an `image`, a frame says "Screenshot: <title>" instead of pretending to be UI.

## Design

The visual direction ("futuristic glass", v2) lives in `DESIGN.md`. Every colour is a CSS variable in `src/styles/index.css` (DESIGN.md section 3); components only use tokens. Fonts are self-hosted through @fontsource: Archivo variable with the width axis (display and body) and IBM Plex Mono (data only). Section reveals use CSS scroll-driven animations with an IntersectionObserver fallback; everything turns off under reduced motion.

## Deploy

`.github/workflows/deploy.yml` runs on every push to `master` (and on manual dispatch). It installs, lints, builds and publishes `dist/` to GitHub Pages. In the repository settings, **Settings → Pages → Source** must be **GitHub Actions**.

The previous version of the site is preserved on the `legacy-site` branch.
