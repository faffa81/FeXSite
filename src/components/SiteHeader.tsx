import { Link, NavLink } from "react-router-dom";

const logo = `${import.meta.env.BASE_URL}fex-logo.png`;

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="shell header-inner">
        <Link className="brand" to="/">
          <img
            className="brand-logo"
            src={logo}
            alt=""
            width={32}
            height={32}
          />
          <span className="brand-name">FeX</span>
        </Link>

        <nav aria-label="Primary">
          <ul className="nav-list">
            <li>
              <Link to="/#features">Features</Link>
            </li>
            <li>
              <NavLink to="/roadmap">Roadmap</NavLink>
            </li>
            <li>
              <NavLink to="/changelog">Changelog</NavLink>
            </li>
            <li>
              <NavLink className="nav-cta" to="/download">
                Download
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
