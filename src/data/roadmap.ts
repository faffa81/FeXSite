export type RoadmapStatus = "planned" | "inherited";

export type RoadmapItem = {
  name: string;
  status: RoadmapStatus;
  note: string;
};

/**
 * Mirrors ROADMAP.md in the client repository. "Inherited" items already exist
 * in the Tater Client base; "planned" items have not shipped yet.
 */
export const roadmapItems: RoadmapItem[] = [
  {
    name: "Warlist",
    status: "inherited",
    note: "War lists so you know who you are up against, per community.",
  },
  {
    name: "Start menu overhaul",
    status: "planned",
    note: "An overhaul of the start menu for the best modern look, toggleable if you prefer the old one.",
  },
  {
    name: "Fast input",
    status: "inherited",
    note: "A reworked prediction path for the least possible input lag at full release.",
  },
  {
    name: "Bindwheel",
    status: "inherited",
    note: "A wheel of your binds, opened where you need it.",
  },
  {
    name: "Quickactions",
    status: "planned",
    note: "Fast access to the actions you use most, without leaving the game.",
  },
  {
    name: "Chat binds",
    status: "inherited",
    note: "Quick actions for your chat binds, only quicker.",
  },
  {
    name: "Auto dummy join",
    status: "planned",
    note: "Join with a dummy automatically, built for performance.",
  },
  {
    name: "Adjustable cursor size",
    status: "inherited",
    note: "Scale the cursor to whatever you can actually see.",
  },
  {
    name: "Joining entries",
    status: "planned",
    note: "Cleaner entries into the maps and servers you join.",
  },
];

export const plannedRoadmapItems = roadmapItems.filter(
  (item) => item.status === "planned",
);
