// First person stories, one for each idea that runs through the work, shown on Writing and About.
// The views are Julian's own (December 2026 and earlier notes); facts match the project
// pages and the Design Hub wiki. Do not add an opinion Julian has not voiced.
// This repository is public, so only the title, the summary and the first paragraph are here. The
// rest of each post is <slug>.html in the private Vercel Blob store, behind the four digit code.
export type BlogPart = string | { text: string; href: string };

export type BlogPost = {
  slug: string;
  date: string;
  title: string;
  summary: string;
  // A small line drawing of what the post is about.
  cover: string;
  opening: { h: string; p: BlogPart[] };
};

export const BLOG: BlogPost[] = [
  {
    slug: "the-body-is-the-controller",
    date: "Dec 2026",
    title: "The body is the controller",
    summary: "Four years of moving from gestures a machine obeys to a presence it notices.",
    cover: "/writing/covers/body.webp",
    opening: {
      h: "A body moved",
      p: [
        "In the summer of 2021, at the end of my first year at art school in Chongqing, a classmate and I used a Kinect camera to capture movement. A body moved, and the picture moved with it. I was excited. It was only a camera and some code, and still it felt as if the body had grown a new part, made of light. That became part of ",
        { text: "X-GENERATE", href: "/craft/graphic-glitch" },
        ", a short film of faces broken into barcodes.",
      ],
    },
  },
  {
    slug: "giving-data-and-sound-a-shape",
    date: "Dec 2026",
    title: "Giving data and sound a shape",
    summary: "What a shape keeps, what it loses, and why feeling is part of reading data.",
    cover: "/writing/covers/shape.webp",
    opening: {
      h: "A fire in rows",
      p: [
        "Start with one row. It holds a place, a time and a heat reading, taken by a satellite that was passing over. The row does not know the name of the hill. It does not know who was awake that night.",
      ],
    },
  },
  {
    slug: "nature-is-the-other-side-of-the-conversation",
    date: "Dec 2026",
    title: "Nature is not the background, it is the other side of the conversation",
    summary: "Fire, plants, a flower that withdraws, and the limits of speaking for them.",
    cover: "/writing/covers/nature.webp",
    opening: {
      h: "Fire as an image",
      p: [
        "Fire came first as an image. In 2021 a classmate and I projected flames for BURN and let a hand move them. The fire was beautiful and obedient. It had no side of its own.",
      ],
    },
  },
  {
    slug: "rewriting-chinese-tradition-with-new-technology",
    date: "Dec 2026",
    title: "Rewriting Chinese tradition with new technology",
    summary: "From copying a seal by hand to stones that no water has touched.",
    cover: "/writing/covers/stone.webp",
    opening: {
      h: "Copying a seal",
      p: [
        "At Sichuan Fine Arts Institute I learned calligraphy and seal carving. The training starts with copying. My seal was a copy too, carved in reverse so that it would print the right way round.",
      ],
    },
  },
  {
    slug: "ai-is-a-collaborator-and-i-still-question-it",
    date: "Dec 2026",
    title: "AI is a collaborator, and I still question it",
    summary: "Why the most useful AI partner is one that slows you down at the right moment.",
    cover: "/writing/covers/ai.webp",
    opening: {
      h: "A note about graffiti",
      p: [
        "In 2023, on a board about graffiti, I left myself a note: the freedom of graffiti, can AI understand it? The relationship between people and AI is a subject I have kept returning to.",
      ],
    },
  },
  {
    slug: "memory-and-archives",
    date: "Dec 2026",
    title: "Memory and archives",
    summary: "A dead moon, a life, a painted wall, the first chatbots, and what it means to keep them.",
    cover: "/writing/covers/memory.webp",
    opening: {
      h: "A moon",
      p: [
        "The first archive I made was for something that had not died. In the spring of 2022 I imagined people in the year 3049 looking back at the moon. In ",
        { text: "LUNACY", href: "/work/lunacy" },
        ", they keep records of it, with numbers, tables and codes, because it was once alive. One line runs through the work: the moon, born from civilization, died in measurement.",
      ],
    },
  },
];

export function findPost(slug: string) {
  return BLOG.find((post) => post.slug === slug);
}
