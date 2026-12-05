import { marked } from "marked";

export type ChangelogGroup = {
  /** Section name as written in the file, for example "Added". */
  name: string;
  /** Rendered HTML for the section body. */
  html: string;
  /** Plain-text list items, used for the homepage teaser. */
  items: string[];
};

export type ChangelogEntry = {
  id: string;
  version: string;
  date: string | null;
  unreleased: boolean;
  groups: ChangelogGroup[];
};

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function slugify(value: string): string {
  return (
    value
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "release"
  );
}

/** Turn inline markdown into readable text for the teaser. */
export function plainText(markdown: string): string {
  return markdown
    .replace(/!\[[^\]]*\]\([^)]*\)/g, "")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[*_`~]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

/** "0.1.0 - 2026-12-05", "[0.1.0] - 2026-12-05" and "Unreleased" all work. */
function parseHeading(text: string): {
  version: string;
  date: string | null;
  unreleased: boolean;
} {
  const match = /^\[?([^\]]+?)\]?(?:\s+[—–-]\s+(.+))?$/.exec(text.trim());
  const version = (match?.[1] ?? text).trim();
  const rawDate = (match?.[2] ?? "").replace(/[[\]]/g, "").trim();

  return {
    version,
    date: rawDate === "" ? null : rawDate,
    unreleased: /^unreleased$/i.test(version),
  };
}

function collectItems(lines: string[]): string[] {
  const items: string[] = [];

  for (const line of lines) {
    const bullet = /^\s{0,3}[-*+]\s+(.*)$/.exec(line);
    if (bullet) {
      items.push(bullet[1].trim());
      continue;
    }

    const continuation = line.trim();
    if (continuation !== "" && items.length > 0) {
      items[items.length - 1] += ` ${continuation}`;
    }
  }

  return items.map(plainText).filter((item) => item !== "");
}

function renderMarkdown(markdown: string): string {
  return marked.parse(markdown, { async: false }) as string;
}

/**
 * Parse the repository changelog. Only `##` release headings, `###` section
 * headings and the markdown inside those sections matter, so anything else in
 * the file (the intro text) is ignored.
 */
export function parseChangelog(markdown: string): ChangelogEntry[] {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  const entries: ChangelogEntry[] = [];

  let entry: ChangelogEntry | null = null;
  let group: { name: string; lines: string[] } | null = null;
  let inFence = false;

  const flushGroup = () => {
    if (entry && group) {
      const body = group.lines.join("\n").trim();
      if (body !== "") {
        entry.groups.push({
          name: group.name,
          html: renderMarkdown(body),
          items: collectItems(group.lines),
        });
      }
    }
    group = null;
  };

  const flushEntry = () => {
    if (entry) {
      flushGroup();
      if (entry.groups.length > 0) {
        entries.push(entry);
      }
    }
    entry = null;
  };

  for (const line of lines) {
    if (/^\s*```/.test(line)) {
      inFence = !inFence;
    }

    if (!inFence) {
      const release = /^##\s+(.+?)\s*$/.exec(line);
      if (release) {
        flushEntry();
        const heading = parseHeading(release[1]);
        entry = {
          id: slugify(heading.version),
          version: heading.version,
          date: heading.date,
          unreleased: heading.unreleased,
          groups: [],
        };
        continue;
      }

      const section = /^###\s+(.+?)\s*$/.exec(line);
      if (section && entry) {
        flushGroup();
        group = { name: section[1].trim(), lines: [] };
        continue;
      }
    }

    if (group) {
      group.lines.push(line);
    }
  }

  flushEntry();

  return entries;
}

function timestamp(date: string | null): number {
  if (!date) {
    return Number.NaN;
  }
  return Date.parse(date);
}

/** Newest first, with an "Unreleased" entry pinned above every release. */
export function sortEntries(entries: ChangelogEntry[]): ChangelogEntry[] {
  return [...entries].sort((a, b) => {
    if (a.unreleased !== b.unreleased) {
      return a.unreleased ? -1 : 1;
    }

    const aTime = timestamp(a.date);
    const bTime = timestamp(b.date);

    if (Number.isNaN(aTime) || Number.isNaN(bTime)) {
      return 0;
    }

    if (aTime !== bTime) {
      return bTime - aTime;
    }

    // Same day: the final release sorts above its pre-release.
    return Number(a.version.includes("-")) - Number(b.version.includes("-"));
  });
}

/** "2026-12-05" -> "5 December 2026", left alone when it is not a date. */
export function formatReleaseDate(date: string): string {
  const parts = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  if (!parts) {
    return date;
  }

  const month = MONTHS[Number(parts[2]) - 1];
  return month ? `${Number(parts[3])} ${month} ${parts[1]}` : date;
}

export function entryHighlights(entry: ChangelogEntry): string[] {
  return entry.groups.flatMap((group) => group.items);
}
