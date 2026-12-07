import { expect, test } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("the two impressions keep independent choices across scrolling and rapid input", async ({page, isMobile}) => {
  const errors: string[] = [];
  page.on("pageerror", err => errors.push(err.message));
  page.on("console", msg => { if (msg.type() === "error") errors.push(msg.text()); });
  await page.goto("/foundation");
  const first = page.locator("#letterpress button");
  await expect(first).toBeVisible();
  await expect(first).toHaveText("Show colour");
  await first.focus();
  await page.keyboard.press("Enter");
  await expect(first).toBeFocused();
  await expect(first).toHaveText("Show dither");
  await page.keyboard.press("Space");
  await expect(first).toHaveText("Show colour");
  if (isMobile) await first.tap(); else await first.click();
  await page.getByRole("link", {name:"Small type"}).click();
  await expect(page.locator("#reading button")).toBeInViewport();
  await page.locator("#reading button").click();
  await expect(page.locator("#reading button")).toHaveText("Show colour");
  await page.getByRole("link", {name:"Back to top"}).click();
  await expect(first).toHaveText("Show dither");
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
  expect(errors).toEqual([]);
});

test("reduced motion uses native scrolling and stills at 360px", async ({page}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.setViewportSize({width:360,height:800});
  await page.goto("/foundation");
  await page.locator("#letterpress button").click();
  await expect(page.locator("#letterpress [role=status]")).toHaveText("The loose E, full-colour proof.");
  await expect(page.locator("canvas")).toHaveCount(0);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(360);
  expect(await page.evaluate(() => window.__qa?.stats().scrolling)).toBe("native");
  const result = await new AxeBuilder({page}).withTags(["wcag2a","wcag2aa","wcag21aa","wcag22aa"]).analyze();
  expect(result.violations.map(v => v.id)).toEqual([]);
});

test("a missing WebGL context leaves both image controls usable", async ({page}) => {
  await page.addInitScript(() => {
    HTMLCanvasElement.prototype.getContext = new Proxy(HTMLCanvasElement.prototype.getContext, {
      apply(target, self, args) { return args[0] === "webgl2" ? null : Reflect.apply(target, self, args); },
    });
  });
  await page.goto("/foundation");
  await page.locator("#letterpress button").click();
  await expect(page.locator("#letterpress [data-colour]").first()).toHaveAttribute("data-colour", "true");
  await page.locator("#letterpress button").click();
  await expect(page.locator("#letterpress picture").last()).toHaveCSS("opacity", "1");
  await expect(page.locator("canvas")).toHaveCount(0);
});

test("both proofs and captions are readable without JavaScript", async ({browser}) => {
  const context = await browser.newContext({javaScriptEnabled:false});
  try {
    const page = await context.newPage();
    await page.goto("http://localhost:3100/foundation");
    await expect(page.getByRole("heading", {name:"The loose E"})).toBeVisible();
    await expect(page.getByRole("button")).toHaveCount(0);
    await expect(page.locator("#letterpress picture").last()).toHaveCSS("opacity", "0");
    expect(await page.locator("#letterpress img").first().evaluate(img => (img as HTMLImageElement).naturalWidth)).toBeGreaterThan(0);
  } finally { await context.close(); }
});

test("one shader handles two sources, goes idle, and survives context loss via stills", async ({page}, info) => {
  test.skip(info.project.name !== "desktop-chromium", "Exercise the GPU path on desktop Chromium.");
  await page.goto("/foundation");
  await page.waitForFunction(() => window.__qa?.stats().webgl);
  await page.locator("#letterpress button").click();
  await expect.poll(() => page.evaluate(() => window.__qa!.stats().draws)).toBeGreaterThan(1);
  await expect(page.locator("canvas")).toBeHidden();
  const draws = await page.evaluate(() => window.__qa!.stats().draws);
  await page.waitForTimeout(180);
  expect(await page.evaluate(() => window.__qa!.stats().draws)).toBe(draws);
  await page.locator("#reading button").click();
  await expect(page.locator("#reading canvas")).toHaveCount(1);
  await expect(page.locator("canvas")).toHaveCount(1);
  await page.locator("canvas").evaluate(canvas =>
    (canvas as HTMLCanvasElement).getContext("webgl2")!.getExtension("WEBGL_lose_context")!.loseContext());
  await expect.poll(() => page.evaluate(() => window.__qa!.stats().lost)).toBe(true);
  await expect(page.locator("canvas")).toBeHidden();
  await page.locator("#reading button").click();
  await expect(page.locator("#reading [role=status]")).toHaveText("At reading size, full-colour proof.");
});

