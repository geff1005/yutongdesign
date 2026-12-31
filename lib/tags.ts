// Theme and course tags, by project slug and by craft slug.
// Source: the design database (courses, and the tags field of projects). Only confirmed entries.
const NATURE = ["Biodesign", "More-than-human design"];
const DATA = ["Data visualisation", "Information visualisation"];

export const THEMES: Record<string, string[]> = {
  "wildfire-whispers": [...NATURE, ...DATA],
  botanictrum: NATURE,
  poeticform: DATA,
  "wildfire-exhibition": [...NATURE, ...DATA],
  "wildfire-film": [...NATURE, ...DATA],
  "botanictrum-film": NATURE,
  "poetic-form-film": DATA,
  "mercury-records": DATA,
};

// Course names as on the transcripts.
export const COURSES: Record<string, string[]> = {
  "wildfire-whispers": ["Information Architecture and Visualization"],
  poeticform: ["Cultural Research and Conceptual Exploration", "Thematic Design 1", "Graduation Design"],
  greenmove: ["Interactive Experience Design"],
  smataste: ["Design Innovation: Models and Life Cycle"],
  "co-cerebral": ["IRP: Proposal, Development and Reflection, Realisation"],
  "future-gig-work": ["Interdisciplinary Research Methodologies"],
  "illustration-yellow-black-pop": ["Formal Language"],
  "craft-paper-collage": ["Formal Language"],
  "wildfire-exhibition": ["Information Architecture and Visualization"],
  "wildfire-film": ["Information Architecture and Visualization"],
  "healmove-film": ["Interactive Experience Design"],
  "poetic-form-film": ["Graduation Design"],
};
