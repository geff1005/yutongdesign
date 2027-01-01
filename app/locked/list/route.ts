import { revalidatePath, revalidateTag } from "next/cache";
import type { NextRequest } from "next/server";
import { COOKIE, HIDDEN_TAG, isKnown, readHidden, writeHidden } from "@/lib/lock";
import { PROJECTS } from "@/lib/projects";

const answer = (body: object, status = 200) => Response.json(body, { status, headers: { "cache-control": "no-store" } });

// Whether this device gave the code, so the dot on a project page can show.
export async function GET(request: NextRequest) {
  return answer({ known: await isKnown(request.cookies.get(COOKIE)?.value) });
}

// Moves one project behind the lock, or back out.
export async function POST(request: NextRequest) {
  if (!(await isKnown(request.cookies.get(COOKIE)?.value))) return answer({}, 401);
  const { slug, hidden } = await request.json();
  if (!PROJECTS.some((project) => project.slug === slug) || typeof hidden !== "boolean") return answer({}, 400);
  const others = (await readHidden()).filter((item) => item !== slug);
  await writeHidden(hidden ? [...others, slug] : others);
  revalidateTag(HIDDEN_TAG, { expire: 0 });
  revalidatePath("/", "layout");
  return answer({ hidden });
}
