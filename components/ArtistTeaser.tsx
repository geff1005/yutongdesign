import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { PAINTINGS } from "@/lib/artist";
import "./artist-teaser.css";

/** Home entry to the artist page: every painting, in rows of equal height. */
export function ArtistTeaser() {
  return (
    <section className="artist-teaser" id="artist">
      <div className="artist-teaser-header">
        <h2 className="section-heading">Artist</h2>
        <Link href="/artist" className="view-all-btn">
          <span className="btn-gradient-ring" />
          <span className="btn-inner">
            See artist page <span aria-hidden>→</span>
          </span>
        </Link>
      </div>
      <Link href="/artist" className="artist-teaser-works" aria-hidden tabIndex={-1}>
        {PAINTINGS.map((work) => (
          <Image
            key={work.src}
            src={work.src}
            alt=""
            width={work.width}
            height={work.height}
            sizes="(max-width: 767px) 60vw, 560px"
            style={{ "--ratio": work.width / work.height } as CSSProperties}
          />
        ))}
      </Link>
    </section>
  );
}
