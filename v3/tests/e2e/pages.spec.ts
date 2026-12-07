import {expect, test} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const axe = async (page: import("@playwright/test").Page) =>
  (await new AxeBuilder({page}).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze()).violations.map(v => v.id + ": " + v.nodes.length);

test("pages: about, resume and 404 render with no errors or overflow", async ({page}) => {
  const errors: string[] = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("console", m => { if (m.type() === "error" && !m.text().includes("404")) errors.push(m.text()); });

  await page.goto("/about");
  await expect(page.getByRole("heading", {level: 1, name: "Yadhu Krishna"})).toBeVisible();
  for (const h of ["Interests", "Experience", "Skills", "Certifications", "LeetCode"]) await expect(page.getByRole("heading", {level: 2, name: h})).toBeAttached();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

  await page.goto("/resume");
  await expect(page.getByRole("heading", {level: 1, name: "Yeadhu Krishna P"})).toBeVisible();
  await expect(page.getByRole("button", {name: /print/i})).toBeVisible();
  // No phone number anywhere: no tel: links, no 10-digit runs.
  await expect(page.locator('a[href^="tel:"]')).toHaveCount(0);
  expect(await page.locator("body").innerText()).not.toMatch(/(\+?\d[\s-]?){10,}/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);

  const res = await page.goto("/no-such-page");
  expect(res?.status()).toBe(404);
  await expect(page.getByRole("heading", {level: 1, name: "This page lost its E."})).toBeVisible();
  await page.getByRole("link", {name: /home/i}).first().click();
  await expect(page).toHaveURL(/\/$/, {timeout: 15000});
  expect(errors).toEqual([]);
});

test("pages: reduced motion on phone passes axe", async ({page}) => {
  await page.emulateMedia({reducedMotion: "reduce"});
  await page.setViewportSize({width: 360, height: 780});
  for (const url of ["/about", "/resume", "/no-such-page"]) {
    await page.goto(url);
    expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), url).toBe(true);
    expect(await axe(page), url).toEqual([]);
  }
});

test("seo: robots, sitemap, share image, canonical and person data", async ({page, request}) => {
  expect(await (await request.get("/robots.txt")).text()).toContain("Disallow: /lab");
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const path of ["/about", "/resume", "/work/trueflood"]) expect(sitemap).toContain(path + "</loc>");
  const og = await request.get("/opengraph-image");
  expect(og.headers()["content-type"]).toContain("image/png");
  await page.goto("/about");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", /\/about$/);
  await page.goto("/");
  const ld = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent() ?? "{}");
  expect(ld["@type"]).toBe("Person");
  expect(ld.sameAs).toContain("https://github.com/yaadhuu");
});
