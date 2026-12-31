// Tests that pages come from the cache and that nothing loads in the background: every call to the server counts.
// Run by npm test.
import { ARTIST, FLAKY, HIDDEN, IDA, NIGHT_FERRY, SLOW } from "../world.mjs";
import type { APIRequestContext } from "@playwright/test";
import { expect, test } from "./fixtures";

const WEEK = 7 * 24 * 60 * 60;
/** For how many seconds the page of an artist is kept. */
const keptFor = async (request: APIRequestContext, id: string) =>
  Number(/s-maxage=(\d+)/.exec((await request.get(`/artist/${id}`)).headers()["cache-control"] ?? "")?.[1]);

test("a page someone has opened before comes from the cache, wherever people come from", async ({ request, isMobile }) => {
  test.skip(isMobile, "the same everywhere");
  for (const path of [`/album/${NIGHT_FERRY}`, `/artist/${ARTIST.id}`, `/person/${IDA}`]) {
    await expect.poll(async () => (await request.get(path)).headers()["x-nextjs-cache"], path).toBe("HIT");
  }
  expect((await request.get(`/person/${IDA}?from=${NIGHT_FERRY}`)).headers()["x-nextjs-cache"]).toBe("HIT");
});

test("a slow page shows what it has, gets the rest by itself, and is complete for the next visitor", async ({ page, request, isMobile }) => {
  test.skip(isMobile, "it is only slow once");
  await page.goto(`/album/${SLOW}`);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Slow Tide");
  await expect(page.getByText("Loading the credits")).toBeVisible();
  await expect(page.locator(".credits")).toContainText("Ada Winter");
  await expect(page.getByText("Loading the credits")).toHaveCount(0);
  expect(await (await request.get(`/album/${SLOW}`)).text()).toContain("Ada Winter");
  expect((await request.get(`/album/${SLOW}`)).headers()["x-nextjs-cache"]).toBe("HIT");
});

test("an artist page with a colour missing is only kept for ten minutes, and the next visit gets all of them", async ({ page, request, isMobile }) => {
  test.skip(isMobile, "the cover only fails once");
  expect(await keptFor(request, FLAKY)).toBe(600);
  await page.goto(`/artist/${FLAKY}`);
  await expect.poll(() => keptFor(request, FLAKY)).toBe(WEEK);
});

test("an artist page with all colours is kept for a week", async ({ page, request, isMobile }) => {
  test.skip(isMobile, "the same everywhere");
  await page.goto(`/artist/${ARTIST.id}`);
  await expect.poll(() => keptFor(request, ARTIST.id)).toBe(WEEK);
});

test("blocked covers don't count as missing: their artist page is kept for a week too", async ({ page, request, isMobile }) => {
  test.skip(isMobile, "the same everywhere");
  await page.goto(`/artist/${HIDDEN}`);
  await expect.poll(() => keptFor(request, HIDDEN)).toBe(WEEK);
});

test("no link loads its page before someone clicks it", async ({ page, isMobile }) => {
  const early: string[] = [];
  page.on("request", (r) => { if (/[?&]_rsc=|\/api\/(?!colours)/.test(r.url())) early.push(r.url()); });
  for (const path of ["/", "/explore", `/artist/${ARTIST.id}`, `/album/${NIGHT_FERRY}`]) {
    await page.goto(path);
    if (!isMobile) for (const link of await page.locator("header a, .covers a, .credits a, .by a").all()) await link.hover();
    await page.waitForTimeout(1500);
  }
  expect(early).toEqual([]);
});

test("robots.txt keeps AI crawlers out, and search engines away from pages without an end", async ({ request, isMobile }) => {
  test.skip(isMobile, "the same everywhere");
  const [everyone, ai] = (await (await request.get("/robots.txt")).text()).split("\n\n");
  expect(everyone!.split("\n")).toEqual(["User-Agent: *", "Allow: /", "Disallow: /api/", "Disallow: /person/", "Disallow: /explore/*?", "Disallow: /find.json", "Disallow: /years.json"]);
  for (const bot of ["GPTBot", "ClaudeBot", "CCBot", "Meta-ExternalAgent"]) expect(ai).toContain(`User-Agent: ${bot}\n`);
  expect(ai!.trim().split("\n").at(-1)).toBe("Disallow: /");
});
