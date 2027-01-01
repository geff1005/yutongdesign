import { AboutBlog } from "@/components/AboutBlog";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArtStory } from "@/components/ArtStory";
import { SkillPortal } from "@/components/SkillPortal";
import { hiddenWorks } from "@/lib/lock";
import { ABOUT_SKILLS, ABOUT_STORY, SKILL_PROJECTS } from "@/lib/about";
import { PROJECTS } from "@/lib/projects";
import { SITE } from "@/lib/site";
import "./about.css";

export const metadata: Metadata = {
  title: "About · Julian Yutong Zhu",
  description: "Julian Yutong Zhu designs products, makes art and does research in London.",
};

export default async function AboutPage() {
  const hidden = await hiddenWorks();
  const visible = (skill: string) => (SKILL_PROJECTS[skill] ?? []).filter((slug) => !hidden.includes(slug));
  return (
    <main className="about">
      <h1 className="about-title">About</h1>
      <div className="about-body">
        <div>
          <ArtStory paragraphs={ABOUT_STORY} />
          <AboutBlog />
        </div>
        <aside>
          <Image
            src="/avatar/julian-yutong-zhu-web.webp"
            alt="Julian Yutong Zhu"
            width={1600}
            height={1600}
            sizes="(max-width: 767px) 50vw, 400px"
            priority
          />
          <nav aria-label="More about Julian">
            <Link href="/work">Projects</Link>
            <Link href="/artist">Art</Link>
            <Link href="/researcher">Research</Link>
            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer">
              Resume ↗
            </a>
            <a href={SITE.socials.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn ↗
            </a>
            <a href={SITE.socials.email}>{SITE.email}</a>
          </nav>
        </aside>
      </div>
      <section className="about-skills" aria-labelledby="about-skills-title">
        <h2 id="about-skills-title">Skills</h2>
        {ABOUT_SKILLS.map((group) => (
          <div className="about-skill-row" key={group.title}>
            <h3>{group.title}</h3>
            <ul>
              {group.items.map((item) =>
                visible(item).length > 0 ? (
                  <SkillPortal
                    key={item}
                    skill={item}
                    projects={visible(item).map((slug) => ({
                      slug,
                      title: PROJECTS.find((project) => project.slug === slug)!.title,
                    }))}
                  />
                ) : (
                  <li key={item}>{item}</li>
                ),
              )}
            </ul>
          </div>
        ))}
      </section>
    </main>
  );
}
