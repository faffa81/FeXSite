import { Link, NavLink } from "react-router-dom";

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link className="brand" to="/">
          <span className="brand-mark" aria-hidden="true">
            F
          </span>
          <span className="brand-name">FeX</span>
        </Link>

        <nav aria-label="Primary">
          <ul className="nav-list">
            <li>
              <Link to="/#features">Features</Link>
            </li>
            <li>
              <NavLink to="/changelog">Changelog</NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
