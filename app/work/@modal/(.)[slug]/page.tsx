import { notFound } from "next/navigation";
import { PROJECTS } from "@/lib/projects";
import { CaseStudy } from "../../[slug]/CaseStudy";
import { hiddenWorks } from "@/lib/lock";
import { CaseWindow } from "../../CaseWindow";
import { LockDot } from "../../LockDot";
import { Frosted } from "../../LockedWorks";

export async function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export default async function WorkWindow({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  const hidden = (await hiddenWorks()).includes(slug);

  return (
    <CaseWindow key={slug} slug={slug} title={project.title}>
      {hidden ? (
        <Frosted slug={slug} />
      ) : (
        <>
          <LockDot slug={slug} />
          <CaseStudy project={project} inWindow />
        </>
      )}
    </CaseWindow>
  );
}
