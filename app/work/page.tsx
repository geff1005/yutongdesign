import Link from "next/link";
import type { Metadata } from "next";
import { PROJECTS, SELECTED_FEATURED } from "@/lib/projects";
import { HeaderPreview } from "@/components/HeaderPreview";

export const metadata: Metadata = {
  title: "Projects · Julian Zhu",
  description:
    "Product, service, and system design for AI-enabled futures by Julian Zhu.",
};

// The cards already show the thumbnail, so the preview uses a video or an image from the case.
const PREVIEWS = [...SELECTED_FEATURED, ...PROJECTS.filter((p) => !SELECTED_FEATURED.includes(p))].map(
  (p) => {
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
  }
);

export default function WorkIndexPage() {
  const featuredSlugs = new Set(SELECTED_FEATURED.map((p) => p.slug));
  const featured = SELECTED_FEATURED;
  const rest = PROJECTS.filter((p) => !featuredSlugs.has(p.slug));

  return (
    <main className="work-index">
      <header className="work-index-hero">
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

      <section className="work-index-section">
        <div className="eyebrow work-index-section-eyebrow">Featured</div>
        <div className="work-index-grid work-index-grid-featured">
          {featured.map((p) => (
            <WorkCard key={p.slug} project={p} priority />
          ))}
        </div>
      </section>

      {rest.length > 0 && (
        <section className="work-index-section">
          <div className="eyebrow work-index-section-eyebrow">More work</div>
          <div className="work-index-grid">
            {rest.map((p) => (
              <WorkCard key={p.slug} project={p} />
            ))}
          </div>
        </section>
      )}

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

function WorkCard({
  project,
  priority = false,
}: {
  project: (typeof PROJECTS)[number];
  priority?: boolean;
}) {
  return (
    <Link href={project.href} className="work-index-card" data-slug={project.slug}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={project.thumbnail}
        alt={project.title}
        className="work-index-card-image"
        loading={priority ? "eager" : "lazy"}
      />
      <div className="work-index-card-meta">
        <div className="work-index-card-row">
          <div>
            <div className="work-index-card-title">
              {project.title}
            </div>
            {project.cardHeadline && (
              <div className="work-index-card-hook">{project.cardHeadline}</div>
            )}
          </div>
          <div className="work-index-card-year">{project.year}</div>
        </div>
        {project.type && (
          <div className="eyebrow work-index-card-type">{project.type}</div>
        )}
        <p className="work-index-card-desc">{project.description}</p>
      </div>
    </Link>
  );
}
