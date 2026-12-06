import { Link } from "react-router-dom";
import { LEGAL } from "../data/legal";

/**
 * What this site does with data, in plain English. Keep it honest: it describes
 * exactly what the code does — no cookies, no tracking, GitHub as host and data
 * source.
 */
export function PrivacyPage() {
  return (
    <>
      <section className="page-head">
        <div className="shell">
          <p className="kicker">Legal</p>
          <h1>Privacy</h1>
          <p className="page-lede">
            What this site stores about you — and what it does not.
          </p>
        </div>
      </section>

      <section className="section legal-section" aria-label="Privacy">
        <div className="shell">
          <div className="legal">
            <div className="legal-block">
              <h2>In short</h2>
              <p>
                This site sets <strong>no cookies</strong>, runs no analytics,
                advertising or tracking, keeps no profiles and loads no external
                fonts or scripts. That is why there is no cookie banner: there
                is nothing to agree to. Personal data only appears where it
                cannot be avoided — in the connection data of our host and in the
                requests this page makes to GitHub.
              </p>
            </div>

            <div className="legal-block">
              <h2>Hosting on GitHub Pages</h2>
              <p>
                This site is served as static files by GitHub Pages. The provider
                is GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA
                94107, USA, part of Microsoft. When you open a page, GitHub
                processes the connection data needed to deliver it: your IP
                address, the date and time of the request, the file requested,
                the amount of data transferred, and your browser and operating
                system. This data is needed to deliver the site and to keep it
                secure.
              </p>
              <p>
                GitHub processes this data outside the EU. GitHub states that it
                relies on the EU–US Data Privacy Framework and, as a fallback, on
                standard contractual clauses. We have no influence over how long
                GitHub keeps its server logs; its own policies decide that.
              </p>
              <p>
                More detail:{" "}
                <a
                  href="https://docs.github.com/en/site-policy/privacy-policies/github-privacy-statement"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub's privacy statement
                </a>
                .
              </p>
            </div>

            <div className="legal-block">
              <h2>Requests to GitHub from your browser</h2>
              <p>
                The download page loads the list of published builds straight
                from GitHub's public API (<code>api.github.com</code>), and the
                changelog page loads the current changelog file from{" "}
                <code>raw.githubusercontent.com</code>. Your browser connects to
                GitHub itself, so GitHub sees your IP address, the time, the
                address requested and your browser details. Without these
                requests the download buttons could not point at the newest
                build.
              </p>
              <p>
                We do not receive or store any of that data — the requests go
                from your browser to GitHub, not through us. GitHub's privacy
                statement above applies.
              </p>
            </div>

            <div className="legal-block">
              <h2>Short-lived storage in your browser</h2>
              <p>
                So that GitHub is not asked again on every page change, the site
                keeps the loaded release and changelog data in your browser's{" "}
                <code>sessionStorage</code> for five minutes. It holds only
                public project information: no identifiers, no IDs, nothing that
                points back to you. It is deleted when you close the tab and
                cannot be read by other sites.
              </p>
            </div>

            <div className="legal-block">
              <h2>No cookies, no tracking</h2>
              <ul className="legal-list">
                <li>No cookies, neither ours nor anyone else's.</li>
                <li>
                  No analytics or statistics, no ad networks, no social media
                  plugins, no tracking pixels.
                </li>
                <li>
                  No external fonts, stylesheets, scripts or content delivery
                  networks; everything comes from this site or from your own
                  system.
                </li>
                <li>
                  No accounts, no forms, no newsletter, no profiling and no
                  automated decision-making.
                </li>
              </ul>
            </div>

            <div className="legal-block">
              <h2>Links to other sites</h2>
              <p>
                Links here lead to GitHub, Discord, DDNet and Teeworlds. Nothing
                is sent to those providers until you click a link. From then on
                their own privacy policies apply, and they are responsible for
                what happens on their pages.
              </p>
            </div>

            <div className="legal-block">
              <h2>Your rights</h2>
              <p>
                You can ask what data we hold about you, have it corrected or
                deleted, have its use restricted, or object to it being used,
                and you can ask for a copy in a portable format. You can also
                complain to a data protection authority, usually the one where
                you live.
              </p>
              <p>
                In practice this site holds nothing that identifies you. If you
                still have a question, write to the address in the{" "}
                <Link to="/legal">legal notice</Link>.
              </p>
            </div>

            <div className="legal-block">
              <h2>Changes to this notice</h2>
              <p>
                If the site changes — because a service is added, for example —
                this page changes with it. The version published here is the one
                that applies.
              </p>
              <p className="legal-meta">Last updated: {LEGAL.updated}</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
