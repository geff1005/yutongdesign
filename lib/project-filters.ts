// The Projects page: categories in the order they are listed, and the order of the cards.
// A project can sit in more than one category. Each category restates something
// already said in that project's case study.
const CATEGORY_PROJECTS: Record<string, string[]> = {
  GenAI: ["poeticform", "lantern-festival", "greenmove"],
  "Service design": ["smataste", "sprayscape", "future-gig-work"],
  "Future foresight": ["co-cerebral", "beatrol", "syncoe", "greenmove"],
  "Product and UX": ["smataste", "co-cerebral", "beatrol", "syncoe", "meta-station", "skgplus", "lunacy"],
  "Web design": ["skgplus"],
  "Creative technology": ["poeticform", "wildfire-whispers", "lunacy", "botanictrum"],
  "Motion and visual": ["bytedance", "lantern-festival", "greenmove", "neon-nike", "meta-station"],
  SaaS: ["smataste", "co-cerebral"],
};

export const CATEGORIES = Object.keys(CATEGORY_PROJECTS);

export const inCategory = (slug: string, category: string) =>
  CATEGORY_PROJECTS[category]?.includes(slug) ?? false;

// Every project once: the two lead products, then the categories from top to bottom. The course project comes last.
export const PROJECT_ORDER = [
  ...new Set(["smataste", "co-cerebral", ...Object.values(CATEGORY_PROJECTS).flat().filter((slug) => slug !== "future-gig-work"), "future-gig-work"]),
];
