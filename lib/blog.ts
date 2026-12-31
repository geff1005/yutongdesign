// First person stories, one for each idea that runs through the work, shown on Writing and About.
// The views are Julian's own (December 2026 and earlier notes); facts match the project
// pages and the Design Hub wiki. Do not add an opinion Julian has not voiced.
export type BlogPart = string | { text: string; href: string };
export type BlogImage = { src: string; width: number; height: number; alt: string; caption: string };
export type BlogBlock = { h: string } | { p: BlogPart[] } | { image: BlogImage };

export type BlogPost = {
  slug: string;
  date: string;
  title: string;
  summary: string;
  // A small line drawing of what the post is about.
  cover: string;
  blocks: BlogBlock[];
};

export const BLOG: BlogPost[] = [
  {
    slug: "the-body-is-the-controller",
    date: "Dec 2026",
    title: "The body is the controller",
    summary: "From a camera that followed our movement to a flower that shies away.",
    cover: "/writing/covers/body.webp",
    blocks: [
      { h: "A body moved" },
      {
        p: [
          "In the summer of 2021, at the end of my first year at art school in Chongqing, a classmate and I used a Kinect camera to capture movement. A body moved, and the computer followed. That became part of ",
          { text: "X-GENERATE", href: "/craft/graphic-glitch" },
          ", a short film of faces broken into barcodes.",
        ],
      },
      {
        p: [
          "By December we had made BURN. A small sensor watched a hand, and projected flames answered it. We called it finding order in chaos. There was no mouse and no button. You raised your hand, and the fire moved.",
        ],
      },
      { h: "A heart in the hand" },
      {
        p: [
          "I kept practising with my hands. In the autumn of 2022 I drew ",
          { text: "a heart in pink light", href: "/craft#cat-sound" },
          ". It tightened when I closed my fingers and turned when I turned my wrist.",
        ],
      },
      {
        image: {
          src: "/play/highlights/pink-figure.jpg",
          width: 1600,
          height: 900,
          alt: "A heart drawn in pink wireframe on black",
          caption: "Pink Figure, 2022",
        },
      },
      {
        p: [
          "Then the hand met something larger. In ",
          { text: "Wildfire Whispers", href: "/work/wildfire-whispers" },
          ", a visitor stands in front of a wall of projected fire, and the fire follows them. The data behind it is five years of wildfires seen from space.",
        ],
      },
      { h: "The body goes quiet" },
      {
        p: [
          "With ",
          { text: "Synco-E", href: "/work/syncoe" },
          ", the body went quiet. It is a concept headset for people who train in esports. They hardly move, and the pressure they are under does not show. So the input became brain activity, and the design makes that pressure visible to the player and the coach.",
        ],
      },
      {
        image: {
          src: "/press/ida.jpg",
          width: 1200,
          height: 675,
          alt: "A player wearing the Synco-E headset",
          caption: "Synco-E, concept headset",
        },
      },
      {
        p: [
          "For my graduation in 2024 I went back to the hand. In ",
          { text: "Poetic Form", href: "/work/poeticform" },
          ", a gesture turns a digital stone that began as a Song dynasty poem.",
        ],
      },
      { h: "The flower draws back" },
      {
        p: [
          "In London, in early 2025, four of us built a soft robot called Retreating Bloom. It asks for no gesture at all. A camera notices that someone is there, and the flower draws back. I was asking how a robot could respond to a person in a way that feels organic rather than mechanistic.",
        ],
      },
      {
        p: [
          "It began with a machine that followed the body. Four years later there was a flower that moved away from it. The sensors changed each time. What connects these works is emotion.",
        ],
      },
    ],
  },
  {
    slug: "giving-data-and-sound-a-shape",
    date: "Dec 2026",
    title: "Giving data and sound a shape",
    summary: "How wildfires, piano notes and poems became things to look at.",
    cover: "/writing/covers/shape.webp",
    blocks: [
      { h: "A fire in rows" },
      {
        p: [
          "In August 2022 a wildfire burned on Jinyun Mountain in Chongqing, the city where I was studying. Satellites keep a record of fires like it. Each row is a place, a time and a heat reading.",
        ],
      },
      {
        p: [
          "I took five years of those records, from 2017 to 2021, and began to draw. A fire starts, spreads and fades, so I gave each one a centre, a peak and an edge that thins out. They became starbursts. I wanted to know if the same data could be felt rather than read, without losing its integrity. That work is ",
          { text: "Wildfire Whispers", href: "/work/wildfire-whispers" },
          ".",
        ],
      },
      {
        image: {
          src: "/play/highlights/wildfire-film.jpg",
          width: 1280,
          height: 720,
          alt: "A column of starbursts beside the words satellite detection",
          caption: "Wildfire Whispers, from the film",
        },
      },
      { h: "A heart that listens" },
      {
        p: [
          "That same year I also worked with sound. In ",
          { text: "Mercury Records", href: "/craft/mercury-records" },
          ", I play the piano and a heart listens. Each note reaches its veins, its rotation and its glow. I made the music and the image by myself.",
        ],
      },
      {
        image: {
          src: "/play/highlights/mercury-records.jpg",
          width: 1080,
          height: 604,
          alt: "Hands on a keyboard beside a glowing heart",
          caption: "Mercury Records, 2022",
        },
      },
      { h: "The shape of a poem" },
      {
        p: [
          "Two years later the material was poetry. I read Song dynasty poems and asked what in them could be given a form. I settled on three things: mood, imagery and rhythm. In my notes from that spring I wrote that the goal was a workflow for the shape of a poem, one that really runs. It did, and six poems became the sculptures of ",
          { text: "Poetic Form", href: "/work/poeticform" },
          ".",
        ],
      },
      {
        image: {
          src: "/artist/story/sculptures.jpg",
          width: 800,
          height: 513,
          alt: "Six small sculptures on plinths, each below a line of poetry",
          caption: "Poetic Form, graduation exhibition, 2024",
        },
      },
      { h: "What comes back" },
      {
        p: [
          "At the Royal College of Art I returned to wildfire data, this time as a research poster about how land recovers after a severe fire. The first work was about the burning. This one was about what comes back.",
        ],
      },
      {
        p: [
          "This is data visualisation, or information visualisation. The data has been a fire, a piece of music and a poem. Each time I gave it a shape.",
        ],
      },
    ],
  },
  {
    slug: "nature-is-the-other-side-of-the-conversation",
    date: "Dec 2026",
    title: "Nature is not the background, it is the other side of the conversation",
    summary: "Fire, plants and a flower that withdraws.",
    cover: "/writing/covers/nature.webp",
    blocks: [
      { h: "Fire as an image" },
      {
        p: [
          "Fire came first as an image. In 2021 a classmate and I projected flames for BURN and let a hand move them.",
        ],
      },
      { h: "The mountain burned" },
      {
        p: [
          "The next summer Chongqing went through a drought, and in August Jinyun Mountain burned. ",
          { text: "Wildfire Whispers", href: "/work/wildfire-whispers" },
          " came out of that fire. I imagined a world where wildfire has a deep connection with people and animals, and where you can take the side of either one. The fire was no longer only an image. It had become one side of a story.",
        ],
      },
      { h: "How a plant might answer" },
      {
        p: [
          "Later that year I worked with living plants. In ",
          { text: "Botanictrum", href: "/work/botanictrum" },
          ", I worked on the concept and the interactive hardware, which wires plants to a panel of light. It is a prototype for an imagined future, not a measurement of what a plant feels. The question was how a plant might answer.",
        ],
      },
      {
        image: {
          src: "/artist/story/plants.jpg",
          width: 800,
          height: 600,
          alt: "Plants wired to a lit panel on a table",
          caption: "Botanictrum",
        },
      },
      {
        p: [
          "In 2023 the question became research. I am one of five authors of ",
          { text: "a paper on biodesign", href: "/writing" },
          ". It looks at 25 cases and asks what happens to the vitality of living things when they become part of a design.",
        ],
      },
      { h: "From flames to regrowth" },
      {
        p: [
          "Then, in London, a flower answered. Retreating Bloom is a soft robot that four of us made in early 2025. You come closer, and it draws back.",
        ],
      },
      {
        p: [
          "Around the same time I went back to wildfire once more, for a poster on how land recovers after a severe fire. I had started with flames and arrived at regrowth.",
        ],
      },
      {
        image: {
          src: "/thumbnails/pulse.jpg",
          width: 1600,
          height: 1130,
          alt: "Research poster titled Living with wildfire",
          caption: "Living with Wildfire, Royal College of Art, 2025",
        },
      },
      {
        p: [
          "This is biodesign, and more-than-human design. In these works nature is the subject, and it responds to people.",
        ],
      },
    ],
  },
  {
    slug: "rewriting-chinese-tradition-with-new-technology",
    date: "Dec 2026",
    title: "Rewriting Chinese tradition with new technology",
    summary: "A carved seal, moving characters, and stones that began as poems.",
    cover: "/writing/covers/stone.webp",
    blocks: [
      { h: "Copying a seal" },
      {
        p: [
          "At Sichuan Fine Arts Institute I learned calligraphy and seal carving. The training starts with copying. My seal was a copy too, carved in reverse so that it would print the right way round.",
        ],
      },
      { h: "Moving the characters" },
      {
        p: [
          "In 2022 I began to move the characters. ",
          { text: "Solar Terms", href: "/craft#cat-motion-and-film" },
          " takes five points of the old Chinese calendar, from the Beginning of Winter to Rain Water, and draws each name as rounded shapes that move. The same year I drew ",
          { text: "a tiger", href: "/craft/year-of-the-tiger-2022" },
          " for the Year of the Tiger, printed it in layers of colour and sent it to friends.",
        ],
      },
      {
        image: {
          src: "/play/highlights/solar-terms.jpg",
          width: 1440,
          height: 1080,
          alt: "The characters for Beginning of Winter drawn as rounded white shapes",
          caption: "Solar Terms, 2022",
        },
      },
      { h: "Reading the poems" },
      {
        p: [
          "In 2024 I chose Song dynasty poems for my graduation work, ",
          { text: "Poetic Form", href: "/work/poeticform" },
          ". I did not want to illustrate them. I read each poem for its mood, its imagery and its rhythm, wrote that reading down as a structure, and worked with AI to look for a form.",
        ],
      },
      { h: "Stones without water" },
      {
        p: [
          "The search also led to Taihu stones, the scholar stones of Chinese gardens. Water wears them into hollows, and people have long looked into them and seen mountains. ",
          { text: "My digital stones", href: "/craft/digital-taihu" },
          " look like metal and ice. No water touched them. They stand on a lake that exists only on a screen, and a hand can turn them.",
        ],
      },
      {
        image: {
          src: "/craft/digital-taihu/pair.jpg",
          width: 1600,
          height: 1200,
          alt: "Two digital Taihu stones, one in translucent blue and one in chrome",
          caption: "Digital Taihu Stone",
        },
      },
      {
        p: [
          "Six of the poems left the screen and became sculptures. They were shown in Chongqing, and then in Chengdu that summer.",
        ],
      },
      {
        p: [
          "The seal was a copy. The stones are not. I learned the old forms by hand first, and then I rewrote them.",
        ],
      },
    ],
  },
  {
    slug: "ai-is-a-collaborator-and-i-still-question-it",
    date: "Dec 2026",
    title: "AI is a collaborator, and I still question it",
    summary: "From making with AI to asking who decides.",
    cover: "/writing/covers/ai.webp",
    blocks: [
      { h: "A note about graffiti" },
      {
        p: [
          "In 2023, on a board about graffiti, I left myself a note: the freedom of graffiti, can AI understand it? The relationship between people and AI is a subject I have kept returning to.",
        ],
      },
      { h: "Which one is faithful" },
      {
        p: [
          "The next year I worked with AI myself. For ",
          { text: "Poetic Form", href: "/work/poeticform" },
          ", it gave me one variation of a poem after another. It never told me which one was faithful. That was my part: to read the poem, choose the images, and decide which ones deserved to become sculptures.",
        ],
      },
      {
        image: {
          src: "/work/poeticform/case/poem-sculpture-collage.jpg",
          width: 2200,
          height: 1237,
          alt: "A grid of generated sculpture variations",
          caption: "Poetic Form, generated variations",
        },
      },
      { h: "Where it breaks down" },
      {
        p: [
          "Then I looked at how other designers work with it. Zixiang Feng and I ran workshops on speculative design with generative AI, and watched where the collaboration broke down. Images drifted from the idea. Designers lost control. Unstable results stalled the work. In ",
          { text: "our paper", href: "https://doi.org/10.1007/978-3-032-13187-4_7" },
          " we suggest treating AI as a critical partner, with people clearly in the lead.",
        ],
      },
      { h: "A critical ally" },
      {
        p: [
          "In 2025, while researching my final project in London, I wrote on a whiteboard that AI should collaborate, not replace humans. On the same board I tried new names for its role in teaching: co thinker, critical ally.",
        ],
      },
      {
        p: [
          "That project became ",
          { text: "Co Cerebral", href: "/work/co-cerebral" },
          ". Six AI roles each speak from a different angle. A group can compare how an answer is formed before it decides.",
        ],
      },
      {
        image: {
          src: "/home/co-cerebral.jpg",
          width: 870,
          height: 800,
          alt: "The Co Cerebral agent, a soft round character",
          caption: "Co Cerebral",
        },
      },
      {
        p: [
          "With four others at the Royal College of Art I also worked on the opposite move. Reflect AI is a concept that slows a student down. It adds moments to check a source and to ask whose argument this is.",
        ],
      },
      {
        p: [
          "One project invites AI into the conversation. The other asks people to pause before they accept it. AI should be collaborative, not replace humans, and a good collaborator can be questioned.",
        ],
      },
    ],
  },
  {
    slug: "memory-and-archives",
    date: "Dec 2026",
    title: "Memory and archives",
    summary: "A dead moon, a painted wall, and the first chatbots.",
    cover: "/writing/covers/memory.webp",
    blocks: [
      { h: "A moon" },
      {
        p: [
          "The first archive I made was for something that had not died. In the spring of 2022 I imagined people in the year 3049 looking back at the moon. In ",
          { text: "LUNACY", href: "/work/lunacy" },
          ", they keep records of it, with numbers, tables and codes, because it was once alive. One line runs through the work: the moon, born from civilization, died in measurement.",
        ],
      },
      {
        image: {
          src: "/work/lunacy/results/eagle-l2vouo99b87gv.jpg",
          width: 1600,
          height: 1723,
          alt: "A black archive card titled Life Archive of Luna",
          caption: "LUNACY, archive card, 2022",
        },
      },
      { h: "A life" },
      {
        p: [
          "A year later the subject was a person. For Massbot, a student proposal about digital legacy, I wrote down one need: to share the life stories of ordinary people. I also wrote that I should choose carefully which technology is allowed to do that. It stayed on paper, six pages that were never built.",
        ],
      },
      { h: "A wall" },
      {
        p: [
          "At the same time I was looking at walls. People live inside their phones, I noted, and miss the city around them. ",
          { text: "SprayScape", href: "/work/sprayscape" },
          " began there, as a community for graffiti. Paint gets covered. So the project grew into an archive that keeps the artist, the place and the time with each piece, and shows the work on its wall again.",
        ],
      },
      {
        image: {
          src: "/artist/story/sprayscape.jpg",
          width: 800,
          height: 450,
          alt: "A painted brick wall seen through the SprayScape mixed reality view",
          caption: "SprayScape, 2024",
        },
      },
      { h: "A conversation" },
      {
        p: [
          "In December 2024, in London, I took a course called Archive as Methods. I made a small zine about chatbots, from ELIZA to Tay to GPT, printed and cut by hand. I set it in the colours of a command line, with poems that read like code. It asks whether a machine can feel. The machines live on screens. Their history is on paper.",
        ],
      },
      {
        p: [
          "A moon, a life, a wall, a conversation. Looking back, each one asks the same two questions. What will remain, and who will keep it?",
        ],
      },
    ],
  },
];

export function findPost(slug: string) {
  return BLOG.find((post) => post.slug === slug);
}
