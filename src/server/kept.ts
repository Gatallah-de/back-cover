// Decides how long a visitor waits for a page and how long the finished page is kept.
// Used by the pages of artists, albums and people, and by app/again.ts.
//
// These pages are made once and then sent from Vercel's cache, without calling a function. A page like that is
// only sent when it is finished, so the first look at a new one is short: it shows what is there, and the
// browser asks for the rest (components/Finish.tsx).
import "server-only";
import { unstable_cache } from "next/cache";
import { cache } from "react";
import { cached, inTime, PATIENCE, YEAR } from "./cache";
import { everything, type PageKind } from "./everything";

const FIRST_LOOK = 800; // ms
const SPARE = 200; // ms the page needs to show what came last
const BRIEF = 10 * 60; // seconds an incomplete page is kept

const tried = new Set<string>();
const triedBefore = cached("tried", YEAR, async (path: string) => {
  if (!tried.has(path)) throw new Error("not tried yet");
  return true;
});

/** From now on this page gets the time it needs. Kept across deployments, like the data. */
export async function giveTime(path: string) {
  tried.add(path);
  await triedBefore(path);
}

/** `first`: nobody has seen this page yet, so it only gets a moment. `until`: when it has to be finished. */
export const attempt = cache(async (path: string) => {
  const first = !(await triedBefore(path).catch(() => false));
  return { first, until: Date.now() + (first ? FIRST_LOOK : PATIENCE - FIRST_LOOK) };
});

/** Waits for all the data of a page. If a part is missing, the page is only kept for a few minutes. */
export async function isComplete(kind: PageKind, id: string, until: number): Promise<boolean> {
  const path = `/${kind}/${id}`;
  try {
    await inTime(everything[kind](id, until - SPARE), until - SPARE);
    await giveTime(path);
    return true;
  } catch {
    // Next keeps a page as long as the shortest-lived data in it. The tag lets app/again.ts throw the page away
    await unstable_cache(async () => true, ["brief", path], { revalidate: BRIEF, tags: [path] })();
    return false;
  }
}
