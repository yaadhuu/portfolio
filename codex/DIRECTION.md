# DIRECTION: the director's book

**Fixed by the owner.** This replaces `SHOW_DIRECTION.md` and wins over `M1_DIRECTION.md` and plan section 4 wherever they differ. Plan sections 5 to 9 (contents, media slots, quality floor, technical ground, content bible and privacy) still apply in full. Section 0 is the owner's latest correction and wins over every other section.

Read it as a shot list. Every scene below gives the layout at rest, what happens at each point of the scroll, what the pointer does, the phone version, the reduced-motion version and the temporary media. Where a number is given, use it as the starting value, then tune by eye and say what you changed at the gate. Where nothing is given, you decide.

---

## 0. Owner correction, 2026-12-04 evening (wins over everything below)

**I am a Computer Science student who builds machine-learning and software systems, not an art student.** In the first five seconds a recruiter must read "engineer". The craft, motion and print feel stay; the content, imagery and words are about engineering.

- **Hero:** directly under the name, a plain line: "Computer Science student building machine-learning systems." Then the mono fact line. "Engineering is art." stays, but as the smaller tagline.
- **Temp images:** replace every art-supply, paintbrush, paint, printing-press, vinyl and craft-workshop photo. Use, in this order: (1) screenshots of my own live projects and images from my own repos; (2) visuals generated from real project facts (the TrueFlood river-level chart, a Lyra spectrogram, the StudyMind retrieval pipeline, the FedSentry client-to-aggregator flow), labelled as illustrations; (3) licensed photos whose subject matches the project: a river or flood gauge for TrueFlood, a microcontroller or sensor board for TrueFlood's hardware side, piano keys for Lyra, book or PDF pages for StudyMind, network hardware for FedSentry, a large photo collection or contact sheet for Bliss, pay slips or charts for CompParity, a cinema or film projector for Ozilly (no real film posters), a pair of glasses or printed multilingual text for the OCR glasses, a trading screen without readable brands for PrimeTrade, a notebook and task board for DevOS. No hacker clichés: no hoodies, green code rain, glowing keyboards, robots or AI brains.
- **Interests:** still `TODO(owner)`. Their temp images must be neutral and must not suggest art hobbies.
- **Copy:** technical and specific. Prefer real numbers and named methods over mood words. Print words ("plate", "proof", "contact print", "workbench") may appear in code names and the lab, not as headings on the home page.
- **Order of what matters:** projects first, then experience and proof (internships, 1st place, LeetCode, certifications), then interests.

## 1. The idea

**RESOLVE. "Engineering is art."**

An engineer takes something rough and resolves it until it is clear. The site does the same thing to every image and every headline: things arrive rough (ink, grain, blur, blinds, coarse pixels, a sketch line) and **resolve** into full colour and sharp type as you scroll, hover or touch.

That one verb holds the whole site together, so each section can use a **different** reveal technique and still feel like one designer made it. Variety lives in the techniques; unity lives in the grid, type, colour, timing and the verb.

**Dither is optional now.** It is one technique among several, used where it looks best (the Dithering Web chapter, and anywhere else you can prove it renders cleanly). Do not spend time fixing the M2 Plate engine unless a scene below uses it. If you do use dither, draw it at device pixels, never resampled, and check zoomed crops at 1440 and 390 wide at DPR 1 and 3.

What a visitor should feel: a quiet, expensive printed object that wakes up under their hand. If a recording looks like a tidy document with buttons, it has failed. If it looks like a demo reel of effects, it has also failed.

---

## 2. Art direction

### Look
- **Paper and ink.** Warm paper ground `#EEECE6`, ink `#121212`. One signal blue `#233ABB` (kept from M1). Red `#E2361B` only for alerts in TrueFlood. Footer and case-study night mode invert to ink ground.
- **Chapter inks.** Each featured project tints the paper by about 6% of its ink and uses that ink for one element only: Bliss `#233ABB`, TrueFlood `#0E7C86`, FedSentry `#3A3A3A`, StudyMind `#E8C93A`, Lyra `#7A3B69`, Dithering Web pure black and white. Adjust for AA contrast.
- **Grain.** A fixed, very fine film grain over everything (about 3% opacity, animated at 12 fps, off for reduced motion). It is what makes flat colour look printed.
- **Images.** At rest an image is ink duotone with grain. Resolved, it is full colour. The resolve is always caused by the visitor (scroll, hover, touch, drag), never by a timer alone.

### Type
- Three faces at most: a condensed or tight grotesk for display at huge sizes, a calm text face, a mono for labels and data. You may keep the M1 pair and add a mono. Do not use Inter, Geist, Space Grotesk, Instrument Serif or any font that is the default of a popular template.
- Display sizes are big: the hero name spans the full width (about 22vw), chapter titles about 12vw desktop and 18vw phone.
- Labels in mono, uppercase, 11 to 12px, letter-spacing 0.06em: chapter index (`03 / WORK`), years, stack, "ILLUSTRATION", "TEMP".
- Text never moves while it is being read. It moves in, then holds.

### Grid
- Desktop 12 columns, margins 2.5vw, gutter 1.25vw. Phone 4 columns, 20px margins.
- Hairline rules (1px ink at 12%) mark the grid in a few places: the opening, the index list and the footer. They draw in, they never decorate.
- Every screen has one focal point. Count them in your screenshots.

### Global furniture
- **Nav:** name mark top left, `Work · About · Resume · Contact` top right. Hides on scroll down after 120px, returns on scroll up (0.45s, `expo.out`). Link hover: the word rolls up and is replaced by itself (characters, stagger 0.02s).
- **Chapter index:** mono, top left under the mark, `01 / INTRO`, `02 / INTERESTS`, `03 / WORK`… The number rolls like a mechanical counter when the chapter changes.
- **Cursor:** keep the system cursor. Add a small label pill that follows the pointer (lerp 0.15) only over things that need a verb: `DRAG`, `VIEW`, `PLAY`, `TRY`. No cursor dots, no blend-mode blobs.
- **Contextual sound:** none, except Lyra's play button.

---

## 3. The motion system

### Clock and tools
One clock: Lenis ticked from `gsap.ticker`, `autoRaf` off, ScrollTrigger updated on Lenis scroll. Touch keeps native scrolling. One persistent WebGL canvas (R3F or plain three, your call) fixed behind the DOM, with planes that mirror DOM images by measuring their bounds. Render on demand when nothing moves. DPR capped at 2 desktop, 1.5 phone.

### Timing tokens
| Token | Value | Use |
|---|---|---|
| `ease.in-out` | `power3.inOut` | things that move from A to B |
| `ease.out` | `expo.out` (or `0.16, 1, 0.3, 1`) | entrances, reveals |
| `ease.snap` | `power4.out` | UI responses |
| `dur.micro` | 0.25s | hovers, pills |
| `dur.ui` | 0.45s | nav, buttons, menus |
| `dur.reveal` | 0.9s | text and image reveals |
| `dur.scene` | 1.2s | opening, page transitions |
| `stagger.lines` | 0.08s | lines of a heading |
| `stagger.chars` | 0.025s | characters of short words |
| scrub smoothing | `scrub: 0.6` in pinned scenes | |

Only animate transform, opacity, clip-path and shader uniforms. Drive shader uniforms with `gsap.quickTo` so they ease. Clamp scroll velocity before you use it.

### The move library
These are the named moves. Build each one once as a reusable function or component (GSAP `registerEffect` or hooks), show them all on `/lab` first (stage M3), then use them by name in the scenes.

| ID | Move | What it looks like | How |
|---|---|---|---|
| **R1** | Line rise | Lines of a heading slide up from behind a mask, one after another | SplitText lines with masks, `yPercent 110 → 0`, `dur.reveal`, `stagger.lines`, `ease.out` |
| **R2** | Blinds | A full-screen image opens through horizontal strips from the centre outward | SVG mask or clip-path strips, 8 to 12 strips, scrubbed |
| **R3** | Resolve | An image goes from coarse pixels or dots to sharp, and from duotone to colour | Fragment shader: `uPixel` cell size and `uColor` mix; driven by scroll progress and slowed by velocity |
| **R4** | Ink wake | The pointer leaves a fluid trail that reveals the colour image underneath | Ping-pong fluid or trail texture, dissipation frame-rate independent (`pow(d, dt*60)`) |
| **R5** | Clip expand | A small image grows to full screen, or full screen shrinks into a frame | GSAP Flip, or a WebGL plane tweening between two DOM rects; inner image counter-scales `1.15 → 1` |
| **R6** | Velocity bend | Images bend and skew slightly with scroll speed and settle when you stop | Vertex shader curve or CSS `skewY`, clamp ±6°, eased back to 0 |
| **R7** | Pinned sideways | Vertical scroll moves a row sideways while the section stays pinned | ScrollTrigger pin with `x` scrubbed; depth layers move at 0.6x and 1.2x |
| **R8** | Word scrub | A paragraph lights up word by word as you scroll | SplitText words, opacity `0.15 → 1` scrubbed |
| **R9** | Hover trail | An image follows the pointer over a list and bends with pointer speed | Lerped position 0.12, shader or CSS skew from pointer velocity |
| **R10** | Counter roll | Real numbers roll into place like a mechanical counter | Digit columns translating in Y, `ease.out`, once per entry |
| **R11** | Line draw | Rules, underlines, threads and highlighter strokes draw themselves | SVG `stroke-dashoffset` or DrawSVG |
| **R12** | Sand type | A giant word made of particles scatters from the pointer and reforms | GPU points sampled from the text, spring back, repel radius |
| **R13** | Infinite drag | A field of images you can drag in any direction, wrapping forever, each at its own depth | Observer for wheel, touch and drag, inertia, per-item parallax, wrap with `gsap.utils.wrap` |
| **R14** | Page lift | The clicked image becomes the next page's hero without a cut | R5 across routes on the persistent canvas; DOM fades under it |

Rule for using them: a scene may use **one main move** plus R1 for its headline. Two main moves in one scene is noise.

---

## 4. The home page, scene by scene

Scroll lengths are desktop and in viewport heights (vh). "Pinned" means the section stays fixed while the scroll drives a timeline. Every pin can be skipped by scrolling fast, and none is longer than the numbers below.

### Scene 0 · Opening (no scroll, under 1.6s, only on the first visit of a session)
The opening plays on the real hero, not on a separate loading screen. The name is HTML from the first paint.

| Time | What happens |
|---|---|
| 0.00s | Paper. Hairlines of the 12-column grid draw down from the top (R11, 0.6s, stagger 0.03s) |
| 0.25s | `YEADHU` rises letter by letter from its mask (R1 on characters, `stagger.chars`) |
| 0.80s | The **E** tips over (rotate 0 → 14°), drops out of the frame (`power3.in`, 0.5s) and the remaining letters close the gap (Flip, `ease.in-out`, 0.6s): **YADHU** |
| 1.00s | `KRISHNA` rises under it; nav, index and the line "Engineering is art." fade up (0.45s) |
| 1.20s | The portrait plane resolves from coarse to duotone (R3, 0.6s). Scroll is enabled |

Any click, key or scroll jumps to the last frame. Second visit in a session: show the last frame at once. Keep where the E went: it is waiting in the footer.

### Scene 1 · Hero (pinned, 160vh) — main move R4 Ink wake, then R5
**At rest:** `YADHU` on the first line and `KRISHNA` on the second, spanning the width. The portrait sits between columns 7 and 11, about 60vh tall, in ink duotone with grain. Under the name in mono: `B.TECH CSE · VIT-AP · 2023–2027 · KERALA, IN`. Bottom left: "Engineering is art." Bottom right: `SCROLL` with a 1px line that grows and shrinks (2s loop).

**Pointer:** moving over the hero leaves an ink wake that reveals the full-colour portrait under the duotone, and colours the name letters it touches. The trail fades in about 1.2s. Touch: dragging does the same.

| Scroll | What happens |
|---|---|
| 0–10% | Scroll cue fades out. Nothing else moves yet, so the first scroll feels deliberate |
| 10–55% | `YADHU` slides left and `KRISHNA` right (±18vw), both scale to 0.85 and fade to 0.2. The portrait clip-expands from its frame to full screen (R5). Colour develops fully by 55% (`uColor 0 → 1`) |
| 55–80% | Full-screen portrait holds. The line "Building intelligent systems from neural architectures to scalable interfaces." scrubs in word by word over it (R8), white on a 35% ink scrim |
| 80–100% | The portrait shrinks into the first frame of the interests row (R5 in reverse) and the pin releases into Scene 2 |

**Phone:** no pin longer than 100vh. Name stacked, portrait full width below it, tap and drag for the wake, scroll scales the portrait to full width (R5) and the line fades in.
**Reduced motion:** static colour portrait, name, line; no wake.
**Temp media:** see section 6. Never a stranger's face.

### Scene 2 · Interests: the contact sheet (pinned, about 70vh per item) — main move R7 Pinned sideways
**At rest:** a row of 3 to 5 frames, each about 40vw wide, on a sideways track. Behind them, the interest's name in huge outline type moves at 0.6x. Each frame has a mono label `INTEREST 01 / 05`, a one-line caption, and the frame's own media (image or muted looping video).

| Scroll | What happens |
|---|---|
| Enter | Title `What I'm into` rises (R1). Track starts off-screen right |
| During | Vertical scroll moves the track left. Frames bend with velocity (R6) and drop to coarse pixels when the scroll is fast (R3, `uPixel` follows clamped velocity), then resolve sharp and colour when you slow down. **"Slow down to see"** |
| Centre | The frame nearest the centre scales to 1.06 and its caption types in (characters, 0.02s) |
| Exit | Last frame clip-expands into a full-screen ink panel that carries Scene 3's title |

**Hover:** the frame under the pointer resolves to colour on its own (0.45s).
**Phone:** no pin. A native swipe row with scroll snap, one frame per screen, velocity bend off, resolve on snap.
**Reduced motion:** a simple grid of frames in colour.
**Content:** the owner has not named interests yet. Use `Interest 01` to `Interest 05` with `TODO(owner)` captions and temp media. Never invent interests.

### Scene 3 · Work title (pinned, 80vh) — main move R2 Blinds
Full-screen ink panel, `Selected work` in display type, mono count `06 PROJECTS`. Scroll opens the panel through 10 horizontal blinds from the centre outward (R2), revealing the Bliss chapter behind it, already in place.

### Scenes 4–9 · Six project chapters (each pinned about 200vh)
Every chapter shares one **skeleton** so the six read as a series. Each has its own **reveal technique** and its own **one thing to do**.

**Skeleton, every chapter:**
| Scroll | What happens |
|---|---|
| 0–15% | Entry technique (table below). Paper tints to the chapter ink. Index rolls (`03.1 / BLISS`) |
| 15–35% | Title rises (R1), 12vw. Mono line under it: role · team · stack. One sentence of what it is, from the content bible |
| 35–80% | **The interaction stage** fills about 70% of the screen. The scroll plays its demo; the visitor can also take over (`TRY` pill). A label says `ILLUSTRATION` or `SCRIPTED DEMO` where that is true |
| 80–100% | Two or three real facts roll in (R10 for numbers). Links: `Case study →`, `Code ↗`, `Live ↗` where they exist. Limits in one line (for example "first load can take up to a minute") |
| Exit | The chapter cover shrinks to a thumbnail and slides out (R5); the next chapter's entry starts |

**Chapter by chapter:**

| # | Project | Entry technique | Interaction stage (one thing to do) | Facts to show |
|---|---|---|---|---|
| 4 | **Bliss** | R3 Resolve: the cover goes coarse to sharp | A loose field of 40 to 60 photo thumbnails (temp images) arranged by colour. A search box: type a word, matching photos come forward and resolve to colour, the rest fall back and grey. Label `ILLUSTRATION OF THE IDEA · TRY THE LIVE DEMO` | 1st place, Hack Day Amaravati (team ACDC); 92.8% on 69 hand-checked images (Python pipeline) |
| 5 | **TrueFlood** | Water wipe: a teal fill rises from the bottom edge (clip-path) | A river-level line chart across the screen. Scroll raises the water; when it crosses the threshold line, a rule fires: the line turns red, a stamp `ALERT · RULE FIRED` thumps in (scale 1.3 → 1, 0.25s) and a short reason appears. Prefer the real USGS gauge 05389500 series with a source line; otherwise label `ILLUSTRATION` | F1 0.90 and recall 99% vs persistence baseline 0.85 on the real-data track; also say the forest loses to persistence on the demo-data track (0.46 vs 0.71) |
| 6 | **FedSentry** | Slice: the screen splits along a diagonal and slides apart | Five client panels send update bars to an aggregator. A `Poison client 3` button flips that client's bar; at aggregation it is caught and flicked out, the model stays steady. Label `ILLUSTRATION` | **No figures until the owner confirms.** Stack and method only |
| 7 | **StudyMind AI** | Line draw: a single rule draws across, the page opens from it (R11 then clip) | A PDF page on the right, a question on the left. The answer types in; a highlighter stroke sweeps the source line on the page (R11) and a thin thread draws from the answer to `p. 3`. Label `SCRIPTED DEMO` | recall@3 and MRR on a 33-question test set (no invented values; show the metric names unless the repo states numbers); 12 tests in CI |
| 8 | **Lyra** | Scan line: a vertical bright line sweeps left to right, revealing behind it | A spectrogram scrolls in; scroll turns its columns into piano-roll notes (shader morph). `PLAY` button for sound, off by default. Label `ILLUSTRATION, NOT MODEL OUTPUT` unless the owner supplies real output | 0.53 frame-level F1, 0.67 precision (validation). Never 93% |
| 9 | **Dithering Web** | Dither resolve: the cover goes from 1-bit dots to full tone (this is where dither lives) | Drop or pick an image (from the temp set or the visitor's own; it stays in the browser). Choose Bayer, Floyd–Steinberg or Atkinson; it dithers live. Drag a split line to compare | Code link only; no live link until the owner gives a public URL |

### Scene 10 · More work (not pinned) — main move R9 Hover trail
Large type list, one row per project (CompParity, Ozilly, Multilingual OCR glasses, PrimeTrade.ai CLI, DevOS), separated by hairlines that draw in on entry (R11). Each row: name (display, about 6vw), one-line description, mono stack, links.
**Hover:** the row's image (temp or screenshot) follows the pointer (R9) and bends with pointer speed; the name rolls up and replaces itself. Leaving the list fades the image out in `dur.ui`.
**Phone:** each row shows its thumbnail inline; tap opens links.
**Optional extra if time allows:** a `See everything` button opens an infinite drag field of all project images (R13). It must be closable with Escape and have a list fallback.

### Scene 11 · So far (not pinned, about 150vh) — main move R8 Word scrub
A ledger, not a timeline graphic. Left column: years in mono. Right column: statements that light up word by word as you scroll (R8):
- Machine Learning Intern, CompileIT (Mar–Jun 2025)
- Data Science and ML Intern, Zidio Development (Jun–Aug 2025)
- Technical Team Member, Null Chapter Club, VIT-AP (2024–present)
- 1st place, Hack Day Amaravati, with Bliss

Then a short row of real numbers with R10: LeetCode solved 227 and longest streak 42 days (snapshot dated 2026-12-04). Certifications as a plain list with hairlines. GirlScript stays `TODO(owner)` until confirmed.

### Scene 12 · Footer (100vh, pinned 50vh) — main move R12 Sand type
**Enter:** the paper scrubs to ink over the first 30% (background colour), the grain flips to light.
**At rest:** a giant **YADHU** made of thousands of fine particles fills the width. A gap where the E belongs. The lost **E** (also particles) rests in the lower right corner, tilted 14°, the same tilt it fell with.
**Pointer:** particles scatter away from the pointer (repel radius about 12vw) and spring back (about 0.8s). Touch: drag does the same.
**The ending:** drag the E into the gap. When it snaps (within 6vw), the word reads **YEADHU**, a single paper-coloured flash runs across the screen (0.3s) and the whole footer resolves to full colour for a moment; the line "Engineering is art." rises (R1). A `Put the E back` button does the same for keyboard and screen reader users.
**Contact block:** big email with `Copy` (shows `Copied` for 2s) and `mailto:`; links GitHub, LinkedIn, LeetCode, Cosmos, Instagram; Resume; the local time in Kerala (IST) ticking; `Back to top` (Lenis scroll, 1.2s, `power3.inOut`).
**Phone:** fewer particles (about 30%), E drag works with touch; button below.
**Reduced motion:** static YADHU, the E as a button that swaps the word.

---

## 5. Other pages

### Page transition (R14)
Clicking a project cover: the cover's WebGL plane grows from its card to the case-study hero position (1.0s, `ease.in-out`) while the old DOM fades (0.3s) and the new DOM's text rises (R1) once the image lands. Back button reverses it. Any other link: a single ink panel wipes up and away (0.6s). Never a blank white flash.

### Case study (one per featured project)
- Hero image full bleed (arrives from the transition). Title R1. Mono meta row.
- Body: a sticky left column (role, team as credited, stack, links, limits, year) and a right column of short sections: Problem, What I built, How it works, Results, What I'd do next. Only facts from the content bible or the linked repo.
- Images inside: clip reveal from `inset(12%)` to `inset(0)` with inner scale `1.15 → 1` (R5 small). Diagrams draw in (R11).
- End: `Next project` in display type. Scrolling past fills a progress line (R11); a click goes to the next one. Do not auto-navigate on scroll alone.

### About
Portrait (temp until supplied), a short note (`TODO(owner)` where his words are needed), interests list, experience, skills as a plain table (no bars, no percentages), certifications, LeetCode and GitHub links. One move only: R8 on the note.

### Resume
Real HTML resume from the content bible, printable (print stylesheet), no phone number. A `Download PDF` button only after the owner approves a specific PDF.

### 404
"This page lost its E." The E falls (as in the opening) and a link takes you home.

---

## 6. Temporary images (put them in now)

The owner will replace them later. Every slot must look finished today.

**Where:** `v3/public/media/_temp/` with the same slot names as plan section 6. The media loader picks, in order: the owner's file → the temp file → the original stand-in. Dropping the owner's file in must still be enough, with no code change.

**What you may use, in this order:**
1. **His own work:** screenshots you take with Playwright of his live demos (Bliss, CompParity, Ozilly) and images from his own public repos' READMEs. These may later become final if he approves.
2. **Freely licensed photos** from Unsplash or Pexels, downloaded by you, after reading the licence page. Record every file in `_temp/CREDITS.md`: file, source URL, photographer, licence, date.
3. **Generated originals** (shader renders, procedural textures, charts from real public data).

**What you must not use:** anything from his Cosmos saves, other portfolios, Codrops demos, `research/`, or images of identifiable people. For the portrait slot use a non-face image (hands at a desk, a workspace, a shadow on a wall) or a typographic stand-in, marked TEMP.

**Choose them like an art director:** one coherent set. Same light, similar palette, nothing glossy or stocky (no handshakes, laptops on beaches, neon, AI renders). Treat them with the site's duotone and grain so they sit in the design.

**Marking:** in development, a small mono `TEMP` tag in the corner of each temp image. `npm run media:check` lists every temp still in use. Production builds show no tag but the check warns.

**Suggested temp set:** portrait stand-in 1; interests 5 (texture, light, sound, print, workbench: neutral subjects, captions stay `TODO(owner)`); Bliss 40 to 60 small thumbnails plus a cover; one cover per other chapter; one image per More-work row; 4 to 6 extra for the case studies.

---

## 7. Skills to use, by job

These are already installed for this project (see `M0B_SKILLS.md`). Load the right one before each job and say at the gate which ones you used.

| Job | Skills |
|---|---|
| Taste and anti-slop review | `frontend-design`, `no-ai-design-slop`, `emil-design-eng`, `impeccable` (guidance only; do not run its engine) |
| Motion design and choreography | `choreograph`, `animate`, `cinematic-gsap-lenis-motion-system`, `review-animations` |
| GSAP | `gsap-core`, `gsap-timeline`, `gsap-scrolltrigger`, `gsap-plugins` (SplitText, Flip, Observer, DrawSVG, Inertia), `gsap-react`, `gsap-utils`, `gsap-performance` |
| Scroll | `lenis`, `horizontal-scroll-scenes`, `scroll-scrubbed-word-reveal` |
| WebGL | `threejs-react-three-fiber`, `threejs-shaders`, `threejs-interaction` |
| Touch and phone | `gestures`, `mobile-native` |
| Performance and quality | `animation-performance`, `vercel-react-best-practices`, `web-quality-audit`, `web-design-guidelines`, `accessibility` |
| Seeing your work | `playwright-cli` |

**Optional additions (owner pre-approves, project folder only, same static review as M0B):** `threejs-performance` and `threejs-postprocessing` from github.com/CloudAI-X/threejs-skills, and `r3f-best-practices` from github.com/emalorenzo/three-agent-skills.

### Study, never copy
Read for technique only. Do not copy their code, images or layouts.
- Infinite gallery with parallax and Flip: tympanus.net/codrops/2026/07/30/building-an-infinite-gsap-scroll-gallery-with-parallax-and-flip-transitions/
- SVG mask blinds on scroll: tympanus.net/codrops/2026/03/11/svg-mask-transitions-on-scroll-with-gsap-and-scrolltrigger/
- Scroll-revealed WebGL gallery and page transitions: tympanus.net/codrops/2026/02/02/building-a-scroll-revealed-webgl-gallery-with-gsap-three-js-astro-and-barba-js/
- Horizontal parallax gallery, DOM to WebGL: tympanus.net/codrops/2026/02/19/creating-a-smooth-horizontal-parallax-gallery-from-dom-to-webgl/
- Scroll-reactive gallery with velocity: tympanus.net/codrops/2026/03/09/building-a-scroll-reactive-3d-gallery-with-three-js-velocity-and-mood-based-backgrounds/
- A reusable GSAP motion system plus fluid WebGL: tympanus.net/codrops/2026/03/31/arnaud-roccas-portfolio-from-a-gsap-powered-motion-system-to-fluid-webgl/
- Shader uniforms and clip-path wipes driven by GSAP: tympanus.net/codrops/2026/05/06/from-shader-uniforms-to-clip-path-wipes-how-gsap-drives-my-portfolio/
- Two scenes blended by a fluid reveal: tympanus.net/codrops/2026/03/ (Dual-Scene Fluid X-Ray Reveal)

---

## 8. The bar at every gate

- **Real recordings:** a desktop scroll video (1440 wide) and a phone video (390 wide) of everything new, from top to bottom at a natural pace, plus one where you scroll fast.
- **Numbers:** measured fps on the heaviest scene, JavaScript size, LCP and CLS. "Not measured" if you did not measure.
- **Three weakest moments,** honestly, with a timestamp in the video.
- **Slop check:** anything that looks like a template, a library default or an AI site, and what you did about it.
- Motion must reverse cleanly when scrolling back up. No pin traps the page. No text moves while it is being read. Phone is designed, not shrunk.
