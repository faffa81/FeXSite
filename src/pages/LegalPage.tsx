import { LEGAL, legalComplete } from "../data/legal";

/**
 * Legal notice. The operator details live in `src/data/legal.ts`. FeX is a
 * private, non-commercial project, but a downloadable client still needs a
 * reachable name and address, so the page is here.
 */
export function LegalPage() {
  const { operator } = LEGAL;

  return (
    <>
      <section className="page-head">
        <div className="shell">
          <p className="kicker">Legal</p>
          <h1>Legal notice</h1>
          <p className="page-lede">Who runs this site, and how to reach them.</p>
        </div>
      </section>

      <section className="section legal-section" aria-label="Legal notice">
        <div className="shell">
          <div className="legal">
            {legalComplete ? null : (
              <p className="legal-todo">
                <strong>Still incomplete:</strong> the name, address and email
                in <code>src/data/legal.ts</code> must be filled in before this
                site goes live. A legal notice with placeholders does not count
                as one.
              </p>
            )}

            <div className="legal-block">
              <h2>Provider</h2>
              <address className="legal-address">
                {operator.name}
                <br />
                {operator.street}
                <br />
                {operator.city}
              </address>
            </div>

            <div className="legal-block">
              <h2>Contact</h2>
              <ul className="legal-list">
                <li>
                  Email:{" "}
                  <a href={`mailto:${operator.email}`}>{operator.email}</a>
                </li>
                {operator.phone.trim() === "" ? null : (
                  <li>Phone: {operator.phone}</li>
                )}
              </ul>
            </div>

            <div className="legal-block">
              <h2>What this site is</h2>
              <p>
                FeX is a private, non-commercial open-source project. This site
                describes the FeX client and links to the builds published on
                GitHub. Nothing is sold here: no goods, no services, no
                advertising and no affiliate links.
              </p>
            </div>

            <div className="legal-block">
              <h2>Liability for content</h2>
              <p>
                The content here is written with care, but we cannot promise it
                is always correct, complete or up to date. As a provider we are
                responsible for our own content under general law. We are not
                obliged to monitor third-party information passed through or
                stored here, or to look for signs of unlawful activity.
                Obligations to remove or block the use of information under
                general law are unaffected. Liability is possible only from the
                point we know about a specific infringement. If we learn about
                one, we remove the content in question.
              </p>
            </div>

            <div className="legal-block">
              <h2>Liability for links</h2>
              <p>
                This site links to external websites we have no control over, so
                their operators are responsible for their content. The links
                were checked for unlawful content when they were added, and none
                was visible. Checking every linked page all the time is not
                reasonable without a concrete reason to suspect a violation. If
                we learn about one, we remove the link.
              </p>
            </div>

            <div className="legal-block">
              <h2>Copyright</h2>
              <p>
                The content and design of this site belong to the FeX project.
                Names, logos and marks of others — DDNet, Teeworlds or Tater
                Client, for example — belong to their respective owners and are
                used here only to describe what FeX is built on. FeX is not
                affiliated with the DDNet project. If you think something here
                infringes your rights, tell us and we will remove it.
              </p>
            </div>

            <div className="legal-block">
              <h2>Consumer dispute resolution</h2>
              <p>
                We are neither willing nor obliged to take part in dispute
                resolution proceedings before a consumer arbitration board.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
