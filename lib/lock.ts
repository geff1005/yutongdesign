import { createHash, createHmac, randomBytes, timingSafeEqual } from "node:crypto";
import { get, put } from "@vercel/blob";
import { unstable_cache } from "next/cache";

export const COOKIE = "works";
const STATE = "lock-state.json";
const LIST = "lock-list.json";
export const HIDDEN_TAG = "hidden-works";

type State = { secret: string; fails: number; until: number };

export async function readState(): Promise<{ state: State; etag?: string }> {
  const file = await get(STATE, { access: "private", useCache: false });
  if (!file?.stream) return { state: { secret: randomBytes(32).toString("hex"), fails: 0, until: 0 } };
  return { state: await new Response(file.stream).json(), etag: file.blob.etag };
}

// Fails when someone else wrote first, so parallel guesses cannot share one count.
export const writeState = (state: State, etag?: string) =>
  put(STATE, JSON.stringify(state), {
    access: "private",
    contentType: "application/json",
    ...(etag ? { allowOverwrite: true, ifMatch: etag } : {}),
  });

export const same = (a: string, b: string) => {
  const hash = (value: string) => createHash("sha256").update(value).digest();
  return timingSafeEqual(hash(a), hash(b));
};
// A new code signs every device out.
export const sign = (expires: string, secret: string, code: string) =>
  createHmac("sha256", secret).update(`${expires}.${code}`).digest("hex");

// True on a device that gave the right code in the last 30 days.
export async function isKnown(cookie: string | undefined) {
  const code = process.env.LOCK_CODE ?? "";
  const [expires = "", signature = ""] = (cookie ?? "").split(".");
  if (!signature || !/^\d{4}$/.test(code) || !(Number(expires) > Date.now())) return false;
  const { state, etag } = await readState();
  return Boolean(etag) && same(signature, sign(expires, state.secret, code));
}

// The projects Yutong moved behind the lock with the dot on a project page.
export async function readHidden(): Promise<string[]> {
  const file = await get(LIST, { access: "private", useCache: false });
  return file?.stream ? new Response(file.stream).json() : [];
}
export const writeHidden = (slugs: string[]) =>
  put(LIST, JSON.stringify(slugs), { access: "private", contentType: "application/json", allowOverwrite: true });

// For the static pages. Each deployment reads the list again, and so does every change to it.
// On Vercel a failed read stops the page from being built, so a hidden project never slips back out.
const cached = unstable_cache(readHidden, ["hidden-works", process.env.VERCEL_GIT_COMMIT_SHA ?? ""], { tags: [HIDDEN_TAG] });
export const hiddenWorks = async (): Promise<string[]> =>
  process.env.VERCEL || process.env.BLOB_READ_WRITE_TOKEN ? cached() : [];
