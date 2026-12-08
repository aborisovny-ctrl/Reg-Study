# CPA REG Study 2026

A static, mobile-first study companion for personal use. No API, sign-in, external libraries or build step is needed to deploy. The material summarizes the earlier 19-module REG cheat sheet; it does not reproduce the NINJA books and is not an exhaustive verification of the law.

## Publish on GitHub Pages
1. Create a **new** repository (e.g. `reg-study`) at https://github.com/new. On GitHub Free, Pages normally requires a public repository; check your plan if you want to use a private repository. A normal Pages site is public even when its source repo is private, unless eligible private Pages access controls are configured.
2. Upload the contents of this folder to the repository root and commit to `main`. At minimum upload `index.html`, `manifest.webmanifest`, `sw.js`, `icon-192.png`, `icon-512.png` and `.nojekyll`. Do not upload your NINJA PDFs or your progress backup.
3. Open repository **Settings → Pages → Build and deployment**. Choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then Save.
4. Open the published link shown in Settings → Pages. On iPhone, open it in Safari, use Share → Add to Home Screen. The service worker caches the app for offline use after a successful hosted load. If updating the service worker assets, increment its CACHE version.

## Features
- All 19 modules: searchable, collapsible notes and individual concept checkboxes.
- One or more recall cards for every cheat-sheet concept, with focused supplemental cards, search and topic filters.
- Local spaced review: Again (10 min), Hard (1 day), Good (3 days then growing intervals). Due/new, all, missed and unreviewed views; shuffle and skip.
- Quick-reference tables, module progress, separate manual quiz score log (enter scores manually).
- Local JSON backup/restore. No backend or cloud synchronization. Progress is tied to the browser/origin; clearing site data may remove it. Export before migrating.

## Files
- `index.html` is the complete study app (embedded data, CSS and JS).
- `manifest.webmanifest`, `sw.js`, and icons support installation and offline hosting.
- `data.json` contains the full modules and deck, also available for editing or export.

The HTML can be opened locally on a desktop. For iPhone use the hosted Pages URL; local file previews may not support JavaScript or persistent storage.
