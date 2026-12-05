import raw from "../../changelog.md?raw";
import { parseChangelog, sortEntries } from "./changelog";

/** changelog.md is bundled at build time, so it is the only source of truth. */
export const changelogEntries = sortEntries(parseChangelog(raw));
export const latestEntry = changelogEntries[0] ?? null;
