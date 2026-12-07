# Progress

**M6 Pages finished on 2026-12-06. Approved 2026-12-06.**

## M6 Pages

- Page transition: from home (hero index or a chapter's `Case study →`) to a project page, the title and picture move into place; any other link wipes the new page up. Browser back does not animate.
- New pages: [About](http://localhost:3100/about), [Resume](http://localhost:3100/resume) (print button, prints on 2 A4 pages), [404](http://localhost:3100/nope).
- Code: `app/about/page.tsx`, `app/resume/page.tsx`, `app/not-found.tsx`, `app/pages.css`, `mountPage` in `components/home/work-motion.ts`, transition CSS at the end of `app/globals.css`.
- Checks 2026-12-06: typecheck pass, lint pass, build pass (all pages prerendered, including the six project pages). E2E full run: 48 passed, 2 skipped, 1 failed (home hero test on iPhone WebKit: the range was filled while the scrubbed demo was still settling). Fixed the test the same way as the M5 poison test; the hero test then passed 12 of 12 (4 runs on each browser). New tests: about/resume/404 content, no phone number on the resume, 404 status and home link, axe on all three at phone size with reduced motion.
- Transition check (dev, headless Chromium): the `title-lyra` and `cover-lyra` groups animate, no errors. Not timed for frame rate.
- Look at: `v3/docs/qa/m6/` (desktop and phone stills of each page, `vt-*.png` frames of the home to Lyra transition, `resume-print.pdf`).
- Weak spots: back button has no transition; about has TODO interests and note; resume has no year for the Hack Day; the case studies still lack "What I'd do next" and a year (need owner input).

---

**M5b More work and So far finished on 2026-12-06. Approved 2026-12-06.**

## M5b More work and So far

- [More work](http://localhost:3100/#more): CompParity, Ozilly, Multilingual OCR glasses, PrimeTrade.ai CLI, DevOS. Hover a row on desktop: its image follows the pointer and leans with its speed; the name rolls. [So far](http://localhost:3100/#so-far): ledger lit word by word, LeetCode numbers, certifications.
- Code: `components/home/more.tsx`; data in `lib/work.ts` (`more`) and `lib/home-content.ts` (`sofar`, `leetcode`, `certifications`); motion in `components/home/motion.ts`.
- Checks 2026-12-06: typecheck pass, lint pass, build pass. E2E full run: 43 passed, 2 skipped, 0 failed. New test: five rows, CompParity live link, six ledger rows, LeetCode 227, five certifications.
- Numbers (dev build, headless Chromium, hardware GL, while recording; not a device): desktop 55.6 fps mean, p95 16.8 ms, 28 frames over 50 ms; phone 58.5 fps, 10 over 50 ms; fast 50.6 fps, p95 33.3 ms, 18 over 50 ms. The recording does not hover the More work list.
- Look at: `v3/docs/qa/m5b/desktop.webm`, `phone.webm`, `fast.webm`; stills `desktop-more-hover.png`, `desktop-sofar*.png`, `phone-*.png`, `reduced-sofar.png`.
- Weak spots: the hover image covers part of the row text while it follows the pointer; certifications turn grey for a moment as the footer scrubs to ink; the Hack Day honour has no date; More work images are temporary diagrams.

---

**M5a Project chapters finished on 2026-12-05. Approved 2026-12-06.**

## M5a Project chapters

- [Home](http://localhost:3100/#work): blinds open on Bliss, then TrueFlood, FedSentry, StudyMind AI, Lyra and Dithering Web, each pinned with its own entry and one thing to do. Bliss: type to bring photos forward (simulated, labelled). TrueFlood: drag the river level. FedSentry: poison client 3 and watch it get left out. StudyMind: answer types in, source line highlights, a thread joins citation and page. Lyra: spectrogram turns into piano roll. Dithering Web: plain diagram and code link.
- Code: `components/home/chapters.tsx`, `components/home/stages.ts`, chapter timeline in `components/home/motion.ts`, styles in `app/home.css`.
- Checks 2026-12-05: typecheck pass, lint pass, build pass. E2E full run: 40 passed, 2 skipped, 0 failed (desktop Chromium, Pixel Chromium, iPhone WebKit). New test: all six chapters present, Bliss search, poison toggle, StudyMind answer readable by screen readers; reduced motion checks every chapter's facts.
- Numbers (dev build, headless Chromium, hardware GL, while recording; not a device): desktop 54.0 fps mean, p95 16.8 ms, 31 frames over 50 ms; phone 56.4 fps, 14 over 50 ms; fast 47.4 fps, p95 33.3 ms, 27 over 50 ms. Without video, per chapter: FedSentry and Lyra 60 fps with no long frames; Bliss, TrueFlood, StudyMind and Dithering Web each have 3 or 4 one-off frames of 100 to 417 ms when an entry clip starts or an image decodes.
- Look at: `v3/docs/qa/m5/desktop.webm`, `phone.webm`, `fast.webm`; stills `desktop-*-mid/end.png`, `phone-*.png`, `reduced-*.png`.
- Weak spots: the one-off long frames above; no chapter exit move (cover shrink, R5); Bliss photos are not arranged by colour or meaning; Lyra has no PLAY sound; the page is now long (about 13 screens of pins).

---

**M4 Home slice reworked on 2026-12-05 after the owner's notes (no dither, full colour + palette, a page per project). Approved 2026-12-05.**

## M4 rework (2026-12-05)

- No dither anywhere on home or in temp art; the focus pull is a blur. Images are full colour; grain, grayscale and the ink wake are gone. Colour rules are written at the top of `v3/app/home.css`.
- New [project pages](http://localhost:3100/work/trueflood): `/work/bliss`, `trueflood`, `fedsentry`, `studymind`, `lyra`, `dithering`. Each has what it does, how it works, results where known, team, stack, links, limits and open TODO(owner). Home links to them from the hero index and the TrueFlood chapter ("Case study").
- Checks 2026-12-05: typecheck pass, lint pass, build pass (all six project pages static). E2E full run: 36 passed, 2 skipped, 1 failed (desktop nav test, then fixed: it clicked during the opening). Repeat run of the new work tests: 26 passed, 1 failed on iPhone WebKit (reduced-motion axe test), which passes 3 of 3 on its own. Same WebKit pattern as before.
- Numbers (dev build, headless Chromium, hardware GL, while recording; not a device): desktop 57.7 fps mean, p95 16.8 ms, 12 frames over 50 ms; phone 58.3 fps, 6 over 50 ms; fast 50.6 fps, 12 over 50 ms. No page errors.
- Look at: `v3/docs/qa/m4/desktop.webm`, `phone.webm`, `fast.webm`; stills `desktop-*`, `phone-*`, `reduced-*`, `work-*.png`.
- Weak spots: the footer YADHU is drawn as particles, which may still read as dotty; the home work section only shows TrueFlood (other chapters come in M5); a tap during the opening skips it and shifts the layout under the finger; `/foundation` still has the M2 dither engine.

## M4 Home slice, first pass (2026-12-04; the rework above replaces the wake, colour develop and coarse pixels)

- [Home](http://localhost:3100/): Scene 0 opening (once per session: grid draws, YEADHU rises, the E falls, letters close to YADHU, KRISHNA rises, portrait resolves). Scene 1 hero A (pinned 160vh: ink wake on the portrait, name parts, portrait clip-expands to full screen and develops colour, statement scrubs in word by word, portrait shrinks away). Scene 2 interests (pinned sideways row, coarse pixels with scroll speed, centre frame in colour). Scene 3 blinds open on Scene 5 TrueFlood (water rises and drains, title rises, chart draws, the alert rule fires at the threshold, facts roll; "Try it" slider). Scene 12 footer (paper to ink, YADHU in particles with a gap, drag the lost E back or press "Put the E back", flash, "Engineering is art." rises; copy email, links, Kerala time, back to top).
- Phone: no pins; stacked name, swipe row with snap, scroll-scrubbed chart, touch scatter, button for the E. Reduced motion and no-JS: one still layout, colour images, fired chart, counted facts.
- Code: `app/page.tsx`, `app/home.css`, `components/home/{shell,motion,contact,counter}`, copy in `lib/home-content.ts`. Stage extended (see DECISIONS, M4).
- Look at: `v3/docs/qa/m4/desktop.webm`, `phone.webm`, `fast.webm` (+ `-timing.json` scene timestamps), stills `desktop-*.png`, `phone-*.png`, `reduced-*.png`.
- Checks 2026-12-04: typecheck pass, lint pass, build pass. E2E full run: 26 passed, 2 skipped, 1 failed and 1 flaky, all on iPhone WebKit (lab reduced motion; foundation impressions). Every WebKit test passes when run on its own; durations were 2 to 3 times longer in the full run. Reruns against the existing dev server on 3100 through a temporary config. New `tests/e2e/home.spec.ts` (hero, opening, chart rule, E, no overflow at 360, axe WCAG 2.2 AA on reduced motion: clean).
- Numbers (dev build, headless Chromium, hardware GL ANGLE D3D11 on an AMD Radeon integrated GPU, while recording; not a device): desktop mean 54.1 fps, p95 16.8 ms, 19 frames over 50 ms; phone 55.9 fps, p95 16.8 ms; fast 47.2 fps, p95 16.8 ms. Without video: hero 51, interests 58, TrueFlood 54, footer 60 fps. LCP 0.6 to 1.1 s desktop and 0.4 to 0.6 s phone, CLS 0.008 to 0.01 desktop (the opening's gap close) and 0 phone, dev build, unthrottled. Initial JS for `/` 232 KB gzip (717 KB raw, production build); three.js loads after.
- M3 frame numbers were measured on SwiftShader (software GL) and are not comparable.

### Weak spots
- One-off long frames when a scene first paints: the alert first un-firing (~0.4 s), the hero pin's first scroll, the chart's first appearance. Not yet profiled on a production build.
- The opening only starts after fonts load: in `desktop.webm` the page shows only the lede for about 1.5 s (includes dev compile).
- Hero exit shrinks the portrait to a centred frame and fades it; it does not land in the first interest frame. Interests have no velocity bend (R6) and captions do not type in. The last interest frame does not expand into the ink panel.
- Scene 3 reveals TrueFlood, not Bliss (Bliss arrives in M5). No chapter exit move yet.
- The lost E is a DOM letter, not particles. The name letters are not coloured by the wake.
- The chart is an illustration. `/about` and `/resume` links 404 until M6.

### Open TODO(owner)
- OK to download the real USGS 05389500 series for the TrueFlood chart?
- Bliss demo photos: source and permission. Portrait, interests, FedSentry figures and repo, PrimeTrade repo, OCR-glasses own part, Dithering Web URL, GirlScript (unchanged from M3).

---

**M3 Motion lab finished on 2026-12-04 (Claude Code took over from Astra). Owner picked hero A (Overprint) on 2026-12-04.**

## M3 Motion lab

- [Motion lab](http://localhost:3100/lab): R1 to R14, each alone with its name, tokens and one-line instruction. [Hero stills](http://localhost:3100/lab/compositions). [Page-lift target](http://localhost:3100/lab/print).
- **Temp images replaced (DIRECTION section 0).** Every art-supply, paintbrush, vinyl and printing-press photo is gone. No stock photos remain and nothing was downloaded from a photo library. Now: captures of the owner's live Bliss and CompParity demos; 48 Bliss thumbnails taken from the photos shown on the Bliss demo landing page; generated diagrams and charts for TrueFlood, FedSentry, StudyMind AI, Lyra, Dithering Web, Ozilly, PrimeTrade CLI, DevOS and the OCR glasses, built only from plan section 9 facts and labelled ILLUSTRATION or SCRIPTED DEMO; neutral dither fields for the five interests; a dither field marked TODO(owner) for the portrait. Regenerate with `npm run media:temp` (`v3/scripts/temp-art.mjs`). Credits: `v3/public/media/_temp/CREDITS.md`.
- **Lab copy** no longer talks about prints, ink, workshops or contact sheets. Moves now run on project images (R2 TrueFlood, R3 Bliss, R5 Lyra, R6 FedSentry, R9 the five More-work projects, R11 StudyMind, R13 Bliss photos, R14 TrueFlood diagram). On phones the generated diagrams keep their 16:10 frame instead of a tall crop.
- **Fixed:** WebKit hydration mismatch. The GPU stage marked `data-painted` on server HTML before React hydrated it. It now binds only after the sheet reports ready (`components/lab/shell.tsx`).
- **Hero stills redone** with "Computer Science student building machine-learning systems." directly under the name, then the mono fact line, then the work index; "Engineering is art." is the small tagline. A Overprint, B Outer margin, C Index. Desktop and phone versions. **Owner picked A** (the recommendation).
- Recordings: `v3/docs/qa/m3/desktop.webm` (1440), `phone.webm` (390), `fast.webm`, each with a `-timing.json` (scene timestamps, frame stats). Script: `v3/scripts/qa-record.mjs`. Stills: `hero-A/B/C.png` and `-phone.png`. Phone move sheet: `phone-moves.jpg`.
- Checks 2026-12-04: typecheck pass, lint pass, build pass, e2e 22 passed / 2 skipped (desktop Chromium, Pixel Chromium, iPhone WebKit; skips are the desktop-only GPU-loss test on mobile). E2E ran against the existing dev server on 3100 through a temporary config, because `playwright.config.ts` refuses to reuse a running server.
- Frame stats (headless Chromium, dev build, while recording video; not a device): desktop lab scroll mean 41.7 fps, p95 33.4 ms, 15 frames over 50 ms; phone 60 fps, p95 16.7 ms; fast scroll mean 30.1 fps, p95 50 ms, 13 frames over 50 ms. LCP, CLS and JS size not measured in M3.

### Open TODO(owner)
- Where the Bliss demo photos come from, and whether they may be shown (they are the 48 R13 / Bliss-field thumbnails).
- Portrait, interests (3 to 5 with a line each), event photo for the 1st place, FedSentry figures and repo, PrimeTrade repo, OCR-glasses own part, Dithering Web public URL, GirlScript.

### Weak spots carried into M4
- Desktop frame time under recording is not good enough to call smooth; profile R3 and R7 on a production build first.
- Diagram labels are too small to read on phones. Fine for temp art, not for final.
- The mono face is still Courier New; DIRECTION asks for a proper mono. Decide in M4.
- R11 draws its thread across a diagram that has its own boxes; in the StudyMind chapter it should end on a real source line.

## M2 Foundation

- [Open the isolated test sheet](http://localhost:3100/foundation). It exercises the reusable type and colour system, per-image Plate/Proof controls, one on-demand Three.js renderer, GSAP and desktop Lenis. Touch scrolling is native. The two studies are original fixtures. Further detail and new dependency licences are in [DECISIONS](../v3/docs/DECISIONS.md).
- [Desktop Plate](../v3/docs/qa/m2/desktop.png), [desktop Proof](../v3/docs/qa/m2/proof.png), [phone](../v3/docs/qa/m2/mobile.png) and [interaction recording](../v3/docs/qa/m2/reveal.webm).
- Typecheck, lint and production build passed. E2E finished with 16 passing checks. Two duplicate mobile runs of the desktop-specific GPU loss test were skipped. Covered keyboard and touch, viewport overflow at 360px, independent state through scroll, forced context loss, blocked WebGL, no JavaScript, reduced motion, idle draws and automated accessibility checks.
- First-frame pixel comparison matched the prepared Plate at 960,000 of 960,000 pixels within one channel value. Throttled production Chromium, 390px, one cold load per mode: LCP 1.364s enhanced and 0.728s reduced motion, CLS 0 in both. [Conditions and raw measurements](../v3/docs/qa/m2/mobile-metrics.json). Physical-device frame rate remains unmeasured.
- Media check reports 37 pending owner slots or groups. No owner assets are needed for M3 compositions. The small-type specimen still loses fine strokes in Plate at phone size. Technical case studies should open in Proof as specified in M1. Port 3100 was returned to development mode and the foundation route responded HTTP 200.

## M1 Direction

- [Direction and owner material](M1_DIRECTION.md) and [original review still](../v3/docs/qa/m1/plate-proof.png). The extra E connects the opening to the footer. Visitors can reveal a colour Proof from a dithered Plate of the same project image. Interaction, fallback states, content hierarchy and implementation risks are specified.
- M1 produced a direction document and a generated material study. No application code, dependencies or fonts added. No M1 video. The study has small alignment differences between panels and does not demonstrate the planned shader.
- Scaffold checks rerun on 2026-12-04. Typecheck, lint and production build passed. E2E passed on desktop Chromium, Pixel Chromium and iPhone WebKit (3 tests, 12.3 seconds). The restored v3 dev server returned HTTP 200 at http://localhost:3100/.
- Open for M2 after approval. Test dot stability and legibility on a text-heavy image, persistent state, native scrolling, reduced motion, context loss, idle rendering and small-screen performance. M3 hero selection remains a separate gate. Owner media and outstanding content facts are listed in the direction and brief. No media is required to begin M2.

## Verified
- Six MengTo skills installed by fetching only their pinned upstream folders. All downloaded blobs verified. Lock entries use the skills CLI folder hash. See M0B_SKILLS.md for the static review inventory and findings.
- Removed the default shadcn button. React Bits registry configuration remains available.
- Recorded installed direct dependency versions and licence metadata in v3/docs/DECISIONS.md.
- M0B checks passed: typecheck, lint, production build, and all three e2e smoke tests (11.4 seconds).
- Default Next scaffold at http://localhost:3100. Screenshot from M0A: v3/docs/qa/m0/home.png. No portfolio pages or design work during setup.

## Open decisions
Home Codex config merge and global CLI update are separate opt-in actions per master prompt. The local configuration override validated successfully. Use CONFIG_PROPOSAL.md for the exact proposal. Existing Playwright CLI is functional. Optional 21st.dev setup skipped (no key). M0A previously disclosed the Impeccable engine in the user profile; the binary remains unused. Prior setup evidence: M0_SETUP_REPORT.md. M0B outside-v3 changes were the six requested project skills, skills-lock.json and setup records under codex/. Restart Codex to discover all new project skills.
