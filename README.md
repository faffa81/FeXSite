# fex-site

The client-facing website for FeX, a fast, modern DDNet client.

Two pages: a marketing homepage and a changelog that is rendered from a single
markdown file. Static output, no backend, no database.

## Quick start

```sh
npm install
npm run dev      # http://127.0.0.1:5173
```

```sh
npm run build    # type-check, bundle into dist/, add dist/404.html
npm run preview  # serve the built site locally
npm run typecheck
```

## Adding a changelog entry

Everything on `/changelog` comes from [`changelog.md`](changelog.md) at the root
of this repository. The homepage "What's new" card reads the newest entry from
the same file. **You only edit that one file, then commit.**

1. Open `changelog.md`.
2. Add a new release heading **above** the previous release, using the same
   shape as the existing entry:

   ```markdown
   ## [0.2.0] - 2026-12-20

   ### Added

   - A short line about something new, wrapped however you like.
   - A second line.

   ### Fixed

   - A short line about something that broke and now works.
   ```

3. Keep the `##` heading exactly as `## [version] - YYYY-MM-DD` (square brackets
   and a hyphen are both optional, but stay consistent).
4. Use only the section headings `### Added`, `### Changed`, `### Fixed`,
   `### Removed` — in that order — and skip any section that would be empty.
   Other `###` names are rendered too, they just are not part of the convention.
5. Write list items with a leading `- `. Long items can wrap onto the next line;
   a line inside a bullet is joined back onto that bullet.

That's it. Nothing else needs updating: no index to maintain, no code to touch,
no second copy of the notes.

### How it is wired

`changelog.md` is imported as text at build time (`?raw`), parsed by
[`src/lib/changelog.ts`](src/lib/changelog.ts) into release entries and section
groups, and rendered with `marked`. Entries are sorted newest first, and an
`## [Unreleased]` heading, if present, is pinned to the top. The parsed entries
are shared by both pages via `src/lib/changelogData.ts`, so the homepage teaser
and the changelog page can never disagree.

## Deploying (GitHub Pages)

`.github/workflows/deploy.yml` builds the site and publishes it to GitHub Pages
on every push to `main`.

One-time setup: push this repository to GitHub, then in **Settings → Pages** set
**Source** to **GitHub Actions**. The site appears at
`https://<user>.github.io/<repository>/`.

The workflow passes `VITE_BASE=/<repository>/` so assets resolve under the
project page path. `/changelog` works as a deep link because the build also
writes `dist/404.html` (a copy of `index.html`), which GitHub Pages serves for
unknown paths and the router then renders the right page.

For a custom domain, add a `CNAME` file in `public/`, map the domain in
**Settings → Pages**, and drop the `VITE_BASE` override so assets load from `/`.

## Structure

```
changelog.md              the only changelog source of truth
index.html                app shell (skip link target is #content)
scripts/spa-fallback.mjs  copies dist/index.html to dist/404.html after build
src/App.tsx               shell: header, routed pages, footer, scroll handling
src/components/           header, footer, inline feature icons
src/lib/changelog.ts      markdown -> release entries and section groups
src/lib/useReveal.ts      scroll-reveal observer (reduced-motion aware)
src/pages/                HomePage, ChangelogPage, NotFoundPage
src/styles.css            all styling: tokens, layout, motion
```

## Design notes

- One accent colour (red, `--accent` in `src/styles.css`) on a near-black base;
  surfaces, borders and text are defined as tokens at the top of the stylesheet.
- Motion is CSS only: a fade/slide-up on scroll, hover transitions, and a page
  transition on route change. `prefers-reduced-motion: reduce` removes all of it
  and shows revealed content immediately.
- Semantic landmarks, one `h1` per page, a skip link, visible focus rings,
  `aria-current` on the active nav item and keyboard-operable links throughout.
