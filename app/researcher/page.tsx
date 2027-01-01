import type { Metadata } from "next";
import Link from "next/link";
import { ResumeGroups } from "@/components/ResumeGroups";
import {
  RESEARCHER_BACKGROUND,
  RESEARCHER_STATEMENT,
  RESEARCH_PROJECTS,
  RESEARCH_SKILLS,
} from "@/lib/researcher";
import { hiddenWorks } from "@/lib/lock";
import { SITE } from "@/lib/site";
import { WRITING } from "@/lib/writing";
import "../artist/artist.css";
import "./researcher.css";

export const metadata: Metadata = {
  title: "Research · Julian Yutong Zhu",
  description: RESEARCHER_STATEMENT,
};

/** Prints the author list with Julian's name in bold, as in a citation. */
function Authors({ names }: { names: string }) {
  const [before, after] = names.split("Yutong Zhu");
  return (
    <>
      {before}
      <b>Yutong Zhu</b>
      {after}
    </>
  );
}

const SKILLS = {
  heading: "Methods and tools",
  entries: RESEARCH_SKILLS.map((skill) => ({ year: "", title: skill.name, detail: skill.tools })),
};

export default async function ResearcherPage() {
  const hidden = await hiddenWorks();
  return (
    <main className="artist">
      <header className="artist-header">
        <h1 className="artist-title">Research</h1>
      </header>

      <section>
        <h2 className="research-heading">Publications</h2>
        <ul className="research-papers">
          {WRITING.map((paper) => (
            <li key={paper.href}>
              <div className="research-tags">
                <span className="research-outcome">{paper.label}</span>
              </div>
              <div>
                <h3>
                  <a href={paper.href} target="_blank" rel="noopener noreferrer">
                    {paper.title}
                  </a>
                </h3>
                <p>
                  <Authors names={paper.authors} /> ({paper.year}). {paper.venue}.
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="artist-section">
        <h2>Projects</h2>
        <div className="research-projects">
          {RESEARCH_PROJECTS.filter((project) => !hidden.some((slug) => project.href === `/work/${slug}`)).map((project) => (
            <Link key={project.href} href={project.href} className="research-project">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={project.src} alt="" loading="lazy" />
              <h3 className="research-project-name">
                {project.title} <span>{project.year}</span>
              </h3>
              <p>{project.question}</p>
              <div className="research-tags">
                {project.outcomes.map((tag) => (
                  <span key={tag} className="research-outcome">
                    {tag}
                  </span>
                ))}
                {project.topics.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="artist-section">
        <h2>Academic CV</h2>
        <ResumeGroups groups={[...RESEARCHER_BACKGROUND, SKILLS]} />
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
