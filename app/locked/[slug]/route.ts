import { createHash } from "node:crypto";
import { get, issueSignedToken, presignUrl } from "@vercel/blob";
import type { NextRequest } from "next/server";
import { BLOG } from "@/lib/blog";
import { COOKIE, isKnown, readState, same, sign, writeState } from "@/lib/lock";
import { LOCKED } from "@/lib/locked";
import { PROJECTS } from "@/lib/projects";

// The code is the LOCK_CODE environment variable. Wrong tries are counted for everyone together,
// in the same private store, because a four digit code is only safe if it cannot be guessed at speed.
const DAYS = 30;
const FREE_TRIES = 5;
const MINUTE = 60_000;

// SHA-256 of the random key that may replace the draft files. The key itself is not in this repository.
const UPLOAD_KEY = "3f4c17c0365dd7241724df6dac71f6d6baa887da200a0b6cbed69ec0a4e5b2c1";

type Context = { params: Promise<{ slug: string }> };

const headers = {
  "content-type": "text/html; charset=utf-8",
  "cache-control": "private, no-store",
  "x-robots-tag": "noindex, nofollow",
};

function page(title: string, note: string, status: number, form = true) {
  return new Response(
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><style>
*{box-sizing:border-box}body{margin:0;min-height:100dvh;display:grid;place-items:center;padding:24px;background:#fafafa;color:#1f1c1b;font:16px/1.5 Geist,Inter,system-ui,sans-serif}
main{width:100%;max-width:320px}h1{margin:0 0 4px;font-size:24px;font-weight:500;line-height:1.3}p{margin:0 0 24px;color:#6b6b6b}
input{width:100%;height:64px;padding:0 0 0 .5em;border:1.5px solid #1f1c1b;border-radius:16px;background:#fff;color:inherit;font:500 28px/1 ui-monospace,Menlo,monospace;letter-spacing:.5em;text-align:center}
button{width:100%;height:52px;margin:12px 0 24px;border:1.5px solid #1f1c1b;border-radius:999px;background:#fff;color:#1f1c1b;font:500 17px/1 inherit;font-family:inherit;cursor:pointer}
button:hover,button:focus-visible,button:active{background:#1f1c1b;color:#fafafa}:focus-visible{outline:2px solid #1f1c1b;outline-offset:3px}a{color:inherit}
</style></head><body><main><h1>${title}</h1><p role="status">${note}</p>${
      form
        ? `<form method="post"><input name="code" type="password" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" autocomplete="off" aria-label="Four digit code" required autofocus><button>Open</button></form>`
        : ""
    }<a href="/work">Back to projects</a></main></body></html>`,
    { status, headers }
  );
}

const wait = (until: number) => {
  const minutes = Math.ceil((until - Date.now()) / MINUTE);
  return minutes < 60
    ? `Too many tries. Try again in ${minutes} ${minutes === 1 ? "minute" : "minutes"}.`
    : `Too many tries. Try again in about ${Math.ceil(minutes / 60)} ${minutes <= 60 ? "hour" : "hours"}.`;
};

async function open(request: NextRequest, context: Context, tried: boolean) {
  const { slug } = await context.params;
  const post = BLOG.find((item) => item.slug === slug);
  // The rest of a blog post is only a part of its page.
  if (post && !tried && request.headers.get("sec-fetch-dest") === "document")
    return new Response(null, { status: 307, headers: { location: `/writing/${slug}`, "cache-control": "no-store" } });
  const draft = post ?? LOCKED.find((item) => item.slug === slug);
  const work = draft ?? PROJECTS.find((item) => item.slug === slug);
  if (!work) return new Response("Not found", { status: 404 });

  const code = process.env.LOCK_CODE ?? "";
  if (!/^\d{4}$/.test(code)) return page(work.title, "Not open yet.", 503, false);

  try {
    if (!tried) {
      if (!(await isKnown(request.cookies.get(COOKIE)?.value)))
        return page(work.title, "In progress. Enter the four digit code.", 401);
      if (!draft)
        return new Response(null, { status: 307, headers: { location: `/locked/view/${work.slug}`, "cache-control": "no-store" } });
      const file = await get(`${work.slug}.html`, { access: "private", useCache: false });
      if (!file?.stream) return page(work.title, "Nothing here yet.", 404, false);
      return new Response(file.stream, { headers });
    }

    const { state, etag } = await readState();
    if (state.until > Date.now()) return page(work.title, wait(state.until), 429);
    const guess = String((await request.formData()).get("code") ?? "");
    const fails = state.fails + 1;
    const pause = fails < FREE_TRIES ? 0 : Math.min(15 * 2 ** (fails - FREE_TRIES), 24 * 60) * MINUTE;
    const until = pause && Date.now() + pause;
    // The try is counted before the code is checked.
    const saved = await writeState({ ...state, fails, until }, etag);
    if (!same(guess, code)) return page(work.title, until ? wait(until) : "That code is not right.", until ? 429 : 401);

    await writeState({ ...state, fails: 0, until: 0 }, saved.etag);
    const expires = String(Date.now() + DAYS * 24 * 60 * MINUTE);
    const secure = request.nextUrl.protocol === "https:" ? "; Secure" : "";
    return new Response(null, {
      status: 303,
      headers: {
        location: `/locked/${work.slug}`,
        "cache-control": "no-store",
        "set-cookie": `${COOKIE}=${expires}.${sign(expires, state.secret, code)}; Path=/locked; Max-Age=${DAYS * 86400}; HttpOnly; SameSite=Lax${secure}`,
      },
    });
  } catch (error) {
    console.error("locked works", error);
    return page(work.title, "This did not open. Try again in a moment.", 503);
  }
}

export const GET = (request: NextRequest, context: Context) => open(request, context, false);
export const POST = (request: NextRequest, context: Context) => open(request, context, true);

// Answers with a short-lived address for sending <slug>.html straight to the private store.
export async function PUT(request: NextRequest, context: Context) {
  const { slug } = await context.params;
  const key = createHash("sha256").update(request.headers.get("x-upload-key") ?? "").digest("hex");
  if (!same(key, UPLOAD_KEY) || ![...LOCKED, ...BLOG].some((item) => item.slug === slug)) return new Response("Not found", { status: 404 });
  const rules = {
    pathname: `${slug}.html`,
    validUntil: Date.now() + 10 * MINUTE,
    allowedContentTypes: ["text/html"],
    maximumSizeInBytes: 25_000_000,
  };
  const token = await issueSignedToken({ ...rules, operations: ["put"] });
  const { presignedUrl } = await presignUrl(token, { ...rules, operation: "put", access: "private", allowOverwrite: true });
  return Response.json({ url: presignedUrl }, { headers: { "cache-control": "no-store" } });
}
