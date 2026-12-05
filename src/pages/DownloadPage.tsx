import { Link } from "react-router-dom";
import { SITE } from "../data/site";
import { formatReleaseDate } from "../lib/changelog";
import { formatCount, useReleases } from "../lib/release";
import { useCountdown } from "../lib/useCountdown";

/**
 * The download gate. The build unlocks at 18:00 CET on release day; before that
 * the page shows a countdown and no download links.
 */
export function DownloadPage() {
  const unlockAt = new Date(SITE.releaseUnlock).getTime();
  const countdown = useCountdown(unlockAt);

  return (
    <>
      <section className="page-head">
        <div className="shell">
          <p className="kicker">Download</p>
          <h1>
            {countdown.unlocked ? "FeX is ready to play." : "FeX lands on Sunday."}
          </h1>
          <p className="page-lede">
            FeX ships as a portable build for Windows, Linux and macOS. The
            buttons below always point at the newest release on GitHub — no
            launcher, no account.
          </p>
        </div>
      </section>

      <section className="section download-section" aria-label="Download FeX">
        <div className="shell">
          {countdown.unlocked ? (
            <ReleasePanel />
          ) : (
            <CountdownPanel
              days={countdown.days}
              hours={countdown.hours}
              minutes={countdown.minutes}
              seconds={countdown.seconds}
            />
          )}
        </div>
      </section>
    </>
  );
}

type CountdownPanelProps = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
};

function CountdownPanel(props: CountdownPanelProps) {
  const units = [
    { label: "Days", value: props.days },
    { label: "Hours", value: props.hours },
    { label: "Minutes", value: props.minutes },
    { label: "Seconds", value: props.seconds },
  ];

  return (
    <div className="download-panel" data-reveal>
      <div className="panel-head">
        <span className="pill">
          <span className="dot" aria-hidden="true" />
          Releasing soon
        </span>
        <p className="release-date">{SITE.releaseUnlockLabel}</p>
      </div>

      <div
        className="countdown"
        role="timer"
        aria-label="Time until the release"
      >
        {units.map((unit) => (
          <div className="countdown-unit" key={unit.label}>
            <span className="countdown-value" key={unit.value}>
              {String(unit.value).padStart(2, "0")}
            </span>
            <span className="countdown-label">{unit.label}</span>
          </div>
        ))}
      </div>

      <p className="panel-note">
        The download unlocks here the moment the release goes live, and it will
        always be the latest build on GitHub. Until then you can read{" "}
        <Link to="/changelog">what is in it</Link>.
      </p>
    </div>
  );
}

function ReleasePanel() {
  const { data, error, loading } = useReleases(true);

  if (loading) {
    return (
      <div className="download-panel">
        <p className="panel-note">Checking the latest release on GitHub…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="download-panel">
        <h2>GitHub could not be reached</h2>
        <p className="panel-note">
          {error}. The releases page still works if you want to grab a build
          directly.
        </p>
        <p>
          <a
            className="btn btn-ghost"
            href={SITE.releasesUrl}
            target="_blank"
            rel="noreferrer"
          >
            Open GitHub releases
          </a>
        </p>
      </div>
    );
  }

  const latest = data?.latest ?? null;

  if (!latest) {
    return (
      <div className="download-panel">
        <h2>No build published yet</h2>
        <p className="panel-note">
          The countdown has finished but the first release has not appeared on
          GitHub yet. This page picks it up automatically as soon as it does.
        </p>
        <p>
          <a
            className="btn btn-ghost"
            href={SITE.releasesUrl}
            target="_blank"
            rel="noreferrer"
          >
            Check GitHub releases
          </a>
        </p>
      </div>
    );
  }

  return (
    <div className="download-panel">
      <div className="panel-head">
        <h2>{latest.tag}</h2>
        {latest.publishedAt ? (
          <p className="release-date">
            <time dateTime={latest.publishedAt.slice(0, 10)}>
              {formatReleaseDate(latest.publishedAt.slice(0, 10))}
            </time>
          </p>
        ) : null}
      </div>

      {latest.assets.length > 0 ? (
        <ul className="asset-list">
          {latest.assets.map((asset) => (
            <li key={asset.name}>
              <a className="asset-button" href={asset.url}>
                <span className="asset-platform">{asset.platform}</span>
                <span className="asset-meta">
                  {formatCount(asset.downloads)} downloads · {asset.name}
                </span>
              </a>
            </li>
          ))}
        </ul>
      ) : (
        <p className="panel-note">
          This release has no attached files yet. Check the release page on
          GitHub.
        </p>
      )}

      <dl className="stat-row">
        <div className="stat">
          <dt className="stat-label">Downloads, all releases</dt>
          <dd className="stat-value">{formatCount(data?.totalDownloads ?? 0)}</dd>
        </div>
        <div className="stat">
          <dt className="stat-label">Downloads, {latest.tag}</dt>
          <dd className="stat-value">{formatCount(latest.downloads)}</dd>
        </div>
        <div className="stat">
          <dt className="stat-label">Releases published</dt>
          <dd className="stat-value">{formatCount(data?.releaseCount ?? 0)}</dd>
        </div>
      </dl>

      <p className="panel-actions">
        <a
          className="text-link"
          href={SITE.releasesUrl}
          target="_blank"
          rel="noreferrer"
        >
          All releases on GitHub
          <span aria-hidden="true">&rarr;</span>
        </a>
      </p>
    </div>
  );
}
