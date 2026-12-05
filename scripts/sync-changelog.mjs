#!/usr/bin/env node
/**
 * Copies the FeX client repository's CHANGELOG.md into src/generated/ so the
 * site always renders the real file instead of a hand-maintained copy.
 *
 *   npm run sync-changelog                   # uses ../client, the checkout next door
 *   npm run sync-changelog -- ../FeX-2026    # or point at it
 *
 * The FeX layout keeps the client at ../client, next to this website folder. A
 * standalone clone is also found when it sits next to this folder.
 *
 * Runs before `dev` and `build`. When the client checkout is missing (a CI
 * checkout, for example) the existing copy is kept and this only warns, so a
 * build never fails over it.
 */
import {
  existsSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  writeFileSync,
} from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const siteRoot = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const target = resolve(siteRoot, "src/generated/changelog.md");

/** A client checkout has both a CHANGELOG and a VERSION file. */
function isClientRepo(dir) {
  return (
    existsSync(resolve(dir, "CHANGELOG.md")) &&
    existsSync(resolve(dir, "VERSION"))
  );
}

function findClientRepo() {
  // The FeX layout: FeX/website and FeX/client side by side.
  const neighbour = resolve(siteRoot, "..", "client");
  if (isClientRepo(neighbour)) {
    return neighbour;
  }

  // A standalone clone dropped next to this folder.
  let entries = [];

  try {
    entries = readdirSync(resolve(siteRoot, ".."), { withFileTypes: true });
  } catch {
    return null;
  }

  for (const entry of entries) {
    if (!entry.isDirectory()) {
      continue;
    }

    const dir = resolve(siteRoot, "..", entry.name);
    if (isClientRepo(dir)) {
      return dir;
    }
  }

  return null;
}

const explicit = process.argv[2] ?? process.env.CHANGELOG_SOURCE;
const source = explicit ? resolve(process.cwd(), explicit) : findClientRepo();

if (!source || !existsSync(source)) {
  if (existsSync(target)) {
    console.warn(
      `[changelog] no client checkout found; keeping the bundled copy at ${target}`,
    );
    process.exit(0);
  }

  console.error(
    "[changelog] no client checkout found and no bundled copy exists. " +
      "Run: npm run sync-changelog -- ../FeX-2026",
  );
  process.exit(1);
}

const changelog = resolve(source, "CHANGELOG.md");
if (!existsSync(changelog)) {
  console.error(`[changelog] ${changelog} does not exist`);
  process.exit(1);
}

const text = readFileSync(changelog, "utf8").replace(/\r\n/g, "\n");
mkdirSync(dirname(target), { recursive: true });
writeFileSync(target, text);

const releases = text.split("\n").filter((line) => /^##\s+/.test(line)).length;
console.log(
  `[changelog] copied ${changelog} -> src/generated/changelog.md (${releases} headings)`,
);
