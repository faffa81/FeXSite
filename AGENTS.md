# AGENTS.md — the FeX website

This repository is the public FeX site: Vite, React and TypeScript, built to
static files. It is one of the three FeX repositories (`website/`, `client/` and
`client/launcher/`), each with its own history.

## Git in this folder only

- Run every git command here: `git status`, `git commit`, `git push`.
- Never run git in the parent folder (`../`, the one holding all three). It is
  not a repository, and a commit there would swallow the website, the client and
  the launcher into one history.
- A change that also touches the client is a second commit in `../client/`, with
  its own message. Never stage a file from another repository into this one.

## Commit after every change

Conventional Commits, one logical change per commit, imperative subject of at
most 72 characters with no trailing period, and the reason in the body:

- `feat: …` a new page, section or visible behaviour
- `fix: …` a bug
- `content: …` copy, dates or data only
- `docs: …` README and comments only
- `refactor: …`, `perf: …`, `build: …`, `chore: …`

Push means deploy: `main` is published to GitHub Pages by
`.github/workflows/deploy.yml` on every push. Run `npm run build` before
pushing.

## The changelog is written here

[`CHANGELOG.md`](CHANGELOG.md) at the root of this repository **is** the
changelog: `/changelog` and the homepage "What's new" card render that file
directly, with no copy to sync. The client repository has no changelog any
more, and `../client/AGENTS.md` sends changelog work here.

Any change to the changelog is a change in this repository: edit the file
here, run `npm run build`, then commit it on its own as `content: …` and push
from this folder. Never write release notes into the client, and never stage
a file from `../client` into a commit here.

## Voice and design

- Write for players, in plain language: what they see or can now do. No file
  paths, class names or internal jargon.
- One accent colour (`--accent` in `src/styles.css`) on the near-black base. Do
  not add a second accent, and do not add a light theme.
- CSS-only motion, and everything must collapse under
  `prefers-reduced-motion: reduce`.
- Semantic landmarks, one `h1` per page, visible focus rings, keyboard reachable
  controls, and no backend, accounts, database, analytics or tracking.
