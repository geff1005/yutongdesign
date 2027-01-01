import Link from "next/link";
import { hiddenWorks } from "@/lib/lock";
import { PROJECTS } from "@/lib/projects";
import "./home-sections.css";

// Four projects, one picture and one line each. The clips are recordings of the
// working prototypes in public/live.
const SHOWN = [
  { slug: "smataste", src: "/home/smataste.jpg", video: "/home/smataste.mp4" },
  { slug: "co-cerebral", src: "/home/co-cerebral.jpg", video: "/home/co-cerebral.mp4" },
  { slug: "poeticform", src: "/thumbnails/poeticform.jpg" },
  { slug: "beatrol", src: "/thumbnails/beatrol.jpg" },
];

export async function SelectedWorks() {
  const hidden = await hiddenWorks();
  return (
    <section className="home-section" id="work">
      <div className="home-section-header">
        <h2 className="section-heading">Projects</h2>
        <Link href="/work">
          All projects <span aria-hidden>→</span>
        </Link>
      </div>
      <div className="home-projects">
        {SHOWN.filter(({ slug }) => !hidden.includes(slug)).map(({ slug, src, video }) => {
          const project = PROJECTS.find((p) => p.slug === slug)!;
          return (
            <Link key={slug} href={project.href}>
              <div className="home-project-media">
                {video ? (
                  <video poster={src} muted autoPlay loop playsInline preload="metadata" aria-hidden>
                    <source src={video} type="video/mp4" media="(prefers-reduced-motion: no-preference)" />
                  </video>
                ) : (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={src} alt="" loading="lazy" />
                )}
              </div>
              <h3>{project.title}</h3>
              <p>{project.cardHeadline}</p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
