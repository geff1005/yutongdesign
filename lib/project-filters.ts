// Filters for the Projects page. One project carries as many tags as fit it.
// Each tag restates something already said in that project's case study.
export type FilterGroup = { heading: string; tags: string[] };

export const FILTER_GROUPS: FilterGroup[] = [
  {
    heading: "Discipline",
    tags: [
      "Product design",
      "Service design",
      "UX and UI",
      "Web design",
      "Industrial design",
      "Installation",
      "Motion and video",
      "Visual design",
    ],
  },
  {
    heading: "Technology",
    tags: ["AI", "Generative AI", "AR and MR", "3D", "Sensing", "Data visualisation"],
  },
  {
    heading: "Topic",
    tags: ["Learning", "Food", "Mobility", "Climate", "Culture", "Gaming and sport"],
  },
  {
    heading: "Made with",
    tags: ["Industry partner", "Royal College of Art", "Sichuan Fine Arts Institute"],
  },
];

const PROJECT_TAGS: Record<string, string[]> = {
  "co-cerebral": ["Product design", "UX and UI", "AI", "Learning", "Royal College of Art"],
  smataste: ["Product design", "Service design", "UX and UI", "AI", "Food", "Industry partner", "Royal College of Art"],
  skgplus: ["Web design", "UX and UI", "Motion and video", "Culture", "Industry partner"],
  syncoe: ["Product design", "Industrial design", "UX and UI", "Sensing", "Gaming and sport", "Sichuan Fine Arts Institute"],
  beatrol: ["Product design", "Industrial design", "UX and UI", "AI", "Sensing", "Mobility", "Sichuan Fine Arts Institute"],
  sprayscape: ["Service design", "UX and UI", "AR and MR", "Culture"],
  "wildfire-whispers": ["Installation", "Sensing", "Data visualisation", "Climate", "Sichuan Fine Arts Institute"],
  poeticform: ["Installation", "AI", "Generative AI", "3D", "Culture", "Sichuan Fine Arts Institute"],
  lunacy: ["Web design", "UX and UI", "Visual design"],
  botanictrum: ["Installation", "Sensing"],
  "meta-station": ["UX and UI", "Visual design", "3D", "Industry partner"],
  "neon-nike": ["Visual design", "Gaming and sport"],
  bytedance: ["Visual design", "Motion and video", "AR and MR", "Industry partner"],
  "lantern-festival": ["Motion and video", "AI", "Generative AI", "Culture", "Industry partner"],
  greenmove: ["Motion and video", "AI", "Generative AI", "Mobility", "Climate", "Industry partner", "Sichuan Fine Arts Institute"],
};

export const tagsOf = (slug: string) => PROJECT_TAGS[slug] ?? [];

// Inside a group any chosen tag will do; across groups every group has to match.
export function matchesFilters(slug: string, chosen: string[]) {
  const tags = tagsOf(slug);
  return FILTER_GROUPS.every((group) => {
    const wanted = group.tags.filter((tag) => chosen.includes(tag));
    return wanted.length === 0 || wanted.some((tag) => tags.includes(tag));
  });
}
