# PASS 2 — Hero (copy + typography)

**This file supersedes any earlier hero prompt. Ignore previous versions.**

Prerequisite: `PASS-1.md` and `PASS-1B.md` are done and the build is green.

Work **one step at a time**. After each step: run the checkpoint, report
the result, and **STOP**. Do not begin the next step until told to
continue. There is no time pressure on this task.

Scope is three files:
`components/overlay/Overlay.tsx`, `app/layout.tsx`, `tailwind.config.ts`
— plus two deletions in Step 7.

---

## WHAT THE HERO HAS TO DO

600vh of scroll-linked canvas playing a 144-frame portrait sequence. The
overlay text is choreographed against the same `scrollYProgress` that
scrubs the frames, so copy and footage move together.

The hero makes three moves and stops:

1. **Who** — the name.
2. **What** — a one-sentence thesis about the kind of engineering.
3. **Proof** — three real projects, stated as transformations, in mono.

It deliberately does **not** state a job title. The person is a
final-year CS student with internships but no professional AI/ML role.
"Evidence, not title" is the whole strategy here — do not add
"AI Engineer", "ML Engineer", "Agentic AI", or any similar label
anywhere in the hero, in any step, for any reason.

---

## ANTI-HALLUCINATION RULES

This is the most-read copy on the site. One invented fact is worse than
doing nothing.

1. **Facts come only from `lib/data.ts` and the approved strings in Step 3.**
2. **`lib/constants.ts` is NOT a copy source.** It holds a second, older,
   contradictory `PROJECTS` / `EXPERIENCE` / `CERTIFICATIONS`, plus an
   unused `SCROLL_COPY` array of old draft taglines. Read it only for
   `FRAME_COUNT`.
3. **`content.ts` is dead** — imported nowhere. Do not read or revive it.
4. **Never invent:** metrics, percentages, accuracy or F1 figures, model
   names, dataset names, dates, employers, titles, user counts, awards.
5. **No claim-making adjectives:** no "cutting-edge", "state-of-the-art",
   "advanced", "innovative", "passionate", "seamless".
6. **Step 3 strings are verbatim.** Do not paraphrase, extend, shorten,
   or improve them. If you think one is wrong, stop and say so.

---

## HARD CONSTRAINTS

1. **Zero changes to `components/canvas/ScrollyCanvas.tsx`.** Not
   `FRAME_COUNT`, `WINDOW_SIZE`, `loadWindow`, `drawImage`, the
   breakpoint system, the 600vh container, or the sticky wrapper.
2. **No scroll range changes** except the two lines given in Step 4.
   Ranges are shared with the frame scrub; shifting them desyncs copy
   from footage.
3. **No new dependencies.** Instrument Serif comes from
   `next/font/google`, already in use.
4. **Nothing outside the hero changes.**
5. **The reduced-motion branch must carry the same three moves** — name,
   thesis, proof — statically.

---

## STEP 0 — Verify starting state

Run and report:

```
git status --short
npx tsc --noEmit
grep -rn "GeistSans" app components | head
grep -rn "font-sans" app components | wc -l
grep -rn "font-mono" app components | wc -l
```

Expected: clean tree, no TS errors, `font-sans` used ~3 times,
`font-mono` used ~17 times. If `font-sans` count is much higher than 3,
**stop and report** — Step 1 assumes it is small.

**STOP.**

---

## STEP 1 — Font swap (net zero families)

Four families are loaded: Geist Sans, Geist Mono, Archivo, Space Grotesk.
Geist Sans is barely used. Replace it with Instrument Serif — count stays
at four.

`app/layout.tsx`:

- Remove the `GeistSans` import and its `.variable` from the body class.
- **Keep `GeistMono`.**
- Extend the Google fonts import:

```tsx
import { Archivo, Space_Grotesk, Instrument_Serif } from "next/font/google";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
});
```

- Add `${instrumentSerif.variable}` to the body className.

`tailwind.config.ts`, in `fontFamily`:

- `sans: ["var(--font-geist-sans)"]` → `sans: ["var(--font-space)"]`
  (Space Grotesk is already the de facto body face at ~44 uses)
- Keep `mono: ["var(--font-geist-mono)"]`
- Add `serif: ["var(--font-instrument)"]`

**Checkpoint:** `npm run build` succeeds;
`grep -rn "GeistSans\|font-geist-sans" app components tailwind.config.ts`
returns nothing. Report whether body text visibly changed.

**STOP.**

---

## STEP 2 — Straighten the underline

`Overlay.tsx` has a `RoughUnderline` component drawing a wobbly
hand-drawn SVG path under "KRISHNA." It contradicts the hairline system
from Pass 1.

- Rename the component `RoughUnderline` → `Rule` (update its usage).
- Replace the `<motion.path>` `d` with `"M0 6 L220 6"`.
- `stroke` → `var(--accent)`, `strokeWidth` → `1`.
- Keep everything else: same `viewBox`, same `pathLength` transform over
  `[0.25, 0.35]`, same `strokeLinecap`, same `aria-hidden`.

**Checkpoint:** build passes; the underline draws left-to-right between
scroll progress 0.25 and 0.35.

**STOP.**

---

## STEP 3 — Copy (VERBATIM)

### Scene 02 — name: UNCHANGED

`YEADHU` / `KRISHNA.` keep their extralight/black contrast and
`clamp(3.5rem, 12vw, 10rem)` sizing. Do not touch.

### Scene 03 left — thesis

Replaces `AI/ML & / Full-Stack / Engineering.`

```
Systems that turn
noisy signal
into structure.
```

`signal` is set in italic Instrument Serif at the accent colour.
Because Instrument Serif runs optically larger than Archivo Light at the
same size, set the `<em>` to `text-[0.92em]` so it matches visually.

```tsx
<p className="font-archivo text-2xl md:text-3xl lg:text-5xl font-light tracking-[-0.03em] text-text-primary/85 leading-[1.1]">
  Systems that turn<br />
  noisy{" "}
  <em className="font-serif italic text-[0.92em] text-[var(--accent)]">
    signal
  </em>
  <br />
  into structure.
</p>
```

Keep the existing left positioning, `discOpacity` / `discX`, and `z-20`.

### Scene 03 right — evidence index

Replaces the `Building intelligent systems…` paragraph.

Three rows. Every one is supported by the real GitHub repo descriptions:

```
OCR      mixed-script scans → text
AUDIO    piano .wav → MIDI notes
RECSYS   sparse ratings → ranked titles
```

```tsx
<div className="flex flex-col gap-2 md:gap-3 items-end">
  {[
    { k: "OCR",    v: "mixed-script scans → text" },
    { k: "AUDIO",  v: "piano .wav → MIDI notes" },
    { k: "RECSYS", v: "sparse ratings → ranked titles" },
  ].map(({ k, v }) => (
    <div key={k} className="flex items-baseline gap-3 md:gap-4">
      <span className="font-mono text-[9px] md:text-[10px] uppercase tracking-[0.25em] text-[var(--accent)]">
        {k}
      </span>
      <span className="font-mono text-[10px] md:text-xs tracking-[0.05em] text-text-secondary whitespace-nowrap">
        {v}
      </span>
    </div>
  ))}
</div>
```

Widen the container so rows don't wrap: replace
`max-w-[200px] md:max-w-[280px]` with `max-w-[240px] md:max-w-none`.

Keep the existing right positioning, `stmtOpacity` / `stmtX`, and `z-20`.

**Exactly three rows.** NeuroBridge is deliberately excluded from the
hero — do not add a fourth.

### Scene 04 — scroll CTA: UNCHANGED

Leave `ScrollCTA` alone. Do not add an availability or status line here;
the vignette ramps to 0.85 opacity by progress 0.9 and Scene 04 is a
transition, not a content slot.

**Checkpoint:** build passes. Report how the three rows render at
1440px, 1024px and 768px — specifically whether any row wraps.
**If a row wraps, report it. Do not shorten the approved copy to fix it.**

**STOP.**

---

## STEP 4 — Choreography

The only range change in this pass. The index takes longer to read than
the paragraph it replaced, so it needs more time on screen.

```tsx
// was [0.52, 0.60, 0.82, 0.92]
const stmtOpacity = useTransform(progress, [0.52, 0.62, 0.86, 0.94], [0, 1, 1, 0]);
const stmtX       = useTransform(progress, [0.52, 0.62, 0.86, 0.94], [40, 0, 0, 20]);
```

Do **not** change `nameOpacity`, `nameScale`, `nameBlur`, `discOpacity`,
`discX`, `ctaOpacity`, or `vignetteOpacity`.

**Checkpoint:** scroll the hero end to end. Report whether the index is
still legible as the vignette closes past 0.86.

**STOP.**

---

## STEP 5 — FrameCounter

It hardcodes `Math.round(v * 143)`. Import `FRAME_COUNT` from
`@/lib/constants` and use `Math.round(v * (FRAME_COUNT - 1))`.

This is the only permitted use of `lib/constants.ts` in this pass.

**Checkpoint:** counter reads `000` at the top and `143` at the bottom.

**STOP.**

---

## STEP 6 — Reduced-motion branch

The static fallback currently shows the name plus
`"AI/ML & Full-Stack Engineering."` — replace so it carries all three
moves, with no transforms and no animation:

- **Name** — unchanged markup.
- **Thesis** — the Step 3 three-line string including the italic serif
  `signal`, at `text-2xl md:text-3xl`.
- **Proof** — the same three mono rows, centred rather than right-aligned.

**Checkpoint:** set `prefers-reduced-motion: reduce` in devtools, reload,
confirm the fallback renders all three and does **not** crash. (Pass 1
Task 0 fixed the hooks bug that used to crash this branch — verify it
still holds.)

**STOP.**

---

## STEP 7 — Delete dead copy

Both are imported nowhere. Verify with grep **before** deleting; if
either returns a hit, do not delete — report instead.

- `content.ts` at repo root — check `grep -rn "@/content" app components lib`
- The `SCROLL_COPY` export inside `lib/constants.ts` — check
  `grep -rn "SCROLL_COPY" app components lib`. Delete only that export,
  not the file.

**Checkpoint:**
`grep -rn "Code is my canvas\|Building intelligent systems" .` returns
nothing outside `.git`.

**STOP.**

---

## FINAL VERIFICATION

1. `npx tsc --noEmit` — clean
2. `npm run build` — succeeds
3. `git diff --stat` — only `Overlay.tsx`, `layout.tsx`,
   `tailwind.config.ts`, `lib/constants.ts`, deleted `content.ts`.
   **`ScrollyCanvas.tsx` must show zero changes.**
4. `grep -rin "ai engineer\|ml engineer\|agentic" components/overlay/` —
   must return nothing

Then report:

- Does the italic serif `signal` sit on the same baseline as the Archivo
  around it?
- Any row wrapping at 768px?
- Anything broken but out of scope?

---

## OUT OF SCOPE

- Any section other than the hero
- Frame assets, WebP conversion, `public/sequence/`
- Inverting About to a light section
- The `Projects` case-study pages
- Unifying the duplicate `PROJECTS` arrays
- `app/api/contact/route.ts`
