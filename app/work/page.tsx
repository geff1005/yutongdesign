import Link from "next/link";
import type { Metadata } from "next";
import { PROJECTS } from "@/lib/projects";
import { PROJECT_ORDER } from "@/lib/project-filters";
import { HeaderPreview } from "@/components/HeaderPreview";
import { WorkBrowser } from "./WorkBrowser";

export const metadata: Metadata = {
  title: "Projects · Julian Zhu",
  description:
    "Product, service, and system design for AI-enabled futures by Julian Zhu.",
};

const rank = (slug: string) => (PROJECT_ORDER.includes(slug) ? PROJECT_ORDER.indexOf(slug) : PROJECT_ORDER.length);
const ORDER = [...PROJECTS].sort((a, b) => rank(a.slug) - rank(b.slug));

// The cards already show the thumbnail, so the preview uses a video or an image from the case.
const PREVIEWS = ORDER.map((p) => {
  const media = p.caseStudy?.media ?? [];
  const video = media.find((m) => m.src.endsWith(".mp4"));
  const image = media.find((m) => !m.src.endsWith(".mp4"));
  return {
    slug: p.slug,
    name: p.title,
    src: video?.poster ?? image?.src ?? p.thumbnail,
    video: video?.src,
    href: p.href,
  };
});

// Some covers are posters full of text, very large, or on another host. Use these instead.
const COVERS: Record<string, string> = {
  "wildfire-whispers": "/work/wildfire-whispers/results/52-41--eagle-l3qu39so43cab.jpg",
  botanictrum: "/work/botanictrum/results/20221203151041--eagle-lb87ttrswkaex.jpg",
  syncoe: "/press/ida.jpg",
  sprayscape: "/thumbnails/sprayscape.jpg",
  bytedance: "/thumbnails/bytedance-cover.jpg",
  greenmove: "/thumbnails/greenmove.jpg",
  lunacy: "/thumbnails/lunacy-cover.jpg",
  "meta-station": "/thumbnails/meta-station.jpg",
  "neon-nike": "/thumbnails/neon-nike.jpg",
};

const CARDS = ORDER.map((p) => ({
  slug: p.slug,
  title: p.title,
  year: p.year,
  line: p.cardHeadline,
  src: COVERS[p.slug] ?? p.thumbnail,
  href: p.href,
}));

export default function WorkIndexPage() {
  return (
    <main className="play-index">
      <WorkBrowser
        cards={CARDS}
        header={
          <header key="header" className="work-index-hero">
            <h1 className="work-index-title">
              All <em>projects</em>
            </h1>
            <div className="work-index-lead">
              <p>I design human centered AI products and creative workflows.</p>
              <p>
                I am Julian Yutong Zhu, a product experience designer and future strategist exploring how
                AI can support more equitable, creative, and human flourishing futures. My practice bridges
                human AI interaction, multimedia information design, speculative research, and intelligent
                systems.
              </p>
            </div>
            <HeaderPreview items={PREVIEWS} />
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
