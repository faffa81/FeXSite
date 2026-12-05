import { useEffect, useState } from "react";
import { SITE } from "../data/site";

export type ReleaseAsset = {
  name: string;
  url: string;
  downloads: number;
  platform: string;
};

export type ReleaseInfo = {
  tag: string;
  title: string;
  publishedAt: string | null;
  pageUrl: string;
  assets: ReleaseAsset[];
  downloads: number;
};

export type ReleaseData = {
  latest: ReleaseInfo | null;
  totalDownloads: number;
  releaseCount: number;
};

type GithubAsset = {
  name: string;
  browser_download_url: string;
  download_count: number;
};

type GithubRelease = {
  tag_name: string;
  name: string | null;
  html_url: string;
  published_at: string | null;
  draft: boolean;
  assets: GithubAsset[];
};

const CACHE_KEY = `fex:releases:${SITE.repo}:v1`;
const CACHE_TTL_MS = 5 * 60 * 1000;

/** Ordered so the platform most people want is listed first. */
const PLATFORMS: Array<{ test: RegExp; label: string; rank: number }> = [
  { test: /win|\.exe$|\.msi$/, label: "Windows", rank: 0 },
  {
    test: /linux|ubuntu|debian|\.appimage$|\.deb$|\.rpm$|\.tar\.xz$/,
    label: "Linux",
    rank: 1,
  },
  { test: /mac|osx|darwin|\.dmg$/, label: "macOS", rank: 2 },
  { test: /android|\.apk$/, label: "Android", rank: 3 },
];

function platformFor(assetName: string): { label: string; rank: number } {
  const lower = assetName.toLowerCase();
  return (
    PLATFORMS.find((platform) => platform.test.test(lower)) ?? {
      label: "Download",
      rank: 9,
    }
  );
}

/** Pure, so the shape of the GitHub response stays in one place. */
export function summarizeReleases(releases: GithubRelease[]): ReleaseData {
  const published = releases
    .filter((release) => !release.draft && Array.isArray(release.assets))
    .sort((a, b) => timestamp(b.published_at) - timestamp(a.published_at));

  const totalDownloads = published.reduce(
    (sum, release) =>
      sum +
      release.assets.reduce((assetSum, asset) => assetSum + asset.download_count, 0),
    0,
  );

  const latest = published[0];

  if (!latest) {
    return { latest: null, totalDownloads: 0, releaseCount: published.length };
  }

  return {
    latest: {
      tag: latest.tag_name,
      title: latest.name ?? latest.tag_name,
      publishedAt: latest.published_at,
      pageUrl: latest.html_url,
      downloads: latest.assets.reduce(
        (sum, asset) => sum + asset.download_count,
        0,
      ),
      assets: latest.assets
        .map((asset) => {
          const platform = platformFor(asset.name);
          return {
            name: asset.name,
            url: asset.browser_download_url,
            downloads: asset.download_count,
            platform: platform.label,
            rank: platform.rank,
          };
        })
        .sort((a, b) => a.rank - b.rank || a.name.localeCompare(b.name))
        .map(({ rank: _rank, ...asset }) => asset),
    },
    totalDownloads,
    releaseCount: published.length,
  };
}

function timestamp(date: string | null): number {
  const value = date ? Date.parse(date) : Number.NaN;
  return Number.isNaN(value) ? 0 : value;
}

function readCache(): ReleaseData | null {
  try {
    const raw = window.sessionStorage.getItem(CACHE_KEY);
    if (!raw) {
      return null;
    }
    const parsed = JSON.parse(raw) as { at: number; data: ReleaseData };
    if (typeof parsed.at !== "number" || Date.now() - parsed.at > CACHE_TTL_MS) {
      return null;
    }
    return parsed.data;
  } catch {
    return null;
  }
}

function writeCache(data: ReleaseData): void {
  try {
    window.sessionStorage.setItem(
      CACHE_KEY,
      JSON.stringify({ at: Date.now(), data }),
    );
  } catch {
    // Storage can be unavailable; the fetch just repeats next time.
  }
}

async function loadReleases(signal?: AbortSignal): Promise<ReleaseData> {
  const cached = readCache();
  if (cached) {
    return cached;
  }

  const response = await fetch(
    `https://api.github.com/repos/${SITE.repo}/releases?per_page=100`,
    {
      headers: { Accept: "application/vnd.github+json" },
      signal,
    },
  );

  if (!response.ok) {
    throw new Error(`GitHub answered ${response.status}`);
  }

  const payload: unknown = await response.json();
  const data = summarizeReleases(
    Array.isArray(payload) ? (payload as GithubRelease[]) : [],
  );
  writeCache(data);

  return data;
}

type ReleasesState = {
  data: ReleaseData | null;
  error: string | null;
  loading: boolean;
};

/** The latest published release and the download totals, straight from GitHub. */
export function useReleases(enabled: boolean): ReleasesState {
  const [state, setState] = useState<ReleasesState>({
    data: null,
    error: null,
    loading: enabled,
  });

  useEffect(() => {
    if (!enabled) {
      return;
    }

    const controller = new AbortController();
    setState((current) => ({ ...current, loading: true }));

    loadReleases(controller.signal)
      .then((data) => setState({ data, error: null, loading: false }))
      .catch((error: unknown) => {
        if (controller.signal.aborted) {
          return;
        }
        setState({
          data: null,
          error: error instanceof Error ? error.message : "Unknown error",
          loading: false,
        });
      });

    return () => controller.abort();
  }, [enabled]);

  return state;
}

export function formatCount(value: number): string {
  return new Intl.NumberFormat("en-US").format(value);
}
