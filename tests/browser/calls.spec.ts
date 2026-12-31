// Tests that pages come from the cache and that nothing loads in the background: every call to the server counts.
// Run by npm test.
import { ARTIST, IDA, NIGHT_FERRY, SLOW } from "../world.mjs";
import { expect, test } from "./fixtures";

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
