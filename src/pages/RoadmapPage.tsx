import { roadmapItems, type RoadmapStatus } from "../data/roadmap";
import { useReveal } from "../lib/useReveal";

type Group = {
  status: RoadmapStatus;
  title: string;
  label: string;
  blurb: string;
};

const groups: Group[] = [
  {
    status: "planned",
    title: "Planned",
    label: "Not shipped yet",
    blurb: "What we are building next. None of this is in your build today.",
  },
  {
    status: "inherited",
    title: "Already in FeX",
    label: "In your build",
    blurb:
      "Inherited from the Tater Client base, so they are already in the client.",
  },
];

export function RoadmapPage() {
  useReveal([]);

  return (
    <>
      <section className="page-head">
        <div className="shell">
          <p className="kicker">Roadmap</p>
          <h1>The road ahead.</h1>
          <p className="page-lede">
            What FeX has, and what it is getting next. Planned work has not
            shipped yet; the second track is already in the client.
          </p>
        </div>
      </section>

      <section className="section roadmap-section" aria-label="Roadmap">
        <div className="shell">
          {groups.map((group) => {
            const items = roadmapItems.filter(
              (item) => item.status === group.status,
            );

            if (items.length === 0) {
              return null;
            }

            return (
              <div className="timeline-group" key={group.status}>
                <div className="timeline-group-head">
                  <h2>{group.title}</h2>
                  <span className={`status status-${group.status}`}>
                    {group.label}
                  </span>
                </div>
                <p className="timeline-group-blurb">{group.blurb}</p>

                <ol className="timeline">
                  {items.map((item, index) => (
                    <li
                      className="timeline-item"
                      key={item.name}
                      data-status={item.status}
                      data-reveal
                      style={{ transitionDelay: `${index * 40}ms` }}
                    >
                      <span className="timeline-node" aria-hidden="true">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div className="timeline-body">
                        <h3>{item.name}</h3>
                        <p>{item.note}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
