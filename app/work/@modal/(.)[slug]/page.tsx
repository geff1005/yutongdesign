import { notFound } from "next/navigation";
import { PROJECTS } from "@/lib/projects";
import { CaseStudy } from "../../[slug]/CaseStudy";
import { CaseWindow } from "../../CaseWindow";

export async function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export default async function WorkWindow({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  return (
    <CaseWindow key={slug} slug={slug} title={project.title}>
      <CaseStudy project={project} inWindow />
    </CaseWindow>
  );
}
