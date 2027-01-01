import type { Metadata } from "next";
import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { CaseStudy } from "@/app/work/[slug]/CaseStudy";
import { LockDot } from "@/app/work/LockDot";
import { COOKIE, isKnown } from "@/lib/lock";
import { PROJECTS } from "@/lib/projects";

export const metadata: Metadata = { robots: { index: false, follow: false } };

// A finished project that was moved behind the lock, for a device that gave the code.
export default async function LockedProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();
  if (!(await isKnown((await cookies()).get(COOKIE)?.value))) redirect(`/locked/${slug}`);

  return (
    <main className="case-study">
      <LockDot slug={slug} hidden />
      <CaseStudy project={project} />
    </main>
  );
}
