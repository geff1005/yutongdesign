// Artist page content. One identity, one page: this mirrors the "Artist Jude"
// profile in Notion. Only list what has happened. The Notion Exhibitions and
// Residency lists also hold targets (Ars Electronica and others), which do not
// belong here.
//
// TODO: Three shown works are waiting for a year from Julian before they go in
// Exhibitions: BURN (with Liu Yiran, Sichuan Fine Arts Institute course
// exhibition), Christmas Crystal Ball (Metro City dome screen, Shanghai) and
// Wildfire Whispers (H.U.B Cherrytree Gallery, Chongqing).

export type ResumeEntry = {
  year: string;
  title: string;
  detail: string;
  href?: string;
};

// TODO: open with "I have studied art since <year>." once Julian confirms the year.
export const ARTIST_STATEMENT =
  "I paint, take photographs and build installations with computers.";

// The first screen: a muted, looping cut of interactive works, paintings, photographs and installations.
export const ARTIST_REEL = {
  landscape: "/artist/reel-v2.mp4",
  portrait: "/artist/reel-v2-portrait.mp4",
  poster: "/artist/reel-v2-poster.jpg",
  alt: "Moving selection of interactive works, paintings, photographs and installations.",
};

export const ARTIST_INSTAGRAM = "https://www.instagram.com/_julianfutures/";

export const INSTALLATIONS = [
  {
    title: "Poetic Form",
    detail: "Six sculptures made from classical Chinese poems",
    href: "/work/poeticform",
    src: "/thumbnails/poeticform.jpg",
  },
  {
    title: "Wildfire Whispers",
    detail: "Projected fire that answers to a visitor's hand",
    href: "/work/wildfire-whispers",
    src: "/work/wildfire-whispers/results/52-41--eagle-l3qu39so43cab.jpg",
  },
  {
    title: "Botanictrum",
    detail: "Plants wired to a panel of light",
    href: "/work/botanictrum",
    src: "/work/botanictrum/results/20221203151041--eagle-lb87ttrswkaex.jpg",
  },
];

// Sources confirmed by Julian: the lake is original, painted from life. The
// portrait, two figures and three masks follow references, so label them as studies.
export const PAINTINGS = [
  { src: "/artist/portrait.jpg", width: 1420, height: 963, title: "Portrait in red and blue", detail: "Study after a still from Farewell My Concubine, 2021" },
  { src: "/artist/fruit-stall.jpg", width: 1200, height: 1600, title: "Fruit stall", detail: "Entrance exam study, 2019" },
  { src: "/artist/white-deer.jpg", width: 1366, height: 933, title: "White deer", detail: "Sketchbook, 2021" },
  { src: "/artist/two-figures.jpg", width: 1420, height: 942, title: "Two figures in costume", detail: "Study from a reference, 2021" },
  { src: "/artist/lake.jpg", width: 1366, height: 866, title: "Reflections on a lake", detail: "Painted from life, 2021" },
  { src: "/artist/three-masks.jpg", width: 1420, height: 930, title: "Three masks", detail: "Study from a reference, 2021" },
];

export const PHOTOGRAPHS = [
  { src: "/play/seed/photo-light-painting.jpg", width: 800, height: 533, title: "Light painting", detail: "2021" },
  { src: "/play/seed/photo-blue-spotlight.jpg", width: 1600, height: 2133, title: "Blue spotlight", detail: "2021" },
];

export const EXHIBITIONS: ResumeEntry[] = [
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
];

// Design awards and papers are on the Research page, work experience in the resume.
export const ARTIST_RESUME: { heading: string; entries: ResumeEntry[] }[] = [
  {
    heading: "Education",
    entries: [
      { year: "2025", title: "MDes Design Futures", detail: "Royal College of Art, London" },
      { year: "2024", title: "BA Digital Media", detail: "Sichuan Fine Arts Institute, Chongqing" },
    ],
  },
  {
    heading: "Teaching",
    entries: [
      { year: "2025", title: "Workshop facilitator", detail: "Royal College of Art, London" },
      { year: "2022", title: "Teaching assistant", detail: "Bishan creative technology workshop, Chongqing" },
      { year: "2021", title: "Teaching assistant", detail: "Shikejia Art Training, Chongqing" },
    ],
  },
  {
    heading: "Press and interviews",
    entries: [
      {
        year: "2026",
        title: "The Guardian",
        detail: "How art school creators are adapting to the age of AI",
        href: "/press/guardian-ai-art-school",
      },
      {
        year: "2024",
        title: "TEA Community",
        detail: "Interview on art making and AI, in Chinese",
        href: "https://mp.weixin.qq.com/s/oujEhwM-v6YVEE-mcuDXNA",
      },
    ],
  },
];
