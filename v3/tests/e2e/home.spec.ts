import {expect, test} from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const line = "Computer Science student building machine-learning systems.";

test("home: hero reads engineer at once, chapter plays, E goes back", async ({page}) => {
  const errors: string[] = [];
  page.on("pageerror", e => errors.push(e.message));
  page.on("console", m => { if (m.type() === "error") errors.push(m.text()); });
  await page.goto("/");
  await expect(page.getByRole("heading", {level: 1, name: "Yadhu Krishna"})).toBeVisible();
  await expect(page.locator(".hero-lede p")).toHaveText(line);
  for (const name of ["Work", "Resume", "Contact"]) await expect(page.getByRole("navigation", {name: "Main"}).getByRole("link", {name})).toBeVisible();
  // Opening finishes and KRISHNA ends in place.
  await expect.poll(() => page.evaluate(() => "opening" in document.documentElement.dataset), {timeout: 6000}).toBe(false);
  await expect.poll(() => page.locator(".n2 .ch").first().evaluate(e => e.getBoundingClientRect().top - e.parentElement!.getBoundingClientRect().top)).toBeLessThan(2);
  // TrueFlood: dragging the level past the threshold fires the rule (once the scenes are mounted).
  await expect(page.locator(".home[data-ready]")).toBeAttached({timeout: 15000});
  await page.locator(".tf-range").scrollIntoViewIfNeeded(); await page.waitForTimeout(1200); // let the scrubbed demo settle first
  await page.locator(".tf-range").fill("20");
  await expect(page.locator(".tf-stage")).not.toHaveClass(/is-fired/);
  await page.locator(".tf-range").fill("90");
  await expect(page.locator(".tf-stage")).toHaveClass(/is-fired/);
  await expect(page.locator(".ch-trueflood .counter .sr-only").first()).toHaveText("0.90");
  // Footer: the button puts the E back.
  await page.locator(".put-e").scrollIntoViewIfNeeded();
  await page.locator(".put-e").click();
  await expect(page.locator(".contact")).toHaveClass(/is-solved/);
  await expect(page.locator(".put-e")).toHaveText("The E is back: YEADHU");
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  expect(errors).toEqual([]);
});

test("home: reduced motion is a still page with every fact readable", async ({page}) => {
  await page.emulateMedia({reducedMotion: "reduce"});
  await page.setViewportSize({width: 360, height: 780});
  await page.goto("/");
  await expect(page.locator(".home-gpu")).toBeHidden();
  await expect(page.locator(".statement-band")).toBeVisible();
  await expect(page.locator(".tf-stage")).toHaveClass(/is-fired/);
  for (const facts of await page.locator(".ch-facts").all()) await expect(facts).toHaveClass(/is-counted/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  const result = await new AxeBuilder({page}).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
  expect(result.violations.map(v => v.id + ": " + v.nodes.length)).toEqual([]);
});

test("home: every project chapter is there and its stage can be taken over", async ({page}) => {
  await page.goto("/");
  for (const name of ["Bliss", "TrueFlood", "FedSentry", "StudyMind AI", "Lyra", "Dithering Web"]) await expect(page.getByRole("heading", {level: 3, name})).toBeAttached();
  await expect(page.locator(".home[data-ready]")).toBeAttached({timeout: 15000});
  // Bliss: typing brings a different set of photos forward (simulated, labelled so).
  const input = page.locator(".bl-input");
  await input.scrollIntoViewIfNeeded(); await input.fill("mountains at night");
  await expect(page.locator(".bl-thumb.is-match")).toHaveCount(7);
  await input.fill("");
  await expect(page.locator(".bl-thumb.is-match")).toHaveCount(0);
  // FedSentry: the poison toggle is a real button with a pressed state.
  const poison = page.getByRole("button", {name: "Poison client 3"});
  await poison.scrollIntoViewIfNeeded(); await page.waitForTimeout(1200); // let the scrubbed demo settle first
  const before = await poison.getAttribute("aria-pressed");
  await poison.click();
  await expect(poison).toHaveAttribute("aria-pressed", before === "true" ? "false" : "true");
  // StudyMind: the full answer is available to screen readers whatever the scroll.
  await expect(page.locator(".sm-a .sr-only")).toContainText("reciprocal rank fusion");
});

test("home: more work and so far list real facts and links", async ({page}) => {
  await page.goto("/");
  const rows = page.locator(".more-row");
  await expect(rows).toHaveCount(5);
  for (const name of ["CompParity", "Ozilly", "Multilingual OCR glasses", "PrimeTrade.ai CLI", "DevOS"]) await expect(page.getByRole("heading", {level: 3, name})).toBeAttached();
  await expect(rows.first().getByRole("link", {name: "Live ↗"})).toHaveAttribute("href", "https://comp-parity-main.vercel.app");
  await expect(page.locator(".ledger li")).toHaveCount(6);
  await expect(page.locator(".ledger")).toContainText("Machine Learning Intern at CompileIT");
  await expect(page.locator(".sofar-facts .counter .sr-only").first()).toHaveText("227");
  await expect(page.locator(".certs li")).toHaveCount(5);
});
