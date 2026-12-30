import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArtStory } from "@/components/ArtStory";
import { ResumeGroups } from "@/components/ResumeGroups";
import {
  ART_STORY,
  ARTIST_INSTAGRAM,
  ARTIST_REEL,
  ARTIST_RESUME,
  ARTIST_STATEMENT,
  EXHIBITIONS,
  INSTALLATIONS,
  PAINTINGS,
  PHOTOGRAPHS,
} from "@/lib/artist";
import { SITE } from "@/lib/site";
import "./artist.css";

export const metadata: Metadata = {
  title: "Art · Julian Yutong Zhu",
  description: ARTIST_STATEMENT,
};

export default function ArtistPage() {
  return (
    <main className="artist">
      <header className="artist-hero">
        <video
          poster={ARTIST_REEL.poster}
          aria-label={ARTIST_REEL.alt}
          autoPlay
          muted
          loop
          playsInline
        >
          <source src={ARTIST_REEL.portrait} type="video/mp4" media="(orientation: portrait)" />
          <source src={ARTIST_REEL.landscape} type="video/mp4" />
        </video>
        <h1 className="artist-title">Art</h1>
      </header>

      <div className="artist-intro">
        <ArtStory paragraphs={ART_STORY} />
        <nav aria-label="On this page">
          <a href="#installations">Installations</a>
          <a href="#exhibitions">Exhibitions</a>
          <a href="#photography">Photography</a>
          <a href="#painting">Painting</a>
          <a href={ARTIST_INSTAGRAM} target="_blank" rel="noopener noreferrer">
            Instagram ↗
          </a>
        </nav>
      </div>

      <section className="artist-section" id="installations">
        <h2>Installations</h2>
        <div className="artist-installations">
          {INSTALLATIONS.map((project) => (
            <Link key={project.href} href={project.href} className="artist-installation">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={project.src} alt="" loading="lazy" />
              <span className="artist-work-title">{project.title}</span>
              <span className="artist-work-detail">{project.detail}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="artist-section" id="exhibitions">
        <h2>Exhibitions</h2>
        <ResumeGroups
          groups={[{ heading: "Selected", entries: EXHIBITIONS, italic: true }, ...ARTIST_RESUME]}
        />
      </section>

      <WorkGrid id="photography" heading="Photography" works={PHOTOGRAPHS} />
      <WorkGrid id="painting" heading="Painting and drawing" works={PAINTINGS} />

      <footer className="case-footer">
        <Link href="/craft" className="case-footer-home">
          ← Crafts
        </Link>
        <a href={SITE.socials.email} className="case-footer-email">
          {SITE.email}
        </a>
      </footer>
    </main>
  );
}

function WorkGrid({
  id,
  heading,
  works,
}: {
  id: string;
  heading: string;
  works: { src: string; width: number; height: number; title: string; detail: string }[];
}) {
  return (
    <section className="artist-section" id={id}>
      <h2>{heading}</h2>
      <div className="artist-works">
        {works.map((work) => (
          <figure key={work.src}>
            <Image
              src={work.src}
              alt={work.title}
              width={work.width}
              height={work.height}
              sizes="(max-width: 700px) 100vw, 640px"
            />
            <figcaption>
              <span className="artist-work-title">{work.title}</span>
              <span className="artist-work-detail">{work.detail}</span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
