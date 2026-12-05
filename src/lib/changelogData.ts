import { useEffect, useState } from "react";
import { SITE } from "../data/site";
import snapshot from "../generated/changelog.md?raw";
import { parseChangelog, sortEntries, type ChangelogEntry } from "./changelog";

/**
 * `src/generated/changelog.md` is the client repository's own CHANGELOG.md,
 * copied in by `npm run sync-changelog` before dev and build. It is what the
 * page shows first, so nothing is blank while the live copy loads.
 */
export const bundledEntries: ChangelogEntry[] = sortEntries(
  parseChangelog(snapshot),
);

const CACHE_KEY = `fex:changelog:${SITE.repo}:v1`;
const CACHE_TTL_MS = 5 * 60 * 1000;

function readCache(): string | null {
  try {
    const stored = window.sessionStorage.getItem(CACHE_KEY);
    if (!stored) {
      return null;
    }

    const parsed = JSON.parse(stored) as { text?: unknown; at?: unknown };
    if (
      typeof parsed.text !== "string" ||
      typeof parsed.at !== "number" ||
      Date.now() - parsed.at > CACHE_TTL_MS
    ) {
      return null;
    }

    return parsed.text;
  } catch {
    return null;
  }
}

function writeCache(text: string): void {
  try {
    window.sessionStorage.setItem(
      CACHE_KEY,
      JSON.stringify({ text, at: Date.now() }),
    );
  } catch {
    // Private mode or a full storage bucket: the bundled copy is enough.
  }
}

/**
 * Renders the changelog from the client repository's CHANGELOG.md: the bundled
 * copy immediately, then the raw file from GitHub so new notes appear without
 * redeploying the site. If GitHub is unreachable the bundled copy stays.
 */
export function useChangelog(): ChangelogEntry[] {
  const [entries, setEntries] = useState<ChangelogEntry[]>(() => {
    const cached = readCache();
    return cached ? sortEntries(parseChangelog(cached)) : bundledEntries;
  });

  useEffect(() => {
    const controller = new AbortController();

    fetch(SITE.changelogUrl, { signal: controller.signal })
      .then((response) => {
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }
        return response.text();
      })
      .then((text) => {
        if (text.trim() === "") {
          throw new Error("empty changelog");
        }

        const parsed = sortEntries(parseChangelog(text));
        if (parsed.length === 0) {
          throw new Error("no release headings");
        }

        writeCache(text);
        setEntries(parsed);
      })
      .catch(() => {
        // Keep whatever the bundled copy already showed.
      });

    return () => controller.abort();
  }, []);

  return entries;
}
