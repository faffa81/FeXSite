import { Link } from "react-router-dom";
import { SITE } from "../data/site";

const logo = `${import.meta.env.BASE_URL}fex-logo-small.png`;

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-inner">
          <div className="footer-brand">
            <p className="brand">
              <img
                className="brand-logo"
                src={logo}
                alt=""
                width={30}
                height={30}
              />
              <span className="brand-name">FeX</span>
            </p>
            <p>A fast, modern DDNet client for players who want more.</p>
          </div>

          <nav className="footer-links" aria-label="Footer">
            <div className="footer-col">
              <h2>Site</h2>
              <ul>
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li>
                  <Link to="/#features">Features</Link>
                </li>
                <li>
                  <Link to="/download">Download</Link>
                </li>
                <li>
                  <Link to="/roadmap">Roadmap</Link>
                </li>
                <li>
                  <Link to="/changelog">Changelog</Link>
                </li>
              </ul>
            </div>
            <div className="footer-col">
              <h2>Project</h2>
              <ul>
                <li>
                  <a href={SITE.repoUrl} target="_blank" rel="noreferrer">
                    GitHub repository
                  </a>
                </li>
                <li>
                  <a href={SITE.releasesUrl} target="_blank" rel="noreferrer">
                    Releases
                  </a>
                </li>
                <li>
                  <Link to="/changelog">Release notes</Link>
                </li>
              </ul>
            </div>
            <div className="footer-col">
              <h2>Community</h2>
              <ul>
                <li>
                  <a href={SITE.discordUrl} target="_blank" rel="noreferrer">
                    Discord
                  </a>
                </li>
                <li>
                  <a href={SITE.ddnetUrl} target="_blank" rel="noreferrer">
                    DDNet
                  </a>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <p className="footer-credits">
          FeX is a fork of{" "}
          <a href={SITE.tclientUrl} target="_blank" rel="noreferrer">
            Tater Client
          </a>
          , made by Tater and the Tater Client contributors. It is built on{" "}
          <a href={SITE.ddnetUrl} target="_blank" rel="noreferrer">
            DDNet
          </a>{" "}
          20.1 by the DDraceNetwork team, which in turn continues{" "}
          <a href={SITE.teeworldsUrl} target="_blank" rel="noreferrer">
            Teeworlds
          </a>{" "}
          by its authors. Thank you to all of them.
        </p>

        <div className="footer-legal">
          <p>© 2026 FeX.</p>
          <nav className="footer-legal-links" aria-label="Legal">
            <Link to="/legal">Legal notice</Link>
            <Link to="/privacy">Privacy</Link>
          </nav>
          <p>No cookies. No tracking.</p>
          <p>Not affiliated with the DDNet project.</p>
        </div>
      </div>
    </footer>
  );
}
