import { roadmapItems } from "../data/roadmap";
import { useReveal } from "../lib/useReveal";

const statusLabel = (status: "planned" | "inherited") =>
  status === "planned" ? "Planned" : "Inherited";

export function RoadmapPage() {
  useReveal([]);

  return (
    <>
      <section className="page-head">
        <div className="shell">
          <p className="kicker">Roadmap</p>
          <h1>What is next for FeX.</h1>
          <p className="page-lede">
            Straight from the client repository. <strong>Planned</strong> items
            are not shipped yet; <strong>inherited</strong> items already exist
            in the Tater Client base that FeX is forked from.
          </p>
        </div>
      </section>

      <section className="section roadmap-section" aria-label="Roadmap items">
        <div className="shell">
          <ul className="roadmap-page-list">
            {roadmapItems.map((item) => (
              <li className="roadmap-item" key={item.name} data-reveal>
                <div className="roadmap-item-head">
                  <h2>{item.name}</h2>
                  <span className={`status status-${item.status}`}>
                    {statusLabel(item.status)}
                  </span>
                </div>
                <p>{item.note}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
