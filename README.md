# bagasee.github.io

Portfolio of **Bagas Setya Nugraha**, full-stack web developer: https://bagasee.github.io

Built with Vite, React, TypeScript, Tailwind CSS v4, Motion and Lenis. It is a static single page: there is no backend or database. All text lives in `content/*.json`, in English and Bahasa Indonesia.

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
  profile.json      hero, about, facts, contact
  experience.json   timeline
  projects.json     featured + other projects
  skills.json       marquee, toolkit groups, "beyond code"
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

Images (profile photo, project screenshots) are uploaded to `public/uploads/`. Set the project's **Screenshot** field and it replaces the visual panel.

### Option B: edit the JSON directly

Edit the files in `content/`, then commit and push to `master`.

- Translatable text is `{ "en": "...", "id": "..." }`. If `id` is empty, English is shown.
- Values written like `[LINKEDIN URL]` are **placeholders**. They count as empty: no link or button is rendered until a real value is filled in. The `[YOUR ROLE]` text is shown on purpose, as a reminder.
- `projects.json`: `featured: true` shows a large sticky card, otherwise the project appears under "More projects". `order` sets the order. `accent` is one of `amber`, `tangerine`, `coral`, `sky`, `mint`.
- A featured project with no `image` shows the panel described by `panel.type`: `flow` (numbered steps), `pipeline` (sources, then engine, then target) or `placeholder` (set `device: "phone"` for a phone frame).

## Theme and colours

Every colour is a CSS variable in `src/styles/index.css`. Components only use tokens. To switch the primary accent (for example from amber to tangerine), change `--acc` (and `--g1`) for the dark and light themes in that one file.

The light-theme accents are slightly darker than the original spec, so that small 11–12px labels on card surfaces keep a contrast of at least 4.5:1.

## Deploy

`.github/workflows/deploy.yml` runs on every push to `master` (and on manual dispatch). It installs, lints, builds and publishes `dist/` to GitHub Pages. In the repository settings, **Settings → Pages → Source** must be **GitHub Actions**.

The previous version of the site is preserved on the `legacy-site` branch.
