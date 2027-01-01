import Link from "next/link";
import type { Metadata } from "next";
import { PROJECTS } from "@/lib/projects";
import { PROJECT_ORDER } from "@/lib/project-filters";
import { HeaderPreview } from "@/components/HeaderPreview";
import { hiddenWorks } from "@/lib/lock";
import { LOCKED } from "@/lib/locked";
import { WorkBrowser } from "./WorkBrowser";

export const metadata: Metadata = {
  title: "Projects · Julian Zhu",
  description:
    "Product, service, and system design for AI-enabled futures by Julian Zhu.",
};

const rank = (slug: string) => (PROJECT_ORDER.includes(slug) ? PROJECT_ORDER.indexOf(slug) : PROJECT_ORDER.length);
const ORDER = [...PROJECTS].sort((a, b) => rank(a.slug) - rank(b.slug));

// Every card and the header preview play a short silent loop, with its first frame as the still.
const CARDS = ORDER.map((p) => ({
  slug: p.slug,
  title: p.title,
  year: p.year,
  line: p.cardHeadline,
  src: `/work/loops/${p.slug}.jpg`,
  video: `/work/loops/${p.slug}.mp4`,
  href: p.href,
}));

// What the header preview shows while no project is under the pointer.
const REEL = {
  name: "Skills reel",
  src: "/work/reel/skills-reel-v3.jpg",
  loop: "/work/reel/skills-reel-v3-loop.mp4",
  film: "/work/reel/skills-reel-v3.mp4",
};

export default async function WorkIndexPage() {
  const hidden = await hiddenWorks();
  const cards = CARDS.filter((card) => !hidden.includes(card.slug));
  const moved = CARDS.filter((card) => hidden.includes(card.slug)).map(({ slug, title, year, line }) => ({ slug, title, year, line }));
  const previews = cards.map(({ slug, title, src, video, href }) => ({ slug, name: title, src, video, href }));

  return (
    <main className="play-index">
      <WorkBrowser
        cards={cards}
        locked={[...LOCKED, ...moved]}
        header={
          <header key="header" className="work-index-hero">
            <h1 className="work-index-title">
              All <em>projects</em>
            </h1>
            <div className="work-index-lead">
              <p>I design human centered AI products and creative workflows.</p>
              <p>
                I am a London-based product designer working on human AI interaction. I designed the SKG+
                website, made three AR effects in a Douyin workshop, and won third prize with my team in
                a Sodexo and Royal College of Art challenge.
              </p>
            </div>
            <HeaderPreview items={previews} reel={REEL} />
          </header>
        }
      />

      <footer className="case-footer">
        <Link href="/#home" className="case-footer-home">
          ← Back home
        </Link>
        <a className="case-footer-email" href="mailto:julianyutongzhu@gmail.com">
          julianyutongzhu@gmail.com ↗
        </a>
      </footer>
    </main>
  );
}
