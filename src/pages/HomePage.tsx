import { Link } from "react-router-dom";
import { FeatureIcon, type FeatureIconName } from "../components/Icons";
import { plannedRoadmapItems } from "../data/roadmap";
import { SITE } from "../data/site";
import {
  entryHighlights,
  formatReleaseDate,
  type ChangelogEntry,
} from "../lib/changelog";
import { useChangelog } from "../lib/changelogData";
import { trackPointer } from "../lib/pointerGlow";
import { formatCountdown, useCountdown } from "../lib/useCountdown";
import { useReveal } from "../lib/useReveal";

type Feature = {
  icon: FeatureIconName;
  title: string;
  body: string;
};

const features: Feature[] = [
  {
    icon: "glass",
    title: "Glass that actually refracts",
    body: "Liquid and frosted glass are a real shader pass, bending and blurring the scene behind the menu.",
  },
  {
    icon: "dashboard",
    title: "A dashboard, not a wall of buttons",
    body: "Your skin, quick access, the server browser and news share one rail instead of a stack of oversized buttons.",
  },
  {
    icon: "palette",
    title: "Make it yours",
    body: "Five menu backgrounds, three button styles and per-surface glass opacity, all switched live in settings.",
  },
  {
    icon: "motion",
    title: "Motion you can turn down",
    body: "Frame-rate independent easing with flat ends and no bounce, and a switch for when you would rather have none.",
  },
  {
    icon: "bolt",
    title: "Straight to the servers",
    body: "PLAY, Enter and P open the server browser directly, so there is one obvious way into a game.",
  },
  {
    icon: "shield",
    title: "DDNet 20.1 underneath",
    body: "Same protocol, same servers, same demos. FeX changes the client around the game, not the game.",
  },
];

const teaserItems = (entry: ChangelogEntry | null): string[] =>
  entry ? entryHighlights(entry).slice(0, 3) : [];

export function HomePage() {
  useReveal([]);

  const countdown = useCountdown(new Date(SITE.releaseUnlock).getTime());
  const entries = useChangelog();
  // The card says "latest release", so skip an Unreleased section on top.
  const latestEntry = entries.find((entry) => !entry.unreleased) ?? entries[0] ?? null;
  const highlights = teaserItems(latestEntry);

  return (
    <>
      <section className="hero" onPointerMove={trackPointer}>
        <span className="hero-glow" aria-hidden="true" />
        <div className="shell">
          <div className="hero-inner">
            <p className="eyebrow">
              <span className="dot" aria-hidden="true" />
              Built on DDNet 20.1
            </p>
            <h1>
              A faster, sharper way to play <span className="accent">DDNet</span>
              .
            </h1>
            <p className="hero-lede">
              FeX is a fast, modern DDNet client for players who want more: a
              dashboard menu, real glass shading and motion that never gets in
              your way, with full DDNet 20.1 server compatibility.
            </p>
            <div className="hero-actions">
              <Link className="btn btn-primary" to="/download">
                Download FeX
                <span className="arrow" aria-hidden="true">
                  &rarr;
                </span>
              </Link>
              <Link className="btn btn-ghost" to="/changelog">
                See what&rsquo;s new
              </Link>
            </div>
            <ul className="hero-meta">
              <li>Forked from Tater Client</li>
              <li>Windows, Linux and macOS</li>
              <li>Same servers, same protocol</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section" id="features" aria-labelledby="features-title">
        <div className="shell">
          <div className="section-head" data-reveal>
            <p className="kicker">Features</p>
            <h2 id="features-title">Everything you touch, rebuilt.</h2>
            <p>
              FeX keeps the game you know and reworks the parts around it: the
              menu, the settings, the look and the feel.
            </p>
          </div>

          <ul className="feature-grid">
            {features.map((feature, index) => (
              <li
                className="feature-item"
                key={feature.title}
                data-reveal
                style={{ transitionDelay: `${index * 55}ms` }}
              >
                <div className="feature" onPointerMove={trackPointer}>
                  <span className="feature-icon" aria-hidden="true">
                    <FeatureIcon name={feature.icon} />
                  </span>
                  <h3>{feature.title}</h3>
                  <p>{feature.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" id="roadmap" aria-labelledby="roadmap-title">
        <div className="shell">
          <div className="roadmap" data-reveal>
            <p className="kicker">More coming</p>
            <h2 id="roadmap-title">Still in the workshop.</h2>
            <p className="roadmap-lede">
              FeX is growing. These are the next planned items on the board —
              not shipped yet, so nothing to promise but plenty to look forward
              to.
            </p>
            <ul className="roadmap-list">
              {plannedRoadmapItems.map((item) => (
                <li className="pill" key={item.name}>
                  <span className="dot" aria-hidden="true" />
                  {item.name}
                </li>
              ))}
            </ul>
            <p className="roadmap-actions">
              <Link className="text-link" to="/roadmap">
                See the full roadmap
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="download-title">
        <div className="shell">
          <div className="download-band" data-reveal>
            <div className="download-band-body">
              <p className="kicker">Download</p>
              <h2 id="download-title">
                {countdown.unlocked ? "FeX is out now." : "FeX lands on Sunday."}
              </h2>
              <p>
                {countdown.unlocked
                  ? "Grab the newest build from GitHub. It is always the latest release, with download counts straight from the release assets."
                  : `The first build unlocks on ${SITE.releaseUnlockLabel}. The download page always points at the latest GitHub release.`}
              </p>
            </div>
            {countdown.unlocked ? (
              <Link className="btn btn-primary" to="/download">
                Get the latest build
                <span className="arrow" aria-hidden="true">
                  &rarr;
                </span>
              </Link>
            ) : (
              <div className="download-band-timer">
                <span className="timer-value">{formatCountdown(countdown)}</span>
                <Link className="text-link" to="/download">
                  Download page
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="whats-new-title">
        <div className="shell">
          <div className="whats-new" data-reveal>
            <div className="whats-new-body">
              <p className="kicker">What&rsquo;s new</p>
              <h2 id="whats-new-title">The latest release</h2>
              {latestEntry ? (
                <>
                  <p className="whats-new-meta">
                    <span className="version-chip">
                      {latestEntry.unreleased
                        ? "Unreleased"
                        : `v${latestEntry.version}`}
                    </span>
                    {latestEntry.date ? (
                      <span className="release-date">
                        {formatReleaseDate(latestEntry.date)}
                      </span>
                    ) : null}
                  </p>
                  {highlights.length > 0 ? (
                    <ul className="whats-new-list">
                      {highlights.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : null}
                </>
              ) : (
                <p className="whats-new-meta">No releases yet.</p>
              )}
            </div>
            <Link className="text-link" to="/changelog">
              Read the full changelog
              <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="community-title">
        <div className="shell">
          <div className="community" data-reveal>
            <div>
              <p className="kicker">Community</p>
              <h2 id="community-title">Talk to other players.</h2>
              <p>
                Bug reports, map talk, builds and release news all happen in the
                FeX Discord. Join us and say hi.
              </p>
            </div>
            <a
              className="btn btn-ghost"
              href={SITE.discordUrl}
              target="_blank"
              rel="noreferrer"
            >
              Join the Discord
              <span className="arrow" aria-hidden="true">
                &rarr;
              </span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
