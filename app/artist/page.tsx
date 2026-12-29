import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ResumeGroups } from "@/components/ResumeGroups";
import {
  ARTIST_HERO,
  ARTIST_INSTAGRAM,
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
  title: "Artist · Julian Yutong Zhu",
  description: ARTIST_STATEMENT,
};

export default function ArtistPage() {
  return (
    <main className="artist">
      <header className="artist-hero">
        {ARTIST_HERO.video ? (
          <video
            src={ARTIST_HERO.video}
            poster={ARTIST_HERO.image}
            aria-label={ARTIST_HERO.alt}
            autoPlay
            muted
            loop
            playsInline
          />
        ) : (
          <Image src={ARTIST_HERO.image} alt={ARTIST_HERO.alt} fill sizes="100vw" priority />
        )}
        <h1 className="artist-title">Artist</h1>
      </header>

      <div className="artist-intro">
        <p>{ARTIST_STATEMENT}</p>
        <nav aria-label="On this page">
          <a href="#painting">Painting</a>
          <a href="#photography">Photography</a>
          <a href="#installations">Installations</a>
          <a href="#exhibitions">Exhibitions</a>
          <a href={ARTIST_INSTAGRAM} target="_blank" rel="noopener noreferrer">
            Instagram ↗
          </a>
        </nav>
      </div>

      <WorkGrid id="painting" heading="Painting and drawing" works={PAINTINGS} />
      <WorkGrid id="photography" heading="Photography" works={PHOTOGRAPHS} />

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

      <footer className="case-footer">
        <Link href="/craft" className="case-footer-home">
          ← Craft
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
