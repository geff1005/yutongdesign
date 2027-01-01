// About page: what I design and do, in the format of the Art page story.
// Each highlighted phrase opens the picture behind it.
import type { StoryParagraph } from "@/lib/artist";

export const ABOUT_STORY: StoryParagraph[] = [
  [
    "I design products with AI in them. ",
    { text: "A canteen app", src: "/artist/story/smataste.jpg", width: 751, height: 900, caption: "SmaTaste, with Sodexo", href: "/work/smataste" },
    " remembers how you like to eat. ",
    { text: "Six voices", src: "/home/co-cerebral.jpg", width: 870, height: 800, caption: "Co Cerebral", href: "/work/co-cerebral" },
    " help a group think a question through.",
  ],
  [
    "I design objects. ",
    { text: "A cockpit", src: "/thumbnails/beatrol.jpg", width: 1600, height: 1130, caption: "BEATROL", href: "/work/beatrol" },
    " helps a tired driver take back the wheel. ",
    { text: "A headset", src: "/press/ida.jpg", width: 1200, height: 675, caption: "Synco-E", href: "/work/syncoe" },
    " reads brain signals while esports players train.",
  ],
  [
    "I make art. ",
    { text: "Six sculptures", src: "/artist/story/sculptures.jpg", width: 800, height: 513, caption: "Poetic Form", href: "/work/poeticform" },
    " grew out of classical Chinese poems.",
  ],
  [
    "I do research. In 2025 I presented ",
    { text: "a paper", src: "/artist/story/gothenburg.jpg", width: 675, height: 900, caption: "HCI International 2025, Gothenburg", href: "/researcher" },
    " on speculative design and AI in Gothenburg.",
  ],
  [
    "I bring people together. I made ",
    { text: "the identity", src: "/craft/symposium/poster.jpg", width: 1600, height: 2240, caption: "Design Futures Symposium 2025", href: "/craft/design-futures-symposium" },
    " for a symposium at the Royal College of Art, and hosted the day.",
  ],
  [
    "In 2026 ",
    { text: "The Guardian", src: "/press/guardian-enhanced.webp", width: 2560, height: 1600, caption: "How art school creators are adapting to the age of AI", href: "/press/guardian-ai-art-school" },
    " featured me in a story about artists and AI.",
  ],
];

// Same skills as the resume. Change both together.
export const ABOUT_SKILLS = [
  {
    title: "Product and UX",
    items: ["Product design", "UX and UI design", "Interaction design", "Service design", "Web design", "Prototyping", "Design systems"],
  },
  {
    title: "Research",
    items: ["User research", "User interviews", "User journeys", "Usability testing", "A/B testing", "Workshops"],
  },
  {
    title: "AI",
    items: ["AI product design", "AI-assisted prototyping", "Claude Code", "Cursor", "ComfyUI"],
  },
  {
    title: "Design and code",
    items: ["Figma", "Framer", "HTML", "CSS", "Next.js"],
  },
  {
    title: "Visual and motion",
    items: ["Photoshop", "Illustrator", "InDesign", "After Effects", "Cinema 4D", "TouchDesigner"],
  },
];

// Projects (slugs in lib/projects.ts) whose files show the skill in use.
// A skill missing here has no recorded project yet and stays plain text.
export const SKILL_PROJECTS: Record<string, string[]> = {
  "Product design": ["smataste", "co-cerebral", "sprayscape", "syncoe", "beatrol"],
  "UX and UI design": ["smataste", "co-cerebral", "skgplus", "sprayscape", "syncoe", "meta-station", "lunacy"],
  "Interaction design": ["co-cerebral", "poeticform", "wildfire-whispers", "beatrol", "meta-station"],
  "Service design": ["smataste", "sprayscape", "syncoe", "greenmove"],
  "Web design": ["skgplus", "poeticform", "lunacy"],
  Prototyping: ["smataste", "co-cerebral", "sprayscape", "syncoe", "botanictrum"],
  "Design systems": ["smataste", "skgplus", "meta-station"],
  "User research": ["smataste", "sprayscape"],
  "User interviews": ["smataste", "sprayscape"],
  "User journeys": ["sprayscape", "poeticform", "syncoe", "greenmove"],
  "Usability testing": ["smataste"],
  "A/B testing": ["smataste"],
  Workshops: ["co-cerebral", "smataste", "future-gig-work"],
  "AI product design": ["smataste", "co-cerebral", "sprayscape"],
  "AI-assisted prototyping": ["smataste"],
  ComfyUI: ["poeticform"],
  Figma: ["smataste", "co-cerebral", "skgplus", "sprayscape", "syncoe", "beatrol", "poeticform", "lunacy", "neon-nike", "future-gig-work"],
  Framer: ["skgplus"],
  HTML: ["smataste", "poeticform"],
  CSS: ["smataste", "poeticform"],
  "Next.js": ["smataste"],
  Photoshop: ["poeticform", "syncoe", "meta-station", "wildfire-whispers", "beatrol"],
  Illustrator: ["poeticform", "syncoe", "meta-station", "wildfire-whispers", "neon-nike"],
  InDesign: ["co-cerebral", "sprayscape"],
  "After Effects": ["poeticform", "meta-station", "beatrol", "lunacy"],
  "Cinema 4D": ["meta-station", "bytedance"],
  TouchDesigner: ["wildfire-whispers"],
};
