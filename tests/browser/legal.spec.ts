// Tests for the Impressum, the page Datenschutz and their links in the footer.
// Run by npm test.
import { ARTIST, IDA, MISSING, NIGHT_FERRY } from "../world.mjs";
import { expect, test } from "./fixtures";

const LINKS = [["Impressum", "/impressum"], ["Datenschutz", "/datenschutz"]] as const;

test("every page links to Impressum and Datenschutz, and nothing covers the links", async ({ page }) => {
  for (const path of ["/", "/explore", "/explore/colour", "/explore/years", "/explore/connected", "/about", "/favorites", "/crate", "/impressum", "/datenschutz", `/artist/${ARTIST.id}`, `/album/${NIGHT_FERRY}`, `/person/${IDA}`, `/album/${MISSING}`]) {
    await page.goto(path);
    for (const [name, href] of LINKS) {
      const link = page.locator("footer").getByRole("link", { name });
      await expect(link, path).toHaveAttribute("href", href);
      await link.click({ trial: true }); // fails if something is on top of it
    }
  }
});

test("the links in the footer work with the keyboard, also while a song plays", async ({ page }) => {
  for (const [name, href] of LINKS) {
    await page.goto(`/album/${NIGHT_FERRY}`);
    await page.getByRole("button", { name: "Play Lamplight" }).click();
    await expect(page.locator(".player iframe")).toBeVisible();
    const link = page.locator("footer").getByRole("link", { name });
    await link.click({ trial: true });
    await page.locator("footer a").nth(-3).focus();
    for (let i = 0; i <= LINKS.findIndex((l) => l[0] === name); i++) await page.keyboard.press("Tab");
    await expect(link).toBeFocused();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(href);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(name);
  }
});

test("the Impressum isn't for search engines, but they may read that", async ({ page, request }) => {
  await page.goto("/impressum");
  await expect(page.getByRole("heading", { name: "Angaben gemäß § 18 Abs. 1 MStV" })).toBeVisible();
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  expect(await (await request.get("/robots.txt")).text()).not.toContain("impressum");
  expect(await (await request.get("/sitemap.xml")).text()).not.toContain("impressum");
});

test("the old address of the privacy page leads to the English text", async ({ page }) => {
  await page.goto("/privacy");
  await expect(page).toHaveURL("/datenschutz#english");
  await expect(page.getByRole("heading", { name: "Privacy", exact: true })).toBeInViewport();
});
