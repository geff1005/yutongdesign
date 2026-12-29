import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ARTIST_RESUME,
  ARTIST_STATEMENT,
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
      <header className="artist-header">
        <h1 className="artist-title">Artist</h1>
        <div className="artist-lead">
          <p>{ARTIST_STATEMENT}</p>
          <a href="#resume">Artist resume ↓</a>
        </div>
      </header>

      <figure className="artist-hero">
        <Image
          src="/work/poeticform/process/exhibition-installation.jpg"
          alt="A white gallery room with a long blue wall panel, six small sculptures on thin blue stands, a garden scene on a tall screen and a computer on a desk."
          width={1900}
          height={1425}
          sizes="(max-width: 1320px) 100vw, 1240px"
          priority
        />
        <figcaption>Poetic Form, installation view, 2024</figcaption>
      </figure>

      <section className="artist-section">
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

      <WorkGrid heading="Painting and drawing" works={PAINTINGS} />
      <WorkGrid heading="Photography" works={PHOTOGRAPHS} />

      <section className="artist-section" id="resume">
        <h2>Artist resume</h2>
        <div className="artist-resume">
          {ARTIST_RESUME.map((group) => (
            <div key={group.heading} className="artist-resume-group">
              <h3>{group.heading}</h3>
              <ul>
                {group.entries.map((entry) => (
                  <li key={entry.year + entry.title + entry.detail}>
                    <span className="artist-resume-year">{entry.year}</span>
                    <div>
                      {entry.href ? (
                        <a href={entry.href} className="artist-work-title">
                          {entry.title}
                        </a>
                      ) : (
                        <span className="artist-work-title">{entry.title}</span>
                      )}
                      <span className="artist-work-detail">{entry.detail}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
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
  heading,
  works,
}: {
  heading: string;
  works: { src: string; width: number; height: number; title: string; detail: string }[];
}) {
  return (
    <section className="artist-section">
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
