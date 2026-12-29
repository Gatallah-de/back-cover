// Tests for playing songs.
// Run by npm test.
import { ARTIST, NIGHT_FERRY } from "../world.mjs";
import { expect, test } from "./fixtures";

test("Spotify loads only after a click, and only its songs have a button", async ({ page, outside }) => {
  await page.goto(`/album/${NIGHT_FERRY}`);
  await expect(page.getByText("3 of 4 songs can be played here.")).toBeVisible();
  await expect(page.getByRole("button", { name: "Play Fog" })).toHaveCount(0);
  expect(outside).toEqual([]);
  await page.getByRole("button", { name: "Play Lamplight" }).click();
  await expect(page.locator(".player iframe")).toHaveAttribute("data-theme", "dark");
  expect(outside).toHaveLength(1);
});

test("the note beside the songs says what Spotify gets, and fits on a small phone", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  for (const path of [`/album/${NIGHT_FERRY}`, `/artist/${ARTIST.id}`]) {
    await page.goto(path);
    const note = page.getByText("Playing a song loads Spotify, which gets your IP address and sets cookies.");
    await expect(note).toBeVisible();
    await expect(note.getByRole("link", { name: "Privacy" })).toHaveAttribute("href", "/datenschutz#english");
    const { x, width } = (await note.boundingBox())!;
    expect(x + width, path).toBeLessThanOrEqual(320);
    expect(await page.evaluate(() => document.documentElement.scrollWidth), path).toBeLessThanOrEqual(320);
  }
});

test("plays on when the page changes, and closes", async ({ page }) => {
  await page.goto(`/album/${NIGHT_FERRY}`);
  await page.getByRole("button", { name: "Play Lamplight" }).click();
  await expect(page.getByRole("button", { name: "Pause Lamplight" })).toBeVisible();
  await expect(page.locator(".record")).toHaveAttribute("data-turning", "true");
  await page.locator(".player iframe").evaluate((frame) => { (window as any).same = frame; });
  await page.getByRole("link", { name: ARTIST.name }).first().click();
  await expect(page.getByRole("heading", { level: 1 })).toHaveText(ARTIST.name);
  expect(await page.locator(".player iframe").evaluate((frame) => (window as any).same === frame)).toBe(true);
  await page.getByRole("button", { name: "Close the player" }).click();
  await expect(page.locator(".player")).toHaveCount(0);
});

test("leaves by itself 5 seconds after the end of a song", async ({ page }) => {
  await page.goto(`/album/${NIGHT_FERRY}`);
  await page.getByRole("button", { name: "Play Lamplight" }).click();
  await expect(page.locator(".record")).toHaveAttribute("data-turning", "true");
  await page.evaluate(() => (window as any).spotify.end());
  await expect(page.locator(".record")).not.toHaveAttribute("data-turning", "true");
  await page.waitForTimeout(3000);
  await expect(page.locator(".player")).toBeVisible();
  await expect(page.locator(".player")).toHaveCount(0, { timeout: 4000 });
});

test("covers neither the footer nor Spotify's player with our button", async ({ page }) => {
  await page.goto(`/album/${NIGHT_FERRY}`);
  await page.getByRole("button", { name: "Play Lamplight" }).click();
  await expect(page.locator(".player iframe")).toBeVisible();
  await page.waitForTimeout(600); // slides in
  await page.evaluate(() => scrollTo(0, document.body.scrollHeight));
  const box = async (selector: string) => (await page.locator(selector).boundingBox())!;
  const [button, frame, last] = [await box(".shut"), await box(".player iframe"), await box("footer a >> nth=-1")];
  expect(last.y + last.height).toBeLessThanOrEqual(button.y);
  expect(button.y + button.height).toBeLessThanOrEqual(frame.y + 12); // it only touches the round corner
});
