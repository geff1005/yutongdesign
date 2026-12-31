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

export const ARTIST_STATEMENT =
  "I paint, take photographs and build installations with computers.";

export type StoryImage = {
  text: string;
  src: string;
  width: number;
  height: number;
  caption: string;
  href?: string;
};
export type StoryParagraph = (string | StoryImage)[];

// How the work came about, from exam training to London. Each highlighted
// phrase opens the picture behind it, so only add a phrase that has one.
export const ART_STORY: StoryParagraph[] = [
  [
    "In high school I joined ",
    { text: "a studio", src: "/artist/story/studio.jpg", width: 800, height: 853, caption: "The studio, July 2019" },
    " and trained for China's art school entrance exams. I learned to record everyday life, its light and shadow, in ",
    { text: "watercolour", src: "/artist/story/fruit-stall.jpg", width: 675, height: 900, caption: "Entrance exam study, 2019" },
    ".",
  ],
  [
    "I went to Sichuan Fine Arts Institute in Chongqing. There I studied drawing, ",
    { text: "colour", src: "/artist/story/lake.jpg", width: 800, height: 507, caption: "Study from life, 2021" },
    " and light, art history, and the traditional Chinese arts of calligraphy and ",
    { text: "seal carving", src: "/artist/story/seal.jpg", width: 800, height: 871, caption: "Seal study, 2021" },
    ". In two and three dimensional composition, a training that goes back to the Bauhaus, I built ",
    { text: "a wire frame", src: "/artist/story/wire-frame.jpg", width: 800, height: 713, caption: "Wire structure, 2021" },
    " big enough to wear. For the Year of the Tiger I designed ",
    { text: "a tiger", src: "/artist/story/tiger.jpg", width: 800, height: 800, caption: "Year of the Tiger, silkscreen poster, 2022", href: "/craft/year-of-the-tiger-2022" },
    ", printed it and sent it to friends.",
  ],
  [
    "Then I began to explore computational art. I wrote ",
    { text: "code that draws", src: "/artist/story/code.jpg", width: 800, height: 800, caption: "Drawing made with Processing, 2021" },
    ". I made audio visual work, like ",
    { text: "a heart", src: "/artist/story/heart.jpg", width: 800, height: 447, caption: "Mercury Records, 2022", href: "/craft/mercury-records" },
    " played from a keyboard. With projection and interaction design, ",
    { text: "fire", src: "/artist/story/wildfire.jpg", width: 800, height: 450, caption: "Wildfire Whispers", href: "/work/wildfire-whispers" },
    " follows a visitor's hand and ",
    { text: "living plants", src: "/artist/story/plants.jpg", width: 800, height: 600, caption: "Botanictrum", href: "/work/botanictrum" },
    " light up a panel.",
  ],
  [
    "In my third and fourth years I learned design thinking, and the projects became serious: ",
    { text: "a cockpit", src: "/artist/story/cockpit.jpg", width: 800, height: 565, caption: "BEATROL, 2023", href: "/work/beatrol" },
    " that notices a tired driver, and ",
    { text: "a service", src: "/artist/story/sprayscape.jpg", width: 800, height: 450, caption: "SprayScape, 2024", href: "/work/sprayscape" },
    " that keeps street art tied to its wall and its author.",
  ],
  [
    "In 2023 I spoke at ",
    { text: "Cumulus", src: "/artist/story/cumulus.jpg", width: 800, height: 533, caption: "Cumulus conference, Chongqing, November 2023", href: "/writing" },
    ", an international design conference. In 2024 I graduated with ",
    { text: "six sculptures", src: "/artist/story/sculptures.jpg", width: 800, height: 513, caption: "Poetic Form, graduation exhibition, 2024", href: "/work/poeticform" },
    " made from classical poems with AI. That summer they went on to ",
    { text: "Chengdu", src: "/artist/story/museum.jpg", width: 600, height: 900, caption: "Poetic Form, second exhibition, Chengdu, 2024", href: "/work/poeticform" },
    ".",
  ],
  [
    "Then I moved to London, to study Design Futures at the Royal College of Art. I designed ",
    { text: "a canteen", src: "/artist/story/smataste.jpg", width: 751, height: 900, caption: "SmaTaste, with Sodexo, 2025", href: "/work/smataste" },
    " that remembers your taste, asked how AI could help ",
    { text: "people think", src: "/artist/story/co-cerebral.jpg", width: 675, height: 900, caption: "Co-Cerebral, 2025", href: "/work/co-cerebral" },
    " together, and presented my research in ",
    { text: "Gothenburg", src: "/artist/story/gothenburg.jpg", width: 675, height: 900, caption: "HCI International, Gothenburg, June 2025", href: "/writing" },
    ".",
  ],
  ["Art, design and technology are one practice now. " + ARTIST_STATEMENT],
];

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
  {
    year: "2023",
    title: "26th Annual Exhibition of Undergraduate Works",
    detail:
      "LUNACY, Excellence Award, and BURN, a collaboration. Sichuan Fine Arts Institute, Chongqing",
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
