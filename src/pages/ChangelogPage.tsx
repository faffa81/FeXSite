import { Link } from "react-router-dom";
import { formatReleaseDate } from "../lib/changelog";
import { changelogEntries } from "../lib/changelogData";
import { useReveal } from "../lib/useReveal";

export function ChangelogPage() {
  useReveal([]);

  return (
    <>
      <section className="page-head">
        <div className="shell">
          <p className="kicker">Changelog</p>
          <h1>Every change, newest first.</h1>
          <p className="page-lede">
            This page is rendered from <code>changelog.md</code> in the
            repository, so the file and the site cannot drift apart.
          </p>
        </div>
      </section>

      <section className="section changelog-section" aria-labelledby="releases">
        <div className="shell">
          <h2 id="releases" className="visually-hidden">
            Releases
          </h2>

          {changelogEntries.length === 0 ? (
            <p className="empty-state">
              No releases yet. The first entry will show up here as soon as it
              lands in <code>changelog.md</code>.
            </p>
          ) : (
            <ol className="changelog-list">
              {changelogEntries.map((entry, index) => (
                <li key={entry.id}>
                  <article
                    className="release"
                    id={entry.id}
                    data-reveal
                    style={{ transitionDelay: `${Math.min(index, 4) * 45}ms` }}
                  >
                    <header className="release-head">
                      <h2>{entry.unreleased ? "Unreleased" : entry.version}</h2>
                      {entry.date ? (
                        <p className="release-date">
                          <time dateTime={entry.date}>
                            {formatReleaseDate(entry.date)}
                          </time>
                        </p>
                      ) : null}
                    </header>

                    <div className="release-body">
                      {entry.groups.map((group) => (
                        <section className="release-group" key={group.name}>
                          <h3>{group.name}</h3>
                          {/* Authored in this repository's changelog.md. */}
                          <div
                            className="prose"
                            dangerouslySetInnerHTML={{ __html: group.html }}
                          />
                        </section>
                      ))}
                    </div>
                  </article>
                </li>
              ))}
            </ol>
          )}

          <p className="changelog-back">
            <Link className="text-link" to="/">
              <span aria-hidden="true">&larr;</span> Back to the homepage
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
