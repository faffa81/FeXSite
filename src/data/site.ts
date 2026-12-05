/** Everything site-wide that points somewhere else. */
export const SITE = {
  name: "FeX",
  tagline: "a fast, modern DDNet client",
  repo: "faffa81/FeX-2026",
  repoUrl: "https://github.com/faffa81/FeX-2026",
  releasesUrl: "https://github.com/faffa81/FeX-2026/releases",
  /** The client's own changelog, rendered live so notes need no site deploy. */
  changelogUrl:
    "https://raw.githubusercontent.com/faffa81/FeX-2026/master/CHANGELOG.md",
  changelogPageUrl:
    "https://github.com/faffa81/FeX-2026/blob/master/CHANGELOG.md",
  discordUrl: "https://discord.gg/gH4Qhgjtah",
  ddnetUrl: "https://ddnet.org",
  tclientUrl: "https://github.com/TaterClient/TClient",
  teeworldsUrl: "https://www.teeworlds.com",
  /** Sunday 6 December 2026, 18:00 CET. Change this to move the download gate. */
  releaseUnlock: "2026-12-06T18:00:00+01:00",
  releaseUnlockLabel: "Sunday 6 December 2026, 18:00 CET",
} as const;
