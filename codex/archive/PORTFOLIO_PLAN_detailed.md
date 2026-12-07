# Yadhu Krishna portfolio v3: design and build plan

**Concept: RESOLVE. "Engineering is art."**
This file is the spec. `MASTER_PROMPT.md` is the one prompt to paste; it runs the stages and stops at each gate. `1_INSTALL_PROMPT.md` holds the setup steps it calls.
Written 2026-12-04 from the contents of `Z:\portfolio`, web research and a test scaffold. Updated the same day from the owner's resume, GitHub, LinkedIn, LeetCode and Cosmos.

No plan can promise an award. This one is built to compete: one clear idea, one signature interaction, deep craft, and a site that still works for a recruiter with 40 seconds.

---

## 0. Contents

1. Where the project stands
2. Research and what we take from it
3. Concept
4. Visual system
5. Motion system
6. Structure, navigation, user paths
7. Home page, scene by scene
8. Other pages
9. Technical architecture
10. Performance, accessibility, SEO
11. Tools and skills
12. QA with Playwright
13. Milestones and gates
14. Content bible (the only source of facts)
15. What the owner must supply
16. Self-scoring checklist

---

## 1. Where the project stands

| Location | What it is | Decision |
|---|---|---|
| Root app (`app/`, `components/studio/`) | Latest "Engineering is art" redesign, the site the owner runs at `localhost:3001`. Wireframe torus hero with a "Reshape the idea" slider, three selected works, about, experience, footer; no photos or video. **The owner rejects this cliché geometry.** Its internship titles differ from the resume | **Leave untouched. Do not stop its server or take port 3001.** Copy no facts from it |
| `v2/` | Face frame-scrub plus crystal lattice build. `BUILD_PLAN.md` holds good facts and owner intent | Facts and intent are already copied into this plan. Reuse none of its design |
| `v3/` | Does not exist yet | **All new work goes here** |
| `public/sequence`, `public/frames`, `v2/public/frames` | AI-generated face video. The originals carry a visible "Veo" watermark | **Do not use.** The hero needs a real photo of the owner |
| `lib/data.ts`, `lib/projects.ts`, `lib/constants.ts` | Contain unsupported and contradictory claims (for example two different descriptions of NeuroBridge, "92% accuracy", "500+ beta testers", "HIPAA-compliant", unverified certifications and percentages) | **Never read content from these files** |
| Project media | No project screenshots or videos were found in the folders checked | Use media slots (4.7) until the owner adds them |
| `app/api/contact/route.ts` | TODO stub. Logs to console and returns ok. Messages are not sent | v3 has no form. Contact is copy-email and `mailto:` in the footer |
| `research/` | Breakdowns of other portfolios plus their downloaded JavaScript | Ideas only. Copy no code or assets |

**The point of the site: show his interests and his projects.** Anything that serves neither is cut.

Also holds: unique, artsy, not generic. Discovery first, little explaining text. One quiet, always-visible menu. Work, Resume and Contact reachable in one click. The main scroll ends in about 3 minutes.

---

## 2. Research and what we take from it

### 2.1 How the work gets judged
Awwwards weights: **Design 40%, Usability 30%, Creativity 20%, Content 10%** (awwwards.com/about-evaluation). The Developer Award also looks at semantics and SEO, animations and transitions, accessibility, performance, responsiveness and markup.

What follows from that: usability is worth more than creativity. A beautiful scroll trap loses.

### 2.2 Reference board
Observed from Awwwards portfolio listings and thumbnails unless noted. Study them live in M1.

| Site | The one thing it owns | Take | Do not take |
|---|---|---|---|
| ++hellohello | A scattered grid of illustrated portraits | Personality through hand-made objects | Their illustration style |
| Jesper Landberg | A curved WebGL card strip on a dark grid | One mechanic, executed perfectly | The curved strip itself |
| NOTHIN' (Thomas Carré) | Huge type with inflated 3D letters | Type as the object | Inflated chrome letters |
| Louis Bocquet | A floating 3D card cluster | Depth that invites the pointer | Another card cluster |
| Maria Vasilyeva (SOTD, Oct 2026; Codrops case study: tympanus.net/codrops/2026/10/20/maria-vasilyeva-portfolio/) | One music metaphor drives layout, motion and sound | **One metaphor drives everything** | The music metaphor |
| G. Colombel Portfolio 2026 (SOTD, Oct 2026) | Study live | Benchmark for current polish | |
| Stas Bondar (Codrops feature) | Bayer dithering with GSAP and Three | Dither as a real rendering system, not a filter on top | His compositions |
| Codrops "Interactive WebGL Backgrounds: Bayer Dithering"; Efecto (ASCII and dither) | Technique | Shader approach | |

Common thread: **each strong portfolio has one signature object or mechanic.** Ten effects read as a template demo. One effect used ten ways reads as authorship.

### 2.3 Component and technique sources
| Source | Use it for | Rule |
|---|---|---|
| React Bits (via shadcn MCP) | Mechanics to study: dither, text and cursor effects | MIT plus Commons Clause. Fine inside a site. Do not resell components. Restyle fully |
| 21st.dev | Pattern search | Optional, needs a free API key. Never ship a component with its default look |
| tympanus.net/codrops/2026/02/02/building-a-scroll-revealed-webgl-gallery-with-gsap-three-js-astro-and-barba-js/ | DOM-synced Three.js planes, shader reveals on scroll, image travelling between pages | Core of the stage (9.4). Write our own code |
| tympanus.net/codrops/2026/03/23/building-a-dual-scene-fluid-x-ray-reveal-effect-in-three-js/ | Pointer trail fed into a ping-pong simulation as a reveal mask | Basis of the ink wake (4.5) |
| tympanus.net/codrops/2024/07/18/how-to-create-distortion-and-grain-effects-on-scroll-with-shaders-in-three-js/ | Syncing HTML images with WebGL on scroll | Study |
| tympanus.net/codrops/?p=97026 | Bayer dithering in WebGL | Study |
| MengTo/Skills, emilkowalski/skills, gsap-skills | Technique and review skills | This plan wins over any style a skill suggests |
| Scroll-prompt galleries ("scrollyprompt" style; no single product by that name was found) | The habit of giving each scroll stage a distance budget | Applied in 5.4 |

### 2.4 The owner's taste
He says it plainly: **he likes dither.** Dither is the first language of this site, not a hover effect.

His public Cosmos saves (cosmos.so/yaadhuu; only part of it loads without signing up) point the same way: a blue duotone halftone Buddha head, a grainy posterised portrait from the photobook *Provoke*, high-contrast black-and-white spreads with a red band, classical bronze on orange, engraving and flash-tattoo sheets, collage prints with hand marks.

| Take as mood | Turn into |
|---|---|
| Blue duotone halftone | Cobalt-on-paper dither for the portrait and statue-like subjects |
| Provoke-style grain and contrast | Darkroom plates and the footer: hard blacks, coarse cells |
| Engraving sheets | Rare original line accents in one ink |
| Collage with hand marks | Rare accents: one strip of tape, one pencil line |
| Red and orange accents | `--riso`, used sparingly |

Those images belong to other people. **Never download, trace or ship them.** Make our own.

### 2.5 Footer references
| Reference | Mechanic worth studying |
|---|---|
| footer.design/styles/animated: The Content Architecture | A pixel skyline that behaves like a dither field above the links |
| Same gallery: Eclipse Space | A halftone ring dissolving around one shape |
| Same gallery: Vansita, Dirt | One giant wordmark as the whole footer |
| awwwards.com/inspiration/interactive-footer-studio-by-miyagami-1 | A footer you can grab |
| 21st.dev/@tahermaxse/components/animated-footer | Animated bar field |
| 21st.dev/@uiable/components/block-footer-20 | Giant wordmark revealed on scroll |
| 21st.dev/@fennerchadwick/components/footer | WebGL warp-stripe shader (listed as MIT) |

Build our own footer (7.6). Most of these show no clear reuse licence, so copy no code.

---

## 3. Concept: RESOLVE

### 3.1 The idea
An engineer's sketchbook, printed on a two-colour press.

Everything on the site exists in two states:

- **Plate**: 1-bit, dithered, ink on paper. This is engineering: sampled, quantised, structured.
- **Proof**: full colour, continuous. This is art.

The visitor turns one into the other. **Resolution is understanding**: the closer you look, the finer the dots, until colour appears.

Why it belongs to this person and not to anyone: he likes dither and built a dithering tool; his projects are about turning noise into meaning (photos into a galaxy, sensor readings into alarms, audio into notes, PDFs into cited answers).

### 3.2 Signature: the site resolves for you
- **The ink wake.** The pointer or finger leaves a fluid trail, simulated on the GPU, that turns Plate into Proof. Its edge is itself dithered. It spreads, then settles back.
- **Slow down to see.** Scroll fast and every image breaks into coarse dots. Stop, and it resolves fine. Text never does this.
- **The dropped E.** In the hero, YEADHU loses its E and becomes YADHU. Returning it to its slot in the footer wordmark (7.6) prints the viewport in full colour. One easter egg, done well.

### 3.3 The home page
Interests and projects take most of the scroll.

| Scene | Name on screen | Share |
|---|---|---|
| Hero | Proof No. 1 | opening |
| Interests | Contact sheet | **main** |
| Featured projects | Plates I to VI | **main** |
| Other projects | More work | short |
| Experience and honors | So far | short |
| Footer and contact | The last sheet | closing |

### 3.4 Art direction in one line
A quiet, premium gallery printed in dots: large precise type, generous space, one object per screen. The sketchbook shows only in small, deliberate accents.

### 3.5 Banned
Centered hero with three cards. Uniform card grids. Purple or blue-violet gradients. Glassmorphism. Emoji as icons. Fade-up on everything. Skill percentage bars. Fake terminal intros. Hiding the native cursor. Autoplaying sound. Scroll-jacking that fights the wheel. Full-screen animated noise. Clutter: piles of stickers, torn paper everywhere, notes on every screen.

**AI slop and cliché geometry, never:** wireframe or primitive shapes (torus, knot, sphere, icosahedron, cube, lattice), particle globes and starfields, gradient blobs, aurora backgrounds, neon glow, bento grids, "reshape" or "rotate" toy sliders, logo marquees, typed-out terminal text, stock 3D models, invented stats, and filler lines such as "crafting digital experiences" or "passionate developer". **3D and shaders act on his own material: his images, screenshots, video, data and name.**

### 3.6 Clean first (wins over anything in this plan that conflicts)
**Owner's direction: clean, premium, smooth, designer-level. Nothing like the earlier scroll-telling portfolio builds.**

| Rule | Meaning |
|---|---|
| One focal object per viewport | Everything else supports it or leaves |
| Space is the luxury | Aim for at least 40% quiet area in each settled frame |
| One accent per viewport | A strip of tape, or a pencil line, or the E. Never a pile |
| One spot colour per viewport | Two only when the second carries meaning, such as an alarm |
| Smooth before spectacular | Scroll feels native and never snaps or traps. If an effect costs smoothness, cut the effect |
| Calm text | Type holds still while it is being read |
| Precise finish | Consistent spacing, aligned baselines, 1px hairlines, tuned hover and focus states, no layout jumps |
| Interests and projects first | If a section shows neither, shrink it or cut it |

**Must not resemble earlier builds:** no face frame-scrub, no wireframe torus or "reshape" slider, no crystal or 3D lattice object, no reuse of their layouts, section order, type styling or components. Do not open their components for reference.

---

## 4. Visual system

### 4.1 Colour tokens
Contrast ratios computed against `--paper`.

| Token | Hex | Contrast | Use |
|---|---|---|---|
| `--paper` | `#EFEBE0` | | Ground |
| `--paper-2` | `#E4DFD1` | | Cut-outs, secondary sheets |
| `--ink` | `#151412` | 15.46 | Text, dither ink |
| `--ink-soft` | `#55514A` | 6.62 | Secondary text |
| `--cobalt` | `#2436D9` | 6.77 | Links, focus, first spot colour |
| `--riso` | `#FF4B1F` | 2.81 | **Graphics only.** Never text on paper |
| `--riso-ink` | `#B8300D` | 5.09 | Orange-red text |
| `--acid` | `#D9F24B` | ink on it: 14.69 | Highlighter behind ink |
| `--darkroom` | `#0D0C0B` | paper on it: 16.41; riso on it: 5.84 | Bliss and Lyra only |

Rule: paper plus ink plus **at most two spot colours** in any viewport.

| Plate | Ground | Spots |
|---|---|---|
| Bliss | darkroom | cobalt glow, paper |
| TrueFlood | paper | cobalt water, riso alarm |
| FedSentry | paper-2 | cobalt nodes, riso attack |
| StudyMind | paper | acid highlighter, cobalt citations |
| Lyra | darkroom | riso safelight |
| Dithering Web | paper | none: pure 1-bit |

### 4.2 Type (all local, from npm)
| Role | Face | Package |
|---|---|---|
| Display | Bricolage Grotesque Variable (width and weight axes) | `@fontsource-variable/bricolage-grotesque/standard.css` |
| Italic voice | Instrument Serif italic | `@fontsource/instrument-serif/400-italic.css` |
| Handwritten notes | Caveat | `@fontsource/caveat` |
| Pixel labels | Silkscreen | `@fontsource/silkscreen` |
| Body and UI | Geist Sans | `geist/font/sans` |
| Data | Geist Mono | `geist/font/mono` |

```css
--t-mega:  clamp(4rem,   1rem + 13vw,  15rem);   /* lh .86, ls -0.035em */
--t-h1:    clamp(3rem,   1rem + 7vw,   8rem);    /* lh .90 */
--t-h2:    clamp(2.25rem,1.2rem + 3.6vw,4.5rem); /* lh .95 */
--t-h3:    clamp(1.5rem, 1.1rem + 1.4vw,2.25rem);/* lh 1.1 */
--t-lede:  clamp(1.25rem,1.05rem + .7vw,1.75rem);/* lh 1.35, max 34ch */
--t-body:  clamp(1rem,   .96rem + .2vw, 1.125rem);/* lh 1.55, max 62ch */
--t-small: .875rem;
--t-label: .75rem;                               /* Silkscreen, uppercase */
```

Rules: one mega word per viewport. Display tight, body relaxed. Caveat only for annotations, 20px or larger, and every annotation that carries meaning is also readable text for screen readers. No body copy in Silkscreen or Caveat. Never dither text smaller than `--t-h1`.

### 4.3 Grid, spacing, alignment
| Range | Columns | Margin | Gutter |
|---|---|---|---|
| 1024px and up | 12 | `clamp(24px,4vw,64px)` | 24px |
| 640 to 1023px | 8 | 32px | 20px |
| below 640px | 4 | 20px | 12px |

- Content max width 1600px.
- 8px base. Scale: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192.
- Section padding: `clamp(96px,14vh,192px)`.
- **Strict grid.** Headings, body and buttons sit exactly on grid lines. Only photos and the E sticker may rotate or overlap.
- Asymmetry: text spans 4 or 5 columns, the exhibit 6 or 7. Alternate sides between plates.
- Optical alignment: hang punctuation, pull display type left to align the visible stem to the column line.
- Build a `?grid=1` overlay in M2 and keep it.

### 4.4 Accent rules
- Rotation only on photos and the E, between -2 and 2 degrees, seeded so it never changes on reload. Anything being read eases to 0.
- Tape: one clean-edged strip, used only to hold a photo or media slot.
- No torn-paper edges and no paper-texture backgrounds.
- Shadow (paper lift): `0 1px 0 rgb(21 20 18/.10), 0 16px 32px -24px rgb(21 20 18/.35)`.
- Printer marks are 1px hairlines: plate number and progress only, crop marks in the hero.
- Layers, bottom up: page grounds, stage canvas, text, cut-outs and tape, annotations, UI 40, menu 80.
- Corners square. Buttons are crisp printed tabs, 44px minimum height.
- Make all textures ourselves (script or SVG). No downloaded texture packs without a licence note.

### 4.5 Dither system
One shader, one set of rules, used everywhere.

| State | Cell size (CSS px) | Meaning |
|---|---|---|
| Coarse | 10 | far, unknown |
| Plate | 4 | default |
| Fine | 2 | attention |
| Proof | colour | understood |

Multiply cell size by the device pixel ratio inside the shader. Verified WebGL1 fragment shader (compiled and rendered in a test):

```glsl
precision highp float;
uniform sampler2D uImage;
uniform vec2  uResolution;   // canvas pixels
uniform vec2  uPointer;      // canvas pixels, origin bottom-left
uniform float uRadius;       // lens radius, canvas pixels (keyboard use)
uniform float uCell;         // dither cell, canvas pixels
uniform vec3  uInk;
uniform vec3  uPaper;

float bayer2(vec2 a){ a = floor(a); return fract(a.x/2.0 + a.y*a.y*0.75); }
float bayer4(vec2 a){ return bayer2(0.5*a)*0.25 + bayer2(a); }
float bayer8(vec2 a){ return bayer4(0.5*a)*0.25 + bayer2(a); }

void main(){
  vec2 cell   = floor(gl_FragCoord.xy / uCell);
  vec2 cellUv = (cell + 0.5) * uCell / uResolution;
  vec3 coarse = texture2D(uImage, cellUv).rgb;
  float luma  = dot(coarse, vec3(0.2126, 0.7152, 0.0722));
  float lit   = step(bayer8(cell) + 1.0/128.0, luma);
  vec3 plate  = mix(uInk, uPaper, lit);
  vec3 proof  = texture2D(uImage, gl_FragCoord.xy / uResolution).rgb;
  float d     = distance(gl_FragCoord.xy, uPointer);
  float lens  = 1.0 - smoothstep(uRadius - 1.5, uRadius, d);
  gl_FragColor = vec4(mix(plate, proof, lens), 1.0);
}
```
It assumes the image fills the canvas. Add cover-fit UV maths for real layouts.

**Extend it for the stage (9.4):**
- Ink wake: a half-resolution ping-pong render target. Stamp the pointer segment each frame, diffuse and fade it. In the plate shader, show colour where `wake > bayer8(cell)`, so the edge is made of dots. This replaces the round lens above; the lens remains only for keyboard use.
- Velocity: `uCell` eases from fine toward coarse with Lenis velocity and back within about 400ms of stopping.
- Image to image: threshold dissolve with a noise-driven front.

**Fallback:** `scripts/dither.mjs` (sharp) pre-renders a dithered version of every image at build time. It is the first paint, the no-WebGL view and the `still` tier.

### 4.6 Imagery
- Real photos and real screenshots first. Every one of them enters as a dithered Plate and resolves to Proof.
- Until they arrive: stand-ins from the slot system below, labelled on screen.
- Never present an illustration as output measured from a model.

### 4.7 Media slots and stand-ins
The owner will add his photo, avatar, creative work, project screenshots and videos later. **Adding a file must be enough. No code edits.**

- One manifest, `lib/content/media.ts`, lists every slot: id, folder, file names, aspect ratio, alt text, stand-in generator.
- `scripts/media.mjs` runs before dev and build: scans `public/media/`, writes the dithered poster and AVIF/WebP sizes, and records which slots are still empty.
- Empty slot: show an original, generated dithered stand-in at the exact final size, with a small stamp `STAND-IN` and the file name it wants. Nothing shifts when the real file lands.
- Write `public/media/README.md` with this table so the owner knows what goes where.
- `npm run media:check` lists empty slots. Before launch each one is filled or removed on purpose.

| Slot | Drop files at `public/media/...` | Wanted | Stand-in |
|---|---|---|---|
| Portrait | `me/portrait.jpg` | At least 2000px tall, brief in 7.1 | His name set huge as a dithered poster. No shapes |
| Head turn (optional) | `me/turn.mp4` | 3 seconds, muted | None; slot hidden |
| Avatar | `me/avatar.png` | Square, 800px or more | Dithered `Y` stamp |
| Interests and creative side | `interests/<name>/01...` (image or mp4, up to 8 each) | His own photos, art, sketches, screen captures | Dithered type plate naming the interest |
| Project cover | `<slug>/cover.jpg` | 1600px wide | Plate illustration |
| Project screenshots | `<slug>/shot-01.png` to `shot-06.png` | Real captures | Empty framed print |
| Project video | `<slug>/demo.mp4`, optional `poster.jpg` | Short, compressed | "Film not loaded yet" slate |
| Honors | `honors/bliss-win-1.jpg` ... | Event photos he has permission to show | Dithered type plate |

Slugs: `bliss`, `trueflood`, `fedsentry`, `studymind`, `lyra`, `dithering`, `compparity`, `ozilly`, `primetrade`, `devos`, `ocr-glasses`.

Where they appear: portrait in the hero; interests in the contact sheet and on `/about`; avatar in the footer; project media inside each plate and case study. A video plays muted on request, with controls, and is dithered until played.

### 4.8 Dither first
- Bayer 8×8 is the house screen. Floyd–Steinberg and other screens live only in Plate VI.
- Every image, video poster, route wipe, hover state and the footer uses the same cell sizes (4.5).
- Two looks only: ink on paper, and paper or cobalt on darkroom. The portrait may print cobalt on paper.
- Keep cells crisp: integer device pixels, `image-rendering: pixelated` on pre-rendered plates, no blur or scaling that causes moiré.

---

## 5. Motion system

### 5.1 One clock, one owner per property
| Job | Owner | Never |
|---|---|---|
| Scroll position | Lenis, ticked by `gsap.ticker` | a second rAF loop for scroll |
| Scroll-linked timelines, pins, text splits, Flip, Draggable, Inertia, SVG draw | GSAP | Motion on the same element's transform |
| Component enter and exit, layout changes, gestures, menu | `motion/react` | scroll scrubbing |
| Isolated SVG system diagrams (only if GSAP is not enough) | anime.js v5 | anything ScrollTrigger pins |
| WebGL stage | three through React Three Fiber with our own GLSL, drawn from the same `gsap.ticker` after Lenis | its own scroll listeners or a second loop |

Two libraries never animate the same property of the same element. **anime.js 5.0.0 is a new major release: read its shipped types and release notes before writing code. Do not write v4 code from memory.**

### 5.2 Smooth scroll provider
Type-checked, linted and run in a browser (scrubbed a pinned section correctly):

```tsx
"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { ReactLenis, useLenis, type LenisRef } from "lenis/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function SyncScrollTrigger() {
  useLenis(() => ScrollTrigger.update());
  return null;
}

export function SmoothScroll({ children }: { children: ReactNode }) {
  const ref = useRef<LenisRef>(null);

  useEffect(() => {
    const tick = (time: number) => ref.current?.lenis?.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => gsap.ticker.remove(tick);
  }, []);

  return (
    <ReactLenis root ref={ref} options={{ autoRaf: false, lerp: 0.1, anchors: true }}>
      <SyncScrollTrigger />
      {children}
    </ReactLenis>
  );
}
```
Touch devices keep native scrolling. In Plain view and reduced motion, do not mount Lenis.

### 5.3 Motion tokens
| Token | Value | Use |
|---|---|---|
| `dur.micro` | 0.16s | hover, press |
| `dur.ui` | 0.28s | menus, chips |
| `dur.reveal` | 0.7s | headings, images |
| `dur.scene` | 1.2s | scene hand-offs |
| `ease.out` | `cubic-bezier(.16,1,.3,1)` (`expo.out`) | arrivals |
| `ease.inOut` | `cubic-bezier(.76,0,.24,1)` | travel |
| `ease.stamp` | `back.out(1.6)` | stamps, tape, stickers only |
| `spring.sticker` | stiffness 420, damping 30 | dragged objects |
| stagger | chars .018s, words .04s, objects .08s | whole reveal 1.1s or less |

Scrubbed timelines use `scrub: true`. Lenis already smooths; do not smooth twice.

### 5.4 Scroll budget
| Scene | Distance | How |
|---|---|---|
| Hero | 180vh | pinned |
| Interests | about 220vh | free scroll, planes drift at different depths |
| Plate I Bliss | 160vh | pinned |
| Plates II to VI | about 120vh each | sticky exhibit beside free-scrolling text |
| More work, So far | about 100vh each | free scroll |
| Footer | 100vh reveal | sticky reveal |

About 16 screens. Only two hard pins on the home page. If testers drag, cut distance before cutting ideas.

### 5.5 Motion principles
1. Motion has a cause: scroll, pointer, key or arrival. Nothing loops just to look busy.
2. One verb per scene (resolve, wander, orbit, flood, intercept, highlight, develop, print).
3. Every scene has a settled frame that reads well as a still poster.
4. Scrubbing backwards works exactly as well as forwards.
5. Every pinned scene shows a progress ruler and a "skip" control.
6. Animate transform, opacity and shader uniforms. No layout properties on scroll.
7. Hover reveals always have a tap and keyboard equivalent.
8. No flashing more than three times a second.

### 5.6 Transitions
Two, used consistently. **Threshold dissolve** carries one image into the next between scenes. **Travel** between routes: the clicked project's plane leaves its place and becomes the case study cover on the same persistent canvas, with a dither wipe behind it. Check the Next 16 docs in `node_modules/next/dist/docs/` before relying on any view-transition API. Back and forward buttons must keep working.

### 5.7 Reduced motion and quality tiers
`lib/quality.ts` returns:

| Tier | Trigger | Behaviour |
|---|---|---|
| `full` | capable desktop | everything |
| `lite` | coarse pointer, low memory or cores, data saver | fewer particles, smaller wake buffer, DPR 1.25, shorter pins. On touch, planes only for hero, exhibits and footer |
| `still` | reduced motion, no WebGL, or Plain view | no pins, no Lenis, no canvas loops; pre-rendered dithered images; content in final state |

Visitor can override from the menu. `still` must look designed, not broken.

---

## 6. Structure, navigation, user paths

### 6.1 Routes
| Route | Purpose |
|---|---|
| `/` | Interests and projects, about 3 minutes |
| `/work/[slug]` | Case study |
| `/about` | Short first-person note, interests, experience, skills, certifications, code stats |
| `/resume` | HTML resume plus PDF when approved |
| 404 | "Misprint" |

Nothing else. No lab, no separate code page, no contact form.

### 6.2 Chrome (always there, always quiet)
```
YADHU KRISHNA                    Work  Interests  About  Resume  Contact   [Plain view]
```
- 72px desktop. Solid paper strip with a hairline once past the hero.
- Mobile: name on top, a four-item bar at the bottom (Work, Interests, Resume, Contact), 56px.
- Work and Interests scroll to their sections on home. About and Resume are pages. Contact scrolls to the footer.
- Skip link first in the tab order. No sound.

### 6.3 Three paths, all must work
| Visitor | Needs | Path |
|---|---|---|
| Recruiter, 40s | who, proof, resume, contact | Hero text is real HTML at load. Resume and Work one click. Plain view: one fast page |
| Engineer, 4 min | how things work | Plates, then case studies with decisions and honest limits |
| Designer or juror | surprise and craft | Ink wake, slow-down-to-see, travel transition, footer |

---

## 7. Home page, scene by scene

### 7.0 No loader screen
The pre-dithered hero poster and real text are the first paint. WebGL fades in over them when ready. Nobody waits behind a percentage.

### 7.1 Hero: Proof No. 1 (the most important screen)

**Settled frame, desktop 1440x900**
```
┌────────────────────────────────────────────────────────────────────┐
│ YADHU KRISHNA            Work  Interests  About  Resume  Contact   │
│ + PROOF No.1  ·  CALICUT → AMARAVATI                             + │
│                                         ┌───────────────────┐      │
│ ENGINEERING                             │                   │      │
│    is        (Instrument italic)        │  DITHERED         │      │
│        ART.                             │  PORTRAIT         │      │
│                                         │  cols 7–11        │      │
│ AI/ML and full-stack engineer.          │       (ink wake)  │      │
│ [ See the work ]  [ Resume ]            └───────────────────┘      │
│                                                           [E]      │
│ ▮▮▮▯▯▯ scroll                                   cell 4px  ● ○      │
└────────────────────────────────────────────────────────────────────┘
```
- Headline: cols 1 to 8. It overlaps the portrait edge; the overlap uses `mix-blend-mode: multiply`, so ink behaves like ink.
- Lede and buttons: cols 1 to 4, baseline aligned to the portrait bottom.
- Colour bar and cell-size readout bottom right: real values, they change.

**Mobile 390x844**
```
┌──────────────────────┐
│ YADHU KRISHNA        │
│ ┌──────────────────┐ │
│ │ portrait  52svh  │ │
│ └──────────────────┘ │
│ ENGINEERING          │  fitted to width
│   is ART.            │
│ AI/ML + full stack   │
│ [Work]  [Resume]     │
│ Work Likes CV Contact│
└──────────────────────┘
```

**Arrival (time based, 1.6s total)**
| t | Event |
|---|---|
| 0.0 | Paper, crop marks |
| 0.1 | `YEADHU` sets in Silkscreen, large |
| 0.5 | The E tips, drops, lands bottom right as a sticker; remaining letters close the gap (Flip). Name docks into the nav |
| 0.6 | ENGINEERING rises through a mask (SplitText) |
| 0.9 | "is" wipes in like handwriting |
| 1.0 | ART stamps; a riso misregistration offset settles to 2px. Portrait resolves from 10px cells to 4px |

Any wheel, key or touch during arrival completes it immediately.

**Idle**
- The portrait is a living plate: dots shift very slightly with the light.
- The ink wake follows the pointer and develops colour. On touch: drag across the portrait. With keyboard: a "Develop" button.

**Scroll (pinned 180vh, p = progress)**
| p | Event |
|---|---|
| 0.00–0.15 | Hold. Text stays readable |
| 0.15–0.55 | The portrait plane grows toward full bleed, cells coarsening. ENGINEERING slides left, ART right |
| 0.55–0.90 | Threshold dissolve: the portrait becomes the first interest image, cell by cell |
| 0.90–1.00 | That image settles into its place on the contact sheet and the page scrolls free |

**Build**
- Server renders real text and a pre-dithered poster `<img>`. That poster is the largest contentful paint.
- After first paint and idle, start the stage (9.4) and fade the portrait plane over the poster.
- The portrait is a subdivided plane: slight displacement from pointer velocity, plate shader, ink wake, dissolve uniform.
- Optional, only if it looks better in testing: a depth map made from the owner's photo for a restrained parallax.

**Photo brief for the owner**: plain wall, one window as side light, chest up, slight three-quarter turn, looking at camera, at least 2000px tall. Optional: 3 second head turn on video, no filters.

**Until the photo exists**: the Portrait slot (4.7) shows his name set huge as a dithered poster, with the `STAND-IN` stamp. No stand-in shapes or sculptures. Swapping in `me/portrait.jpg` must need no code. Never use the Veo frames.

**Done when**: reads in 2 seconds; headline is selectable HTML; 55fps or better on a mid laptop; `still` tier is a beautiful poster; works at 360px wide with no horizontal scroll.

### 7.2 Interests: the contact sheet
The first thing after the hero, and as important as the projects. It shows who he is without a paragraph about passion.

```
┌ CONTACT SHEET ─────────────────────────────────────────────────────┐
│ one line in his words                                              │
│        ┌─────────┐                         ┌──────┐                │
│        │ interest│            INTEREST     │      │                │
│        │ image   │            NAME (huge)  └──────┘                │
│        └─────────┘     ┌───────────────┐                           │
│   ┌──────┐             │               │            ┌────────┐     │
│   │      │             └───────────────┘            │        │     │
└────────────────────────────────────────────────────────────────────┘
```
- 3 to 5 interests. Each gets one huge name, one line, and a loose but grid-true set of images or clips at two or three depths.
- Planes arrive as coarse plates and resolve when the visitor slows. The ink wake develops colour.
- Click or Enter opens one image full screen: the same plane travels there, and back.
- Where a project grew from an interest, a quiet link jumps to its plate.
- **Names and lines come from the owner (14, Interests). Never guess them.** Until then: `Interest 01` to `Interest 04` with stamped stand-ins.
- Only his own work or media he has the right to use. Saved references stay on Cosmos, linked, not copied.
- `still` and keyboard: the same content as an ordered gallery with captions.

### 7.3 Plates I to VI: shared anatomy
Plate I is pinned. Plates II to VI keep a sticky exhibit beside free-scrolling text (5.4); their scroll percentages mean progress through that section.

```
┌ PLATE II ──────────────────────────────────────────── 2 / 6 ─ skip ┐
│ TrueFlood            │                                             │
│ one line             │                EXHIBIT                      │
│ fact · fact · fact   │          (interactive, cols 6–12)           │
│ [Case study] [Code]  │                                             │
│ ✎ margin note        │  caption: what is real, what is illustration│
└──────────────────────┴─────────────────────────────────────────────┘
```
Even plates mirror. His real screenshots and video are the exhibit whenever the slots are filled; the drawn interaction supports them. Every image sits on the shared stage. Mobile: title, exhibit at 60svh, facts, buttons; pin shorter or none. Every plate offers: a keyboard way to do its interaction, a settled still for `still`, and a text description of what the exhibit shows.

#### Plate I: Bliss. Verb: orbit
- **Exhibit:** darkroom sheet. Dithered polaroids float as a 3D galaxy (R3F, instanced planes). Photos in the ink wake turn to colour.
- **Interact:** drag to rotate. Query chips (for example "sunset", "friends", "text on screen") regroup matching photos and show a "why it matched" tag. Click a photo to pick it up.
- **Scroll:** 0–30 galaxy gathers from scattered prints; 30–70 one example query runs by itself once; 70–100 results line up beside the facts, the award line stamps on.
- **Honesty:** caption "Demo with placeholder photos and canned matches". Link to the live app and say the first load can take up to a minute.
- **Assets:** Bliss media slots. The repo README links a demo video on Google Drive: ask the owner to add the file as `bliss/demo.mp4`; do not scrape it. Credit Team ACDC for the hackathon win.

#### Plate II: TrueFlood. Verb: flood
- **Exhibit:** a drawn cross-section of a river gauge and sensor, wired as a circuit diagram to a bridge and a rules box.
- **Interact:** drag the water level (also a range input). Crossing a threshold makes a pulse travel the wires (anime.js SVG) and prints an alarm slip with a readable reason. A separate pencilled box shows "ML: advisory only" and is visibly **not** wired to the siren.
- **Scroll:** 0–25 diagram draws; 25–70 water rises, rules fire in order; 70–100 the honest note appears beside the diagram: on demo data the Random Forest lost to persistence, so it never touches the alarm.
- **Honesty:** thresholds in the demo are illustrative; label them so. The demo-data result and the real USGS result are different tracks: never mix them. Credit: built with Farukh Hussain (owner's LinkedIn post).

#### Plate III: FedSentry. Verb: intercept
- **Exhibit:** client nodes as small desks mailing paper envelopes (model updates) to a central press.
- **Interact:** click a client to poison it: its envelopes turn riso. Toggle robust aggregation off and on and watch the central print smear or stay clean. Noise slider adds grain (differential privacy).
- **Scroll:** 0–30 traffic sorted by triage; 30–70 federated round; 70–100 unknown shape arrives and the zero-day gate stamps "unknown".
- **Honesty:** the animation is a diagram, not a live model. State the run status only after the owner confirms it.

#### Plate IV: StudyMind AI. Verb: highlight
- **Exhibit:** two clean textbook pages (own placeholder text).
- **Interact:** pick one of three prepared questions. A highlighter sweeps the source lines, an answer card types in, `[p.N]` stamps connect answer to page with a thread. Mode tabs: chat, quiz, summary, ELI5.
- **Scroll:** 0–30 PDF splits into chunks; 30–60 two rankings (vector, BM25) shuffle into one (fusion); 60–100 answer with citations.
- **Honesty:** "Scripted walkthrough". No live demo exists.

#### Plate V: Lyra. Verb: develop
- **Exhibit:** darkroom tray. A dithered spectrogram develops like a photo print.
- **Interact:** drag across to turn spectrogram into piano roll under a divider. "Play" (opt-in) sounds the drawn notes with WebAudio. A piano-key strip answers the keyboard.
- **Scroll:** 0–40 print develops; 40–80 note boxes appear; 80–100 model lineup written in pencil.
- **Honesty:** the animation is an illustration, not measured output. The only figures allowed are the resume's: 0.53 frame-level F1 and 0.67 precision, labelled validation. Never 93%.

#### Plate VI: Dithering Web. Verb: print
- **Exhibit:** a working mini lab and the bridge to the whole concept.
- **Interact:** drop your own image (processed in the browser, never uploaded) or pick a sample; choose Bayer 2/4/8 or Floyd–Steinberg (canvas, in a worker), cell size, two inks; download your print.
- **Scroll:** 0–50 one sample steps through the algorithms; 50–100 controls hand over to the visitor.
- **Honesty:** say this is a demo built for the portfolio; link the real repo.

### 7.4 More work
A clean type list: CompParity, Ozilly, OCR assistive glasses, PrimeTrade.ai CLI, DevOS. One line each. Hovering a row floats its cover as a plane that follows the pointer, bends with its speed and develops from dots. Rows link to the live app, code or case page. On touch the cover sits in the row.

### 7.5 So far
Experience, education, the hackathon win and certifications as one quiet typeset column from section 14. No cards, no desk objects, no skill charts. A link to `/about` for skills and code stats.

### 7.6 Footer: the last sheet
The second signature screen, and the contact section. It should be as memorable as the hero and quieter to use.

```
┌─ darkroom ─────────────────────────────────────────────────────────┐
│ Let's make something.                      [ Copy email ] [ Resume ]│
│ GitHub   LinkedIn   LeetCode   Instagram   Cosmos                   │
│                                                                     │
│        ░▒▓  a cobalt dither tide rises with the last scroll  ▓▒░    │
│  ██  ██   ┌─┐   ████   ████   ██  ██  ██  ██                        │
│   ████    │E│   ██ ██  ██ ██  ██████  ██  ██   ← giant dot wordmark │
│    ██     └─┘   ████   ██ ██  ██  ██  ██  ██      empty E slot      │
│    ██           ██  ██ ████   ██  ██  ██████                        │
│ Kozhikode 03:12 IST · set in Bricolage · [ Rewind print ↑ ]         │
└─────────────────────────────────────────────────────────────────────┘
```

| Beat | What happens |
|---|---|
| Reveal | The sheet above lifts cleanly and uncovers the footer, which waits underneath (sticky reveal). On short screens it is a normal block |
| Tide | Over the last 100vh a Bayer-threshold wave climbs. What it passes turns from noise into the wordmark |
| Wordmark | `YADHU`, full width, built from tens of thousands of square dots simulated on the GPU. Pointer or finger stirs them like fluid; they find their way home |
| Ink wake | Develops the dots to riso and cobalt and shows interest imagery or the avatar inside the letters |
| The E | A dashed slot sits between Y and A. Drag the sticker in, or press "Return the E". Letters part, it stamps home, a Bayer wipe prints the viewport in full colour, and the name reads YEADHU. Press again to drop it |
| Links | Hover or focus: the label re-prints cell by cell in under 200ms. Text stays real and readable |
| Email | "Copy email" stamps `COPIED` and announces it to screen readers. A `mailto:` link sits beside it |
| Rewind | Scrolls to top with the wipe running backwards |

**Build**
- On the shared stage. Sample the wordmark from an offscreen canvas after fonts load; positions and velocities live in float render targets (check support, fall back to the static wordmark). About 60k points desktop, 12k mobile.
- GSAP ScrollTrigger writes one progress value; the shaders read it. Simulate only while visible.
- All links, buttons and text are HTML above the canvas. A hidden text gives the name.
- `still` tier: a pre-rendered dithered SVG or PNG wordmark, E button swaps two images, no tide.
- Clock is computed for `Asia/Kolkata` on the client; render a stable placeholder on the server.
- Colophon text (how it was made, type, tools, credits) sits in a short fold-out above the bottom line.

**Done when:** 55fps or better on a mid laptop while swiping; E works by drag, tap and keyboard; footer is fully usable at 360×640; nothing overlaps links; reduced motion looks intentional. Show the owner a screen recording.

---

## 8. Other pages

**Case study (`/work/[slug]`)**: cover (the plane that travelled from home; title, role, year, links) → the problem (2 lines) → what I built → system diagram (SVG, drawn on scroll) → decisions and trade-offs → evidence (each number with where it comes from) → what is not done → media (the project's slots from 4.7) → next project. Calm reading page, body column 62ch. Facts only; empty sections are omitted, not padded.

**/about**: one large photo, 3 to 5 lines in his words, interests, experience, skills grouped with the projects that prove them (no levels or percentages), certifications, and LeetCode and GitHub. The LeetCode GraphQL endpoint is unofficial: fetch on the server and cache about an hour. On failure show the dated snapshot from section 14. Never present a snapshot as live.

**/resume**: real HTML, print stylesheet, "Yeadhu Krishna P" as the name here only. PDF button only if `public/resume.pdf` exists. The owner's PDF carries his phone number: ask before publishing it (section 14, Privacy).

**404**: a misprinted sheet, links home and to work.

---

## 9. Technical architecture

### 9.1 Stack (versions verified in a test scaffold)
**Core, installed in M0:** next 16.5.0, react 19.3.1, TypeScript, Tailwind 4.3.3, gsap 3.15.1, @gsap/react 2.1.2, lenis 1.3.30, motion 14.14.0, three 0.187.0, @react-three/fiber 9.8.2, zustand, clsx, tailwind-merge, the fonts, sharp, @playwright/test 1.65.2, @axe-core/playwright, eslint 9.

**Add only when a scene needs it:** animejs 5.0.0, @react-three/drei 10.7.9, @react-three/postprocessing 3.2.2 with postprocessing 6.39.6, any React Bits or 21st.dev component.

The signature work is our own GLSL on Three.js with GSAP driving it, not a component library.

No library or component is required for its own sake. Use it or leave it. **If it ends up unused, uninstall it and delete its code.** Record every addition and removal in `docs/DECISIONS.md`.

### 9.2 Folders
```
v3/
  app/
    layout.tsx  page.tsx  not-found.tsx  sitemap.ts  robots.ts
    work/[slug]/page.tsx  about/  resume/  styleguide/ (dev only)
  components/
    chrome/  hero/  interests/  more-work/  so-far/  footer/
    plates/{bliss,trueflood,fedsentry,studymind,lyra,dither}/
    stage/   (Stage, Plane, InkWake, FooterSim, Travel)
    ui/      (Stamp, Tape, PlateFrame, Ruler)
  lib/
    motion/  (lenis-provider.tsx, gsap.ts, tokens.ts)
    gl/      (shaders, dom-sync.ts, floyd.worker.ts)
    content/ (profile.ts, projects.ts, interests.ts, media.ts)   ← only source of copy, facts and slots
    quality.ts  store.ts  qa.ts
  public/media/ (slots, see 4.7)
  scripts/dither.mjs  scripts/media.mjs  scripts/check-content.mjs
  tests/e2e/
  docs/DECISIONS.md  docs/qa/
```

### 9.3 Rendering
- Server components by default; client islands for motion and canvas.
- The Next 16.5 template enables `cacheComponents`: read the local Next docs before writing any data fetching.
- The stage is a client island in the root layout, so it survives route changes. Heavy exhibits and textures load when within one viewport.
- `useGSAP` with a scope for every GSAP effect; `gsap.matchMedia` for tiers. Call `ScrollTrigger.refresh()` after fonts and lazy media settle. Create pins in page order.

### 9.4 The stage: one WebGL canvas
- **One persistent full-viewport context** for the whole site. Images and video stay real DOM elements for layout, alt text and fallback; each is mirrored by a plane kept in exact step with scroll.
- Layering: the canvas sits above page grounds and below text and UI, with pointer events off. Sections holding planes paint no opaque background over it. Where a DOM sheet must cover planes, as in the footer reveal, clip drawing to the uncovered rectangle.
- Hide the DOM image only after its plane has drawn a frame. On context loss or no WebGL, the DOM plates simply stay.
- Order each tick: Lenis, ScrollTrigger, plane positions, draw. One `gsap.ticker` drives it; check the installed React Three Fiber API for manual frame advance.
- Passes: ink wake (half resolution), footer simulation (only when near), planes, nothing else without a reason.
- DPR capped at 1.5 (1.25 on lite). Skip drawing when nothing changes. Pause when the tab is hidden. Free textures far off screen.
- Touch scrolling can drift from fixed canvases: test early on a real phone, and use the lite rule in 5.7.
- Prove the stage in M2 with a test page before any scene is built on it.

### 9.5 QA hook
`lib/qa.ts` exposes `window.__qa.seek(sceneId, progress)` and `window.__qa.settle()` only in development or with `NEXT_PUBLIC_QA=1`. It scrolls Lenis immediately to the exact position so screenshots are repeatable.

---

## 10. Performance, accessibility, SEO

**Targets (measure and report real numbers; if one is missed, say why)**
- LCP 2.5s or less on throttled mobile; CLS 0.05 or less; INP 200ms or less.
- Home first-load JavaScript about 220KB gzip or less, three.js excluded and lazy.
- 60fps goal on a mid laptop; no long task over 50ms during scroll.
- Images AVIF or WebP with dimensions set. Video muted, lazy, with poster.

**Accessibility (WCAG 2.2 AA)**
- Full keyboard use; visible 3px cobalt focus ring with offset.
- Every drag has a button or input alternative. Targets 44px.
- One `h1`; landmarks; split text keeps an accessible unsplit label.
- Canvases are decorative with text equivalents beside them.
- Reduced motion and Plain view per 5.7.

**SEO**: per-route metadata, JSON-LD `Person`, sitemap, robots, a dithered Open Graph image per project, meaningful HTML without JavaScript.

---

## 11. Tools and skills

Installed by `1_INSTALL_PROMPT.md`.

| When | Use |
|---|---|
| Direction, layout, avoiding generic output | `frontend-design`, `impeccable`, `no-ai-design-slop` |
| Scroll scenes, timelines, React cleanup | `gsap-scrolltrigger`, `gsap-timeline`, `gsap-react`, `gsap-plugins`, `gsap-utils`, `gsap-core` |
| Smooth scroll | `lenis`, `cinematic-gsap-lenis-motion-system` |
| Specific patterns | `scroll-scrubbed-word-reveal`, `horizontal-scroll-scenes`, `dither-background`, `dither-ascii-ink-hover` |
| Interaction feel | `emil-design-eng`, `animate`, `choreograph`, `gestures`, `mobile-native` |
| 3D | `threejs-react-three-fiber`, `threejs-shaders`, `threejs-interaction` |
| Review | `review-animations`, `animation-performance`, `gsap-performance`, `web-design-guidelines`, `vercel-react-best-practices`, `accessibility`, `web-quality-audit` |
| Browser testing | `playwright-cli`, `webapp-testing` |
| Component research | shadcn MCP with the React Bits registry; Playwright MCP |

---

## 12. QA with Playwright

Two tools, two jobs. **playwright-cli** for looking and exploring. **@playwright/test** for repeatable checks.

### 12.1 Looking loop (after every visual change)
Commands were run against a test build. `window.__qa` is the hook from 9.5, built in M2.
```bash
npm run dev                                   # own terminal, port 3100; 3001 belongs to the current site
playwright-cli open http://localhost:3100
playwright-cli resize 1440 900
playwright-cli eval "() => window.__qa.seek('hero', 0.5)"
playwright-cli screenshot --filename=docs/qa/hero-050-1440.png
playwright-cli resize 390 844
playwright-cli screenshot --filename=docs/qa/hero-050-390.png
playwright-cli set-reduced-motion reduce
playwright-cli reload
playwright-cli screenshot --filename=docs/qa/hero-still-390.png
playwright-cli console error
playwright-cli requests
playwright-cli video-start docs/qa/hero.webm
playwright-cli mousewheel 0 600               # repeat to scroll through
playwright-cli video-stop
playwright-cli show --annotate                # owner marks up the live page
```
Open each screenshot and judge it. A saved screenshot nobody looked at is not QA.

### 12.2 Test suite (`tests/e2e`)
| Spec | Asserts |
|---|---|
| smoke | every route 200, no console errors |
| paths | Work, Resume, Contact one click from home |
| keyboard | skip link, tab order, interests gallery, every plate interaction |
| still | reduced motion: no pins, no canvas loop, all content visible |
| layout | no horizontal overflow at 360, 390, 768, 1024, 1440, 1920 |
| a11y | axe scan per route, no serious or critical issues |
| stage | exactly one WebGL context; planes aligned with their DOM boxes after scroll and resize; context loss leaves plates visible |
| footer | E returns by drag, tap and keyboard; copy email works; links are real; simulation idles when off screen |
| media | every empty slot shows a stamped stand-in at final size; a test file dropped in replaces it |
| content | no banned claims; no `/frames/` or `/sequence/` assets requested |
| visual | seeked screenshots of each scene at 390 and 1440 |

Projects: Chromium desktop, Chromium mobile (Pixel), WebKit mobile (iPhone). Emulation is not a real phone: ask the owner to try one before launch.

### 12.3 Every milestone ends with
`npx tsc --noEmit`, `npm run lint`, `npm run build`, `npx playwright test`, screenshots in `docs/qa/<milestone>/`.

---

## 13. Milestones and gates

Stop after every row. Report, ask permission, and wait. **After M0 there is a hard stop: nothing is designed or built until the owner has switched to Astra and says so.**

| # | Scope | Model | Done when |
|---|---|---|---|
| M0 | Install and scaffold | Whatever is selected now | Build, typecheck, lint, smoke test pass |
| M1 | Read everything, challenge the plan, list risks and the M2 and M3 approach. No code | **Astra, high** | Owner approves |
| M2 | Foundation and stage: tokens, type, grid, chrome, content files, media slots, DOM-synced planes, plate shader, ink wake, velocity resolve, `/styleguide` | Astra, high | Stage proven smooth on desktop and a phone |
| M3 | **Hero** | Astra, high | Owner approves the feel from a video and on a phone |
| M4 | **Footer** | Astra, high | Owner approves the recording |
| M5 | **Interests** | Astra, high | Reads as him, not as a template |
| M6 | Plates I to III | Astra, high | Each passes keyboard and still versions |
| M7 | Plates IV to VI, More work, So far | Astra, high | Full home scroll about 3 minutes |
| M8 | Case studies, about, resume, 404, travel transitions | Astra, high | All routes complete |
| M9 | Performance, accessibility, SEO, real devices, unused packages removed | Astra, high | Targets met or explained; section 16 scored; `codex/HANDOFF.md` written for the polish pass |
| M10 | Deploy | Astra, high | Owner approves pointing Vercel's Root Directory at `v3`. Preview first |

Hero and footer come early so both ends set the standard. If time is short: ship M2 to M6 plus a simple work list.

---

## 14. Content bible (the only source of facts)

**Use only this, plus what the linked public repos plainly show. Everything else is `TODO(owner)`.** Source order when they disagree: resume (2026) → owner's GitHub READMEs → owner's LinkedIn posts → older notes in `v2/BUILD_PLAN.md`.

### Person
- Name: **Yadhu Krishna** on the site. **Yeadhu Krishna P** on resume and certificates. Hero moment: YEADHU → YADHU.
- B.Tech Computer Science and Engineering, VIT-AP University, 2023–2027, CGPA 8.45/10. From Calicut (Kozhikode), Kerala.
- Kendriya Vidyalaya, Class XII CBSE, 89%, 2020–2022.
- Line to keep in spirit (v2 notes): "Building intelligent systems from neural architectures to scalable interfaces."
- Email yeadhukrishna.p@gmail.com
- github.com/yaadhuu · linkedin.com/in/yadhu-krishna-6424972bb · LeetCode `yaadhuu` · cosmos.so/yaadhuu · instagram.com/yaadhu__ (from v2 notes)

### Privacy
- The resume has a phone number. **Do not put it on the site, in content files or in the repo** without a clear yes.
- Do not copy the resume PDF into `public/` until the owner approves that exact file (the repo is public).
- Do not publish anything LinkedIn shows only privately, including job-search status.
- Credit teammates as listed here. No teammate photos or profile links without the owner's say.

### Interests
Only one is stated outright: **he likes dither.** His Cosmos saves suggest a taste (2.4) but are not a list of interests.
TODO(owner): 3 to 5 interests, one line each in his words, with media for each.

### Experience (resume)
| Role | Where | When | What he did |
|---|---|---|---|
| Machine Learning Intern | CompileIT, remote | Mar–Jun 2025 | Cleaned and prepared datasets with Pandas and NumPy (missing values, encoding), built reusable preprocessing, trained and evaluated scikit-learn models and connected them to backend REST APIs |
| Data Science and Machine Learning Intern | Zidio Development, remote | Jun–Aug 2025 | Forecast financial time series with ARIMA, SARIMA, Prophet and LSTM; modelled volatility with GARCH; compared with RMSE and MAE; built a dashboard for trends, forecasts, volatility and anomalies |
| Technical Team Member | Null Chapter Club, VIT-AP | Sep 2024–present | Organises technical events, workshops and hackathons (programming, cybersecurity, AI) |
| Open Source Contributor | GirlScript Summer of Code | May–Oct 2025 | From v2 notes, not on the resume. TODO(owner): confirm |

The current root site calls both internships software or full-stack engineering. The resume wins.

### Honors
- **1st place, team ACDC, with Bliss**: MLH Hacktoberfest Hack Day Amaravati (Bliss README). His LinkedIn post calls it first prize at Infinity AI Forage, hosted at VIT-AP as part of that Hack Day: a one-day build by a team of four with Anand Raja, Hrishi Koushal and Midhun Raj J.
- TODO(owner): older notes mention a "fixit" first prize (Nov 2026). Is it this same event? Show one entry until confirmed.

### Certifications (resume)
AWS Certified Cloud Practitioner (also posted on LinkedIn with a Credly badge) · IBM Generative AI Professional Certificate · MATLAB Onramp (MathWorks) · Machine Learning in Production (DeepLearning.AI) · Building LLM Applications with Prompt Engineering (NVIDIA). TODO(owner): verification links.

### Skills (resume)
| Group | Items |
|---|---|
| Languages | Python, SQL, Java, C++, JavaScript |
| Machine learning | Deep learning (CNN, LSTM), time-series forecasting, feature engineering, model evaluation |
| Libraries | scikit-learn, PyTorch, TensorFlow, Pandas, NumPy, Matplotlib, Seaborn, Librosa |
| AI and LLMs | RAG, Hugging Face, LangChain, embeddings, BM25, prompt engineering, Groq API, NLP |
| Software | FastAPI, Flask, REST APIs, MQTT, data structures and algorithms, OOP, CI/CD |
| Data and tools | PostgreSQL, SQLite, ChromaDB, Git, GitHub Actions, Pytest, Docker, AWS |

### LeetCode snapshot, 2026-12-04
227 solved (113 easy, 98 medium, 16 hard) · acceptance 79% · rank 762,245 · 492 submissions and 177 active days in the past year · longest streak 42 days · languages by solved: Java 202, Python3 18, Python 14 · topics include arrays 123, strings 40, hash tables 34, sorting 31, dynamic programming 29, math 25, depth-first search 19, backtracking 9, union-find 9 · 100 Days Badge 2026.

### Featured projects
**Bliss** — "See what your images mean." A 3D galaxy of photos grouped by meaning; plain-words search that shows why a photo matched, with the area highlighted; name people; share a galaxy by QR code without an account; per-user row level security. 768-dimension pgvector embeddings, Gemma 4, SigLIP in the Python pipeline. Next.js, TypeScript, react-three-fiber, Supabase, Cloudinary, Render. README reports 92.8% on 69 hand-checked images (Python pipeline). Live https://bliss-cmmx.onrender.com/ (first load can take up to a minute). Code https://github.com/yaadhuu/bliss. Not on the resume.

**TrueFlood** — simulated ESP32 (Wokwi) → MQTT → Flask and SQLite → alerts and a live dashboard. Rules decide alerts and give reasons; the model only advises. Random Forest on 19 years of real USGS data (gauge 05389500, Mississippi at McGregor, Iowa), 2 days ahead: F1 0.90, recall 99%, against a persistence baseline at F1 0.85, with time-series cross-validation. On the demo-data track the forest loses to persistence (0.46 against 0.71 macro-F1). Data-drift check, WhatsApp alerts with SMS fallback, 38 tests in CI, Docker. Built with Farukh Hussain. Code https://github.com/yaadhuu/TrueFlood

**FedSentry** (capstone, from v2 notes, not on the resume) — federated intrusion detection on Edge-IIoTset: LightGBM triage, federated three-stream network, open-set zero-day gate; FedAvg, FedProx, FedAvgM; differential-privacy noise; robust aggregation against label-flip poisoning; FastAPI dashboard. v9 quick run: cascade macro-F1 0.764, benign false positive rate 0.98%. TODO(owner): confirm status of the v10 run and give the repo link. Show no figure until confirmed.

**StudyMind AI** — questions over your PDFs with page citations. 500-character chunks, MiniLM embeddings, hybrid vector and BM25 retrieval with reciprocal rank fusion, top 3 chunks, Llama 3.3 70B through Groq. Four modes: Q&A, quiz, summary, simple explanation. Evaluated with recall@3 and MRR on a 33-question test set; 12 tests in CI. FastAPI, PyMuPDF, ChromaDB. No live demo. Code https://github.com/yaadhuu/pdf-summarizer-Ai

**Lyra** — piano audio to MIDI. 84-bin Constant-Q spectrograms to 88 keys with a CNN-BiLSTM-attention model in PyTorch, trained on OMAPS; weighted loss because only about 2% of labels are positive. Validation: 0.53 frame-level F1, 0.67 precision. Never 93%. Code https://github.com/yaadhuu/Lyra-Audio_to_MIDI-Converter (note the underscore; the similarly named hyphenated repo is a fork, do not link it).

**Dithering Web** — upload an image and turn continuous tone into pixel patterns in the browser. Code https://github.com/yaadhuu/Dithering-software. The README's Vercel link opened a Vercel login page on 2026-12-04: do not link it until the owner gives a public URL.

### More work
- **CompParity** — compensation data normalised to a shared 8-level ladder, P25/P50/P75, deduplication. Next.js 16, TypeScript, Prisma, Neon, Vercel. Live https://comp-parity-main.vercel.app · Code https://github.com/yaadhuu/comp-parity
- **Ozilly** — content-based movie recommender, cosine similarity, 18 recommendations with TMDB posters, Streamlit. Live https://weds2isikahulmykbeldox.streamlit.app/ · Code https://github.com/yaadhuu/ozilly
- **Multilingual OCR assistive glasses** — team project for visually impaired users: OpenCV, PaddleOCR (15+ languages), YOLO/CNN, FastText, text to speech. With Aswin M Raj Narayanan, Abhinav S P, Adithya Mohanan and Devanand M (his LinkedIn post). TODO(owner): his own part.
- **PrimeTrade.ai CLI** — Binance Futures **Testnet** command line tool: market, limit, stop-limit; Pydantic validation; layered services; pytest. TODO(owner): confirm the repo is https://github.com/yaadhuu/primetrade.ai
- **DevOS** — tasks, notes and focus sessions on an Express API with a Neo4j graph and a Cypher query browser. Code https://github.com/yaadhuu/DevOs

Check every link and claim against its repo before launch; report dead or unsupported ones, do not remove them silently.

---

## 15. What the owner must supply
None of this blocks the build: stand-ins hold each place.

1. Portrait photo (brief in 7.1) → `public/media/me/portrait.jpg`. **Most important.**
2. His 3 to 5 interests, one line each in his words, with photos, art or clips → `public/media/interests/<name>/`.
3. Avatar → `public/media/me/avatar.png`.
4. Project screenshots and videos → `public/media/<slug>/`, including the Bliss demo video and event photos.
5. 3 to 5 lines about himself.
6. Decision on the resume PDF and phone number; a copy without the phone if preferred.
7. Confirmations: GirlScript role, "fixit" prize, FedSentry status and repo, PrimeTrade.ai repo, his part in the OCR glasses.
8. A public URL for Dithering Web.
9. Approval of copy, colours and the final deploy.

---

## 16. Self-scoring checklist (before submitting anywhere)

**Design (40)**: clean and premium at a glance (3.6) · nothing resembles the earlier builds · one idea visible in every section · grid holds at all widths · type hierarchy obvious at a glance · each scene works as a still poster · nothing looks like a library default.

**Usability (30)**: recruiter path under 40s · no scroll trap, skip works · keyboard complete · phone feels designed for phone · nothing waits on animation to be readable.

**Creativity (20)**: ink wake, slow-down-to-see and footer are memorable · no cliché geometry or AI filler anywhere · each plate teaches how the project works by letting you do it.

**Content (10)**: every claim true and checkable · limits stated · no placeholder text left · `media:check` shows no unplanned stand-in.

Ask three people who have not seen it: "What do you remember?" If none say the dither, the ink wake, the footer or one of his interests, the signature is not strong enough yet.
