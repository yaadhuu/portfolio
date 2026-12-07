import {expect, test} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import {projects} from "../../lib/work";

test("work: every project page renders its facts, links on, and no overflow", async ({page}) => {
  const errors: string[] = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("console", m => { if (m.type() === "error") errors.push(m.text()); });
  for (const [i, p] of projects.entries()) {
    await page.goto(`/work/${p.slug}`);
    await expect(page.getByRole("heading", {level: 1, name: p.title})).toBeVisible();
    await expect(page.locator(".wp-line")).toHaveText(p.line);
    for (const [h] of p.sections) await expect(page.getByRole("heading", {level: 2, name: h})).toBeAttached();
    await expect(page.locator(".wp-next-title")).toHaveText(projects[(i + 1) % projects.length].title);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  }
  expect((await page.request.get("/work/not-a-project")).status()).toBe(404);
  expect(errors).toEqual([]);
});

test("work: home links to the case study", async ({page}) => {
  await page.goto("/");
  // A pointerdown during the opening skips it and moves the layout under the cursor, so wait for it to end.
  await expect.poll(() => page.evaluate(() => "opening" in document.documentElement.dataset), {timeout: 6000}).toBe(false);
  await expect(page.locator(".home[data-ready]")).toBeAttached({timeout: 15000});
  await page.locator(".hero-index").getByRole("link", {name: "TrueFlood"}).click();
  // Dev server may compile the route on first visit.
  await expect(page).toHaveURL(/\/work\/trueflood$/, {timeout: 15000});
  await expect(page.getByRole("heading", {level: 1, name: "TrueFlood"})).toBeVisible();
});

test("work: reduced motion is still and passes axe", async ({page}) => {
  await page.emulateMedia({reducedMotion: "reduce"});
  await page.setViewportSize({width: 360, height: 780});
  await page.goto("/work/trueflood");
  await expect(page.locator(".ch-facts")).toHaveClass(/is-counted/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  const result = await new AxeBuilder({page}).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
  expect(result.violations.map(v => v.id + ": " + v.nodes.length)).toEqual([]);
});
