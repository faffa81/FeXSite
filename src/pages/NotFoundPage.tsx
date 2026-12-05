import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <section className="page-head not-found">
      <div className="shell">
        <p className="kicker">404</p>
        <h1>That page isn&rsquo;t here.</h1>
        <p className="page-lede">
          The link may be old, or the page may have moved. The homepage and the
          changelog are both one click away.
        </p>
        <div className="hero-actions">
          <Link className="btn btn-primary" to="/">
            Go to the homepage
          </Link>
          <Link className="btn btn-ghost" to="/changelog">
            Open the changelog
          </Link>
        </div>
      </div>
    </section>
  );
}
