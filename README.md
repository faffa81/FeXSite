# FeX website

The client-facing website for FeX, a fast, modern DDNet client.

The FeX project is three separate repositories that share one folder: this site
in `website/`, the client in `client/` and the launcher in `client/launcher/`.
Each has its own history and is committed and pushed on its own — see
[`AGENTS.md`](AGENTS.md) for that rule.

Pages: a marketing homepage, `/download`, `/roadmap`, `/changelog` and the two
legal pages `/legal` and `/privacy`. Static output, no backend, no database.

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

## Changelog

`/changelog` and the homepage "What's new" card render
[`CHANGELOG.md`](CHANGELOG.md) at the root of this repository. There is no
copy to sync and no second list: write the notes once, here, in
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/) format. The client
repository has no changelog any more; `../client/AGENTS.md` points here.

```markdown
## [2026.2] - 2026-12-20

### Added

- A short line about something new, wrapped however you like.

### Fixed

- A line about something that broke and now works.
```

- `## [2026.2] - YYYY-MM-DD` opens a release and `## [Unreleased]` opens the
  next one. Every `###` heading becomes a section (Added, Changed, Fixed,
  Removed, Notes and anything else), wrapped lines are joined back into their
  bullet, and text above the first `##` heading is ignored.
- Entries sort newest first, `Unreleased` stays on top, and on the same day a
  final release sorts above its beta.
- The page also refetches `SITE.changelogUrl` in
  [`src/data/site.ts`](src/data/site.ts) — the raw file on GitHub — so a new
  release appears without redeploying the site. It is cached for five minutes
  and silently falls back to the bundled copy when GitHub cannot be reached.
- The copy bundled into the build is `CHANGELOG.md` itself, imported with
  Vite's `?raw`, so `npm run build` needs no extra step.
The parser is [`src/lib/changelog.ts`](src/lib/changelog.ts) and sections are
rendered with `marked`.

## Download page and countdown

`/download` is gated by a countdown and then shows the newest GitHub release.

- **Release repository** — `SITE.repo` in [`src/data/site.ts`](src/data/site.ts)
  (`faffa81/FeX-2026`). The page calls the public GitHub API for that repo's
  releases, so the download buttons always point at whatever is newest. No
  build step is needed when you publish a release.
- **Release moment** — `SITE.releaseUnlock` in the same file, an ISO timestamp
  with an offset (`2026-12-06T18:00:00+01:00` = Sunday 18:00 CET). Before that
  instant the page shows a live countdown and no download links; after it, the
  download unlocks and stays unlocked. Change that one string to move the date.
- **Download counts** — summed from the release assets that GitHub reports, so
  they are real download numbers, not page views. They appear once the first
  release exists; GitHub allows 60 anonymous API calls per hour per IP, so the
  result is cached in `sessionStorage` for five minutes.

If the API call fails, the page says so and links to the GitHub releases page
instead of showing a broken button.

## Roadmap

`/roadmap` is driven by [`src/data/roadmap.ts`](src/data/roadmap.ts), which
mirrors the client's `ROADMAP.md`. Each item is `planned` (not shipped) or
`inherited` (already part of the Tater Client base). The homepage shows only the
planned ones.

## Legal pages

`/legal` is a plain-English legal notice and `/privacy` says what the site does
with data — no statutory citations, just the facts a visitor needs. The
provider's name, street, city and email live in
[`src/data/legal.ts`](src/data/legal.ts); while those still hold bracketed
placeholders, the notice shows a visible warning. Fill them in before
publishing.

The site sets no cookies and runs no tracker, so there is no consent banner —
the privacy page documents the GitHub Pages hosting and the direct GitHub API
calls instead.

## Deploying (GitHub Pages)

The repository is [`faffa81/FeXSite`](https://github.com/faffa81/FeXSite) and
the site is served at <https://faffa81.github.io/FeXSite/>.
`.github/workflows/deploy.yml` builds and publishes it on every push to `main`,
so there is no `gh-pages` branch to maintain.

Pages is set to build through **GitHub Actions**
(**Settings → Pages → Source: GitHub Actions**). The workflow passes
`VITE_BASE=/<repository>/` so assets resolve under the project page path, and
`/changelog` and the other routes survive a direct load because the build also
writes `dist/404.html` (a copy of `index.html`), which GitHub Pages serves for
unknown paths.

For a custom domain, add a `CNAME` file in `public/`, map the domain in
**Settings → Pages**, and drop the `VITE_BASE` override so assets load from `/`.

## Assets and credits

- `public/fex-logo.png` and `public/fex-logo-small.png` are the client's own
  logo (`docs/assets/FeX_logo.png` and `data/fex_logo.png` in the client repo),
  used in the header, the footer and the favicon.
- The footer credits Tater Client (the upstream this fork is based on), DDNet
  and Teeworlds. Keep those links if you reuse this site.

## Structure

```
AGENTS.md                 git and content rules for this repository
CHANGELOG.md              the changelog, written here and rendered by the site
public/                   logo files
scripts/spa-fallback.mjs  copies dist/index.html to dist/404.html after build
src/App.tsx               shell: header, routes, footer, scroll handling
src/data/site.ts          repo, Discord, credit links and the release moment
src/data/legal.ts         operator name, address and email for the legal pages
src/data/roadmap.ts       roadmap items and their status
src/lib/changelog.ts      markdown -> release entries and section groups
src/lib/release.ts        GitHub releases: latest build, assets, download totals
src/lib/useCountdown.ts   release countdown
src/lib/useReveal.ts      scroll-reveal observer (reduced-motion aware)
src/pages/                Home, Download, Roadmap, Changelog, Legal, Privacy,
                          NotFound
src/styles.css            all styling: tokens, layout, motion
```

## Design notes

- One accent colour (red, `--accent` in `src/styles.css`) on a near-black base.
- Motion is CSS only: fade/slide-up on scroll, hover transitions and a page
  transition. `prefers-reduced-motion: reduce` removes all of it.
- Wide screens (1200px and up) get a custom scroll rail instead of the native
  scrollbar: a gradient trail with a glowing bead that marks your position,
  reads the percentage on hover and can be dragged to scroll. Narrower screens
  keep the themed native scrollbar. It lives in
  `src/components/ScrollRail.tsx`.
- The hero light follows the pointer and feature cards pick up a soft sheen,
  both driven by `src/lib/pointerGlow.ts`, and the hero bloom drifts slowly.
  All of it is switched off under `prefers-reduced-motion: reduce`.
- Semantic landmarks, one `h1` per page, a skip link, visible focus rings and
  `aria-current` on the active nav item.
