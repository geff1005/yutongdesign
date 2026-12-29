import type { Metadata } from "next";
import Link from "next/link";
import { ResumeGroups } from "@/components/ResumeGroups";
import {
  RESEARCHER_BACKGROUND,
  RESEARCHER_STATEMENT,
  RESEARCH_PROJECTS,
} from "@/lib/researcher";
import { SITE } from "@/lib/site";
import { WRITING } from "@/lib/writing";
import "../artist/artist.css";

export const metadata: Metadata = {
  title: "Researcher · Julian Yutong Zhu",
  description: RESEARCHER_STATEMENT,
};

const PAPERS = {
  heading: "Published papers",
  entries: WRITING.map((paper) => ({
    year: paper.year,
    title: paper.title,
    detail: `${paper.authors}. ${paper.venue}`,
    href: paper.href,
  })),
};

export default function ResearcherPage() {
  return (
    <main className="artist">
      <header className="artist-header">
        <h1 className="artist-title">Researcher</h1>
        <div className="artist-lead">
          <p>{RESEARCHER_STATEMENT}</p>
        </div>
      </header>

      <ResumeGroups groups={[PAPERS]} />

      <section className="artist-section">
        <h2>Research projects</h2>
        <div className="artist-installations">
          {RESEARCH_PROJECTS.map((project) => (
            <Link key={project.href} href={project.href} className="artist-installation">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={project.src} alt="" loading="lazy" />
              <span className="artist-work-title">{project.title}</span>
              <span className="artist-work-detail">{project.detail}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="artist-section">
        <h2>Background</h2>
        <ResumeGroups groups={RESEARCHER_BACKGROUND} />
      </section>

      <footer className="case-footer">
        <Link href="/work" className="case-footer-home">
          ← All projects
        </Link>
        <a href={SITE.socials.email} className="case-footer-email">
          {SITE.email}
        </a>
      </footer>
    </main>
  );
}
