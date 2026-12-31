# nota-site

The landing page for [Nota](https://github.com/nota-daw/nota), the free, open-source DAW.
Implements the "Nota Site" design from `nota-design`.

Vite + React + TypeScript, built to a static `dist/`.

```bash
npm install
npm run dev      # http://localhost:5173
npm run snapshot # refresh src/data/github.json (latest release, contributors) from GitHub
npm run build    # type-check and build to dist/
```

## Layout

- `src/App.tsx` — the page, in order: Nav, Hero, WhatsNew, AudioTools, DeviceGallery, More, Compare, Support, Download, Contributors, Footer
- `src/sections/` — the page sections. `WhatsNew.tsx` is written by hand for each release; `Compare.tsx` holds the comparison table and the date its rows were checked against the vendors' pages; `Thanks.tsx` is the dialog with the install steps that opens when a download starts
- `src/components/` — `Seg` (a segmented switch) and `Shot` (a screenshot that opens large on a click)
- `src/features/devices/` — the device gallery; `devices.json` lists each device with its category, kind and text. `isNew` adds a "New" tag; `unreleased` marks a device merged after the latest release, which is shown but not counted
- `src/lib/counts.ts` — the instrument, effect and device counts in the copy and meta description, derived from `devices.json` so they move with the gallery
- `src/data/donate.json` — the Boosty links and wallet addresses as QR codes. The addresses are the ones in nota's README; change both together and check that each code decodes to its address
- `scripts/github-snapshot.mjs` → `src/data/github.json` — the latest nota-daw/nota release (version, date, assets) and the contributors across the nota-daw repos, snapshotted at build time; on a failed fetch it keeps the committed file
- `src/lib/release.ts` — starts from the snapshot, then fetches the latest GitHub release and picks the download for the visitor's OS; falls back to the releases page offline
- `src/styles.css` — Studio Dark / Studio Light tokens (from the app's `Theme/Themes/studio-*.json`, the style guide of nota spec 038) and the page styles. The site follows the app's look: one typeface (Geist with tabular figures), controls on a faint well with no border, the soft orange tint for what is picked and solid orange only for the main call to action, corners 9 / 7 / 6 / 5

## Screenshots

Every image is the real app, not a mock-up. They are AVIF (quality 60, encoded from the lossless
renders) and come in Studio Dark (`<name>.avif`) and Studio Light (`<name>-light.avif`); `useShot()`
in `src/lib/theme.ts` picks the one matching the site theme, which follows the system until the
visitor picks one with the moon button.

- `public/shots/` — the app's views and windows, rendered headlessly at 2x (the nota-docs `shots/app` harness) with the "Night Drive" demo. `stems` and `midi` show what htdemucs and basic-pitch returned for it; `generate-*` show the Generate audio panel as it is with a model installed, before anything is generated
- `public/devices/` — one card per device, named after it in `devices.json`
- `public/remote/` — Nota Remote's phone screens, connected to the app, on a 390 x 844 viewport at 2x

## Deploy

`.github/workflows/deploy.yml` builds and publishes to GitHub Pages on every push to `main` and daily,
running `npm run snapshot` first so the release and contributor figures stay current.
Enable it once in the repo: Settings → Pages → Source: **GitHub Actions**.
