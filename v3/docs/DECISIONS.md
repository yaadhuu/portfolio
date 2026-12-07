# M0 setup decisions

The create-next-app scaffold is retained without page design. Next template cacheComponents, partialPrefetching and Turbopack CSS rules are preserved. Turbopack resolves inside v3. Geist's bundled local fonts are setup placeholders. Lenis CSS is imported without adding a scroll engine.

Dependencies requested in codex/1_INSTALL_PROMPT.md are installed for later stages, under their bundled licences. No external images, project content, hooks or copied reference-site code are used. GSAP uses its standard licence rather than an OSI open-source licence. Review current licence terms before publishing. Fonts use SIL OFL. Other requested packages use MIT, with sharp under Apache-2.0.

Development and start scripts use port 3100. Smoke checks cover desktop Chromium, mobile Chromium and mobile WebKit. M1 and all design work require the owner's Astra high confirmation.

## M0B dependency licence inventory
The following installed package metadata supersedes the preliminary licence summary above.
- @base-ui/react 1.9.0 — MIT
- @gsap/react 2.1.2 — SEE LICENSE AT https://gsap.com/standard-license
- @react-three/fiber 9.8.2 — MIT
- class-variance-authority 0.7.1 — Apache-2.0
- clsx 2.1.1 — MIT
- cn 0.5.2 — MIT
- geist 1.9.2 — SIL OPEN FONT LICENSE
- gsap 3.15.1 — Standard 'no charge' license: https://gsap.com/standard-license.
- lenis 1.3.30 — MIT
- lucide-react 1.87.0 — ISC
- motion 14.14.0 — MIT
- next 16.5.0 — MIT
- react 19.3.1 — MIT
- react-dom 19.3.1 — MIT
- shadcn 4.24.0 — MIT
- tailwind-merge 3.7.3 — MIT
- three 0.187.0 — MIT
- tw-animate-css 1.4.0 — MIT
- zustand 5.1.0 — MIT
- @axe-core/playwright 4.14.1 — MPL-2.0
- @playwright/test 1.65.2 — Apache-2.0
- @tailwindcss/turbopack 4.3.3 — MIT
- @types/node 20.19.43 — MIT
- @types/react 19.3.3 — MIT
- @types/react-dom 19.3.0 — MIT
- @types/three 0.187.0 — MIT
- eslint 9.39.5 — MIT
- eslint-config-next 16.5.0 — MIT
- sharp 0.35.6 — Apache-2.0
- tailwindcss 4.3.3 — MIT
- typescript 5.9.3 — Apache-2.0

## M2 foundation

The isolated review route is `/foundation`. Portable font and colour roles live in `components/proof/design.css`. Barlow Condensed Semibold sets the titles. Source Sans 3 sets captions, controls and body text. Both Latin fonts are self-hosted. Added `@fontsource/barlow-condensed@5.3.0` and `@fontsource-variable/source-sans-3@5.3.1` under OFL-1.1. The existing transitive `@types/three@0.187.0` is now a direct development dependency under MIT.

Each impression has a real HTML image, a matching two-colour still and its own button state. One shared Three.js canvas moves into the active image frame for the 320 ms reveal. The canvas scrolls with the document, then yields to the still at the chosen endpoint. This keeps dots anchored to the source without measuring DOM boxes or drawing at rest. The CPU converter and fragment shader share the threshold matrix, ink, paper and cell size in `components/proof/pattern.json`. A narrower source pair keeps the dots distinct at phone sizes.

GSAP drives the reveal and Lenis with one ticker. Coarse pointers and reduced motion use native scrolling. The image switches instantly on reduced motion and after WebGL loss. The development hook `window.__qa.seek(y)` sets the scroll position. Its `stats()` reports draws and scrolling mode. Production exposes neither hook.

The blue letterpress E is an AI-generated illustration made for the foundation test using built-in ImageGen. It depicts a single worn wooden E, inked in ultramarine on pale paper under directional light. The reading sample is original typesetting. Both are fixtures under `public/studies/`. Owner material goes under `public/media/`. The next development startup or build generates its desktop and phone image pairs. See [the media slots](../public/media/README.md).

QA evidence lives in [the M2 review folder](qa/m2/). In Chromium all 960,000 pixels of the opening 1200 × 800 shader frame matched the prepared Plate within one 8-bit channel value. The desktop wheel test moved 330 pixels and the development seek hook landed at 100 pixels. The single-run mobile measurements apply to this isolated route. Full-site and physical-device measurements remain open.

## M3 motion lab (finish, 2026-12-04)

Temporary media follow `codex/DIRECTION.md` section 0: owner demo captures first, then images generated from plan facts by `scripts/temp-art.mjs` (`npm run media:temp`), rendered with the installed Playwright Chromium. No new packages. The lab's WebGL stage binds only after `MoveSheet` reports ready, so it never mutates server HTML before hydration. `scripts/qa-record.mjs` records gate videos with scene timestamps and rAF frame stats.

- 2026-12-04: Owner picked hero still A (Overprint), the recommendation. M4 builds the home hero from A.

## M4 Home slice (2026-12-04)

- **Mono face:** IBM Plex Mono 500 via `@fontsource/ibm-plex-mono` 5.3.0 (OFL-1.1), installed in `v3` only. Replaces Courier New on the home page; the lab still uses Courier New until M7.
- **Root layout:** Geist is no longer imported (DIRECTION section 2 bans it). Title and description are real. `<html>` has `suppressHydrationWarning` because the opening script sets `data-opening` before hydration. The `geist` package is still installed; remove it in M7.
- **Home render order:** the WebGL canvas sits *behind* the page (`z-index:0`, page `z-index:1`, sections transparent). The DOM image under a painted plane goes transparent, so text such as the blue KRISHNA can overprint the portrait. The footer turns ink by tweening `--ground`/`--fg` on the home root, not a footer background, so the sand particles stay visible.
- **Stage (`components/lab/stage.ts`) extensions, shared with the lab:** `data-colour` and `data-pixel` on a `[data-gpu]` element drive its uniforms; sand samples letters marked `data-sand` from their DOM layout (`off` leaves a gap); `invalidate()` is exposed. Scene timelines call it on every scrub tick so planes do not lag their frames.
- **Static first:** server HTML is the end state (name, fired alert, counted facts, footer on ink). Motion sets start states on mount. Phone, reduced motion and no-JS share one static layout (`.home:not(.is-motion)` and the 700px media query).
- **Opening:** an inline script sets `data-opening` once per session (not under reduced motion), with a 2.5s failsafe. `components/home/motion.ts` is imported statically; only three.js loads lazily.
- **TrueFlood chart** is a generated shape labelled "Illustration · shape only, not gauge data". The real USGS 05389500 series needs the owner's go-ahead to download.
- **QA recordings** (`scripts/qa-record.mjs home-desktop|home-phone|home-fast`) launch Chromium with hardware GL (ANGLE D3D11). Headless Chromium otherwise uses SwiftShader, which measures the CPU. M3's frame numbers were taken on SwiftShader.

## M4 rework after owner notes (2026-12-05)

- **No dither anywhere (owner).** Home, temp art and lab moves carry no dither pattern. The shared shader's `uPixel` above 1 is now a focus pull (16-tap spiral blur), not pixel snapping; lab R3 is therefore a blur. `/foundation` still contains the M2 dither Plate engine as an internal test page; remove in M7 unless the owner wants it gone sooner.
- **Colour rules (owner chose "Full colour + palette").** Images are always true colour: no grayscale, duotone, wake or grain. Paper #EEECE6 ground, ink #121212 text, signal blue #233ABB only for the name, the chapter index and focus. A project's ink appears only inside its own chapter or page: a 6% paper tint plus the index, stats and next line. Red #E2361B only for alerts. Written at the top of `app/home.css`.
- **Dithering Web stays in the list** with plain diagrams as temp art.
- **Project pages (owner chose "Own page per project"):** `/work/<slug>` for the six featured projects, from `lib/work.ts` (facts from PORTFOLIO_PLAN section 9 only; gaps are TODO(owner)). Statically prerendered via `generateStaticParams`; `instant = false` because the whole page depends on the slug and the motion mounts once on full content. `HomeShell` takes `scene="work"`, a chapter list and page-level style (the tint sits on the shell root so the GL canvas behind `main` stays visible). Motion in `components/home/work-motion.ts`: title lines rise, cover scales 0.86 to 1 with a focus pull, images open from a clip, facts roll, the next-project line fills with scroll.
- **Internal links use `next/link`** (lint rule `no-html-link-for-pages`).

## M5a Project chapters (2026-12-05)

- **M5 split in two** (MASTER_PROMPT allows it): M5a = the six project chapters on home; M5b = More work and So far.
- **One skeleton, one stage each.** Markup in `components/home/chapters.tsx` reads `lib/work.ts` (the same data as the case-study pages). Each chapter: index, title, stack line, one sentence, stage, up to three rolled facts, team credit, limits, `Case study →` and repo/live links.
- **Stage controllers** in `components/home/stages.ts`: each exposes `set(p)` for its scripted demo (0 to 1). Scroll drives it; typing, the range, or the poison button take over. Controllers call `set(1)` on mount, so reduced motion and no-motion show the finished demo; motion modes reset to 0.
- **Entries** (desktop motion only, one scrubbed timeline per chapter, `+=200%` pin): Bliss focus pull (CSS blur on the stage), TrueFlood water, FedSentry diagonal slice, StudyMind line then open, Lyra scan line, Dithering Web iris. No dither (owner rule), so Dithering Web has no live dither tool: a plain diagram and its code link.
- **Blinds now open on Bliss** (first chapter, inside the work pin, `+=260%`). TrueFlood moved to its own pin.
- **Honesty labels:** Bliss matches are simulated (a stable pick from the typed words) and say so, with a link to the live demo. FedSentry shows no figures. StudyMind is a scripted demo whose answer and source line restate the README's retrieval method. Lyra's spectrogram and notes are made up ("Illustration, not model output").
- **Phone:** no pins; titles rise on entry, demos scrub with the stage, facts roll on entry. Chart, roll and diagram keep a 66svh stage; Bliss, FedSentry and StudyMind flow.

## M5b More work and So far (2026-12-06)

- **More work** (`components/home/more.tsx`, data `more` in `lib/work.ts`): five large-type rows with hairlines that draw in. Desktop with a mouse: the row's image follows the pointer (lerp 0.12, skewX from pointer speed, clamped ±6°) and the name rolls on hover (shared `RollLabel`). Phone: the image sits inline. No links where the plan has none (OCR glasses) or the repo is unconfirmed (PrimeTrade); those rows show TODO(owner).
- **So far:** a ledger (education, both internships, Null Chapter, the Hack Day 1st place, GirlScript as TODO), statements scrub word by word (R8). LeetCode numbers roll (227 solved, 42-day streak, 177 active days, snapshot 2026-12-04). Certifications as a plain list; verification links TODO(owner).
- Chapter index now ends `04 / More work`, `05 / So far`, `06 / Contact`.

## M6 Pages (2026-12-06)

- **Page transition (R14) uses React 19 `<ViewTransition>`** with Next 16 `Link`, no extra package. A project's title and stage/cover carry shared names (`title-<slug>`, `cover-<slug>`, `share="morph"`), so the home chapter, the case-study page and the "Next project" link morph into each other (1 s, blur at mid-flight). Every other navigation: the new page wipes up over the old one (`clip-path`, 0.6 s). We did not build a separate ink panel; the new page itself is the wipe. Browser back does not animate (React only runs view transitions for its own navigations). Reduced motion turns all of it off. CSS at the end of `app/globals.css`.
- **`scene="page"`** on `HomeShell` for about, resume and 404: headings rise (`data-rise`), the about note scrubs word by word (`data-scrub`). Motion in `mountPage` (`components/home/work-motion.ts`); nothing moves under reduced motion. Styles in `app/pages.css`.
- **About** reads `lib/home-content.ts` only: line, statement, education, ledger, skills, certifications, LeetCode snapshot. Interests and a personal note are TODO(owner).
- **Resume is HTML** with a print stylesheet (A4, two pages, links print their URL, nav and buttons hidden, the rise mask is turned off in print). Name as on documents: "Yeadhu Krishna P". No phone number, no PDF in `public/` (owner rule); a print copy for review is in `docs/qa/m6/resume-print.pdf` only. Experience lists the three confirmed roles; GirlScript stays off until confirmed.
- **404** ("This page lost its E."): the E of YEADHU falls out once (CSS), still under reduced motion; links home.

## GSSoC row (2026-12-06, owner)

- The owner confirmed GirlScript Summer of Code. The So far ledger, About and the resume now list "Open source contributor, GirlScript Summer of Code (GSSoC)", May–Oct 2025, in general words (no project names or PR counts, since none were given). The resume Experience now has four rows.
