import { Link } from "react-router-dom";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-inner">
          <div className="footer-brand">
            <p className="brand">
              <span className="brand-mark" aria-hidden="true">
                F
              </span>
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
                  <Link to="/changelog">Changelog</Link>
                </li>
              </ul>
            </div>
            <div className="footer-col">
              <h2>Project</h2>
              <ul>
                <li>
                  <Link to="/#roadmap">Roadmap</Link>
                </li>
                <li>
                  <Link to="/changelog">Release notes</Link>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="footer-legal">
          <p>© 2026 FeX. Forked from Tater Client, built on DDNet 20.1.</p>
          <p>Not affiliated with the DDNet project.</p>
        </div>
      </div>
    </footer>
  );
}
