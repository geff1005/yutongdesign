// Research page content, from Julian's academic CV. Papers come from lib/writing.ts.
// Published papers and public work only; confirm anything else with Julian first.
import type { ResumeEntry } from "@/lib/artist";

export const RESEARCHER_STATEMENT =
  "Research by Julian Yutong Zhu on human-AI interaction, co-creation and embodied intelligence.";

export const RESEARCH_PROJECTS: {
  title: string;
  year: string;
  question: string;
  outcomes: string[];
  topics: string[];
  href: string;
  src: string;
}[] = [
  {
    title: "Co Cerebral",
    year: "2025",
    question: "Designing AI learning tools that make reasoning visible.",
    outcomes: ["RCA final project"],
    topics: ["Human-AI interaction", "Learning"],
    href: "/work/co-cerebral",
    src: "/thumbnails/co-cerebral.jpg",
  },
  {
    title: "SmaTaste",
    year: "2025",
    question: "Designing a taste-first canteen service.",
    outcomes: ["Sodexo third prize"],
    topics: ["Human-AI interaction", "Food systems"],
    href: "/work/smataste",
    src: "/thumbnails/smataste.jpg",
  },
  {
    title: "Poetic Form",
    year: "2024",
    question: "How can a poem's mood become a navigable spatial form?",
    outcomes: ["BA thesis"],
    topics: ["Co-creation", "Digital humanities"],
    href: "/work/poeticform",
    src: "/thumbnails/poeticform.jpg",
  },
  {
    title: "Synco-E",
    year: "2023",
    question: "How will brain-computer interfaces shape our brains in the future?",
    outcomes: ["IDA Silver and Bronze", "Spark Bronze"],
    topics: ["Embodied intelligence", "Brain-computer interface"],
    href: "/work/syncoe",
    src: "/thumbnails/syncoe.jpg",
  },
  {
    title: "BEATROL",
    year: "2023",
    question: "How can AI-driven systems enhance safety in autonomous driving?",
    outcomes: ["Red Dot Concept finalist"],
    topics: ["Embodied intelligence", "Mobility"],
    href: "/work/beatrol",
    src: "/thumbnails/beatrol.jpg",
  },
  {
    title: "Wildfire Whispers",
    year: "2023",
    question: "How do humans coexist with extreme weather?",
    outcomes: [],
    topics: ["Embodied intelligence", "Data visualisation"],
    href: "/work/wildfire-whispers",
    src: "/thumbnails/wildfire-whispers.jpg",
  },
];

export const RESEARCHER_BACKGROUND: { heading: string; entries: ResumeEntry[] }[] = [
  {
    heading: "Education",
    entries: [
      {
        year: "2025",
        title: "MDes Design Futures, Royal College of Art",
        detail: "London. Final project: Co Cerebral",
      },
      {
        year: "2024",
        title: "BA Digital Media Art, Sichuan Fine Arts Institute",
        detail: "Chongqing. GPA 95 out of 100, ranked first of 36. Thesis: Poetic Form of Song Rhythm",
      },
    ],
  },
  {
    heading: "Scholarships and honours",
    entries: [
      {
        year: "2024",
        title: "China Scholarship Council",
        detail: "Art Talent Training Special Programme",
      },
      {
        year: "2024",
        title: "Provincial Outstanding Graduate",
        detail: "Chongqing Municipal Education Commission",
      },
      {
        year: "2023",
        title: "Yuhai Design Scholarship",
        detail: "School of Design, Sichuan Fine Arts Institute",
      },
      {
        year: "2022",
        title: "Outstanding Student Scholarship, Second Class",
        detail: "Sichuan Fine Arts Institute",
      },
    ],
  },
  {
    heading: "Design awards",
    entries: [
      {
        year: "2023",
        title: "International Design Awards, Silver and Bronze",
        detail: "Syncohe, team of four",
        href: "https://www.idesignawards.com/winners/zoom.php?eid=9-49848-23",
      },
      {
        year: "2023",
        title: "European Product Design Award, Top Design",
        detail: "Syncohe, team of four",
      },
      {
        year: "2023",
        title: "Spark Design Awards, Student Bronze",
        detail: "Syncohe, team of four",
      },
      { year: "2023", title: "Red Dot Design Concept, Finalist", detail: "BEATROL" },
    ],
  },
  {
    heading: "Exhibitions",
    entries: [
      {
        year: "2024",
        title: "Future Realm: Technology and Art",
        detail:
          "Poetic Form. Chengdu Art Museum. Fourth joint exhibition of UESTC and Sichuan Fine Arts Institute",
        href: "https://mp.weixin.qq.com/s/-LNiUPaiSlw3VmYyU1HcOA",
      },
      {
        year: "2024",
        title: "Graduation Exhibition",
        detail: "Poetic Form. Sichuan Fine Arts Institute, Chongqing",
        href: "https://vimeo.com/1079210038",
      },
      // TODO: the next three come from the CV only; confirm venue and year with Julian.
      {
        year: "2023",
        title: "Neuron Science Art Popular Science Exhibition",
        detail: "Syncohe. Chongqing Brain Center",
      },
      {
        year: "2023",
        title: "College Annual Exhibition",
        detail: "Lunar Life Archive. Luo Zhongli Art Museum, Chongqing",
      },
      {
        year: "2022",
        title: "Young Designers UI and UX Exhibition",
        detail: "Metaverse Energy Station. Shenzhen Experience Design Association",
      },
    ],
  },
  {
    heading: "Press",
    entries: [
      {
        year: "2026",
        title: "The Guardian",
        detail: "How art school creators are adapting to the age of AI",
        href: "/press/guardian-ai-art-school",
      },
    ],
  },
];

export const RESEARCH_SKILLS = [
  { name: "Analysis", tools: "Python, MATLAB, SPSS, NVivo, Origin" },
  { name: "Machine creativity", tools: "ComfyUI, Stable Diffusion, StyleGAN, prompt engineering" },
  { name: "Creative coding", tools: "TouchDesigner, Processing, p5.js, Max, Unity" },
  { name: "Hardware", tools: "Arduino, ESP32, Leap Motion, Kinect, TinyML" },
];
