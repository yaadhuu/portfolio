// Records the motion lab for a gate. Needs the dev server on 3100.
// node scripts/qa-record.mjs <desktop|phone|fast|home-desktop|home-phone|home-fast> <outDir>
// Writes <mode>.webm and <mode>-timing.json (scene timestamps and rAF frame stats).
import {chromium} from "@playwright/test";
import {mkdir, rename} from "node:fs/promises";
import path from "node:path";

const [mode = "desktop", outDir = "docs/qa/m3"] = process.argv.slice(2);
const home = mode.startsWith("home"), kind = mode.replace("home-", "");
const phone = kind === "phone";
const size = phone ? {width: 390, height: 844} : {width: 1440, height: 900};
const tmp = path.join(outDir, "_video");
await mkdir(tmp, {recursive: true});

// Hardware GL (ANGLE D3D11); headless default is SwiftShader, which measures the CPU, not the GPU.
const browser = await chromium.launch({args: ["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"]});
const context = await browser.newContext({viewport: size, isMobile: phone, hasTouch: phone, deviceScaleFactor: phone ? 2 : 1, recordVideo: {dir: tmp, size}});
const page = await context.newPage();
const errors = [];
page.on("pageerror", e => errors.push(e.message));
page.on("console", m => m.type() === "error" && errors.push(m.text()));
const t0 = Date.now(), log = [];
let labFrames = null;
const mark = scene => log.push({scene, seconds: +((Date.now() - t0) / 1000).toFixed(2)});
const wait = ms => page.waitForTimeout(ms);

await page.addInitScript(() => {
  // Frame-time probe: every rAF interval in ms.
  window.__frames = [];
  let last = performance.now();
  const loop = now => { window.__frames.push(now - last); last = now; requestAnimationFrame(loop); };
  requestAnimationFrame(loop);
});
await page.goto("http://localhost:3100/" + (home ? "" : "lab"), {waitUntil: "networkidle"});
await page.evaluate(() => document.fonts.ready);
await wait(home ? 2600 : 1200);

const top = id => page.evaluate(id => document.getElementById(id).getBoundingClientRect().top + scrollY, id);
// Scroll to y at a steady pace. Desktop uses wheel (Lenis); phone scrolls natively.
async function travel(y, step = phone ? 14 : 90, pause = 16) {
  for (let i = 0; i < 400; i++) {
    const now = await page.evaluate(() => scrollY);
    const left = y - now;
    if (Math.abs(left) < step) break;
    if (phone) await page.evaluate(d => scrollBy(0, d), Math.sign(left) * step);
    else await page.mouse.wheel(0, Math.sign(left) * step);
    await wait(pause);
  }
  await wait(500);
}
async function sweep(sel, rows = 3) {
  const box = await page.locator(sel).boundingBox();
  if (!box) return;
  for (let r = 0; r < rows; r++) for (let i = 0; i <= 24; i++) {
    const x = box.x + box.width * (r % 2 ? 1 - i / 24 : i / 24), y = box.y + box.height * (.25 + r * .25);
    await page.mouse.move(x, y); await wait(22);
  }
}

const ink = async (sel, rows = 2) => { if (!phone) await sweep(sel, rows); };
if (home && kind !== "fast") {
  // The opening has played above. Wake the portrait, then scroll the page at a steady pace.
  mark("hero"); await ink(".hero-photo", 2);
  const end = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  const stops = await page.evaluate(() => ["interests", "work", "trueflood", "contact"].map(id => [id, document.getElementById(id).getBoundingClientRect().top + scrollY]));
  for (const [id, y] of stops) {
    await travel(Math.min(end, y - (id === "trueflood" ? 0 : 10)), phone ? 12 : 45, 24);
    mark(id);
    if (phone && id === "interests") { await page.locator(".interests-track").evaluate(t => t.scrollBy({left: t.clientWidth * .86, behavior: "smooth"})); await wait(900); await page.locator(".interests-track").evaluate(t => t.scrollBy({left: t.clientWidth * .86, behavior: "smooth"})); await wait(900); }
  }
  await travel(end, phone ? 12 : 45, 24); mark("footer");
  if (phone) { await page.locator(".put-e").tap(); }
  else { await ink(".sand", 2); const e = await page.locator(".lost-e").boundingBox(), g = await page.locator(".sand-gap").boundingBox();
    await page.mouse.move(e.x + e.width / 2, e.y + e.height / 2); await page.mouse.down();
    for (let k = 1; k <= 30; k++) { await page.mouse.move(e.x + e.width / 2 + (g.x + g.width / 2 - e.x - e.width / 2) * k / 30, e.y + e.height / 2 + (g.y + g.height / 2 - e.y - e.height / 2) * k / 30); await wait(20); }
    await page.mouse.up(); }
  mark("E back"); await wait(2200);
  labFrames = await page.evaluate(() => window.__frames.slice(5));
  mark("back up"); await travel(0, phone ? 24 : 90, 16); await wait(1000);
} else if (kind === "fast") {
  mark("fast down");
  const end = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  for (let y = 0; y < end; y += 700) { await page.mouse.wheel(0, 700); await wait(home ? 60 : 16); }
  await wait(1500); mark("fast up");
  for (let y = end; y > 0; y -= 700) { await page.mouse.wheel(0, -700); await wait(home ? 60 : 16); }
  await wait(1500); mark("rest");
} else {
  for (let i = 1; i <= 14; i++) {
    mark("R" + i);
    await travel((await top("r" + i)) - (phone ? 70 : 80));
    if (i === 3 || i === 5 || i === 7 || i === 8 || i === 11) await travel((await top("r" + i)) + (phone ? 420 : 700));
    if (!phone && i === 4) await sweep("#r4 .wake");
    if (!phone && i === 9) await sweep(".trail-list", 2);
    if (!phone && i === 12) await sweep(".sand-page", 2);
    if (phone && i === 4) await page.locator("#r4 .wake-toggle").tap();
    if (i === 13) {
      const f = await page.locator(".drag-field").boundingBox();
      if (!phone) { await page.mouse.move(f.x + f.width * .6, f.y + f.height * .5); await page.mouse.down();
        for (let k = 0; k < 20; k++) { await page.mouse.move(f.x + f.width * (.6 - k * .02), f.y + f.height * (.5 - k * .01)); await wait(16); }
        await page.mouse.up(); await wait(1200); }
      else { await page.locator(".drag-field").focus(); for (let k = 0; k < 4; k++) { await page.keyboard.press("ArrowRight"); await wait(150); } }
    }
    await wait(phone ? 600 : 800);
  }
  labFrames = await page.evaluate(() => window.__frames.slice(5));
  mark("R14 open"); await page.locator("[data-lift-link]").first().click(); await wait(2200);
  mark("R14 back"); await page.goBack(); await wait(2200);
  mark("stills"); await page.goto("http://localhost:3100/lab/compositions", {waitUntil: "networkidle"}); await wait(800);
  for (const id of ["option-A", "option-B", "option-C"]) { await travel((await top(id)) - 20); await wait(1400); }
}

// Stats cover the /lab scroll (the probe restarts on navigation).
const frames = labFrames ?? await page.evaluate(() => window.__frames.slice(5));
const sorted = [...frames].sort((a, b) => a - b);
const stats = {count: frames.length, meanFps: +(1000 / (frames.reduce((a, b) => a + b, 0) / frames.length)).toFixed(1),
  p95FrameMs: +sorted[Math.floor(sorted.length * .95)].toFixed(1), framesOver50ms: frames.filter(f => f > 50).length,
  note: "Headless Chromium on the dev machine (dev build), while recording video, hardware GL (ANGLE D3D11, AMD Radeon integrated). Not a physical-device measurement."};
const video = page.video();
await context.close(); await browser.close();
await rename(await video.path(), path.join(outDir, kind + ".webm"));
const {writeFile, rm} = await import("node:fs/promises");
await rm(tmp, {recursive: true, force: true});
await writeFile(path.join(outDir, kind + "-timing.json"), JSON.stringify({viewport: size, log, frames: stats, errors}, null, 2));
console.log(mode, JSON.stringify(stats), "errors", errors.length);
