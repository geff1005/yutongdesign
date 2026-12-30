import Link from "next/link";
import { ARTIST_REEL } from "@/lib/artist";
import "./home-sections.css";

/** The two other sides of the practice, each with a page of its own. */
export function Identities() {
  return (
    <section className="home-identities" aria-label="Art and research">
      <Link href="/artist">
        <video poster={ARTIST_REEL.poster} muted autoPlay loop playsInline preload="none" aria-hidden>
          <source
            src={ARTIST_REEL.portrait}
            type="video/mp4"
            media="(prefers-reduced-motion: no-preference)"
          />
        </video>
        <h2>
          Art <span aria-hidden>→</span>
        </h2>
      </Link>
      <Link href="/researcher">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/home/research.jpg" alt="" loading="lazy" />
        <h2>
          Research <span aria-hidden>→</span>
        </h2>
      </Link>
    </section>
  );
}
