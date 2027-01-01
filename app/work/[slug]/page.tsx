import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { PROJECTS } from "@/lib/projects";
import { hiddenWorks } from "@/lib/lock";
import { LockDot } from "../LockDot";
import { Frosted } from "../LockedWorks";
import "../work-browser.css";
import { CaseStudy } from "./CaseStudy";

// Pre-generate one static page per project at build time.
export async function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

// Per-page metadata for OG / SEO
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return {};
  if ((await hiddenWorks()).includes(slug)) return { title: `${project.title} · Julian Zhu`, robots: { index: false, follow: false } };
  return {
    title: `${project.title} · Julian Zhu`,
    description: project.description,
    openGraph: {
      title: `${project.title} · Julian Zhu`,
      description: project.description,
      images: [project.thumbnail],
    },
  };
}

export default async function WorkDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  if ((await hiddenWorks()).includes(slug)) {
    return (
      <main>
        <Frosted slug={slug} />
      </main>
    );
  }

  return (
    <main className="case-study">
      <LockDot slug={slug} />
      <CaseStudy project={project} />
    </main>
  );
}
