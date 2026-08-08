# PASS 3 — Name correction mark · hero detail · scroll performance

Prerequisite: PASS-2.md is done and the build is green.

Work one step at a time. After each step: run the checkpoint, report the
result, and **STOP**. Wait to be told to continue.

Scope: `components/overlay/Overlay.tsx` (Part A),
`components/canvas/ScrollyCanvas.tsx` and
`components/layout/LenisProvider.tsx` (Part B).

**This file explicitly overrides the standing "do not touch
ScrollyCanvas.tsx" rule from PASS-1.md and PASS-2.md, for Part B only.**
Nothing outside Part B's listed changes is authorised there.

---

## PROVENANCE (anti-hallucination)

- The name fact — official spelling "Yeadhukrishna" / "Yeadhu Krishna",
  informal/preferred "Yadhu Krishna" — was given directly by the site's
  owner in chat. Not inferred, not looked up.
- "VIT" in the masthead line is not new information — it already
  appears in the site's own `lib/data.ts`, `EXPERIENCE` array, entry
  `'Null Chapter (VIT)'`. Confirm with
  `grep -n "VIT" lib/data.ts` before Step A2.
- "Final-year" was stated directly by the owner in chat.
- Do not invent a graduation year, a degree name, or a department. Use
  exactly "Final-year CS · VIT" as given in Step A2 — nothing more
  specific.

---

# PART A — Name correction mark + masthead detail

## STEP A0 — Close a token gap from Pass 1

`Overlay.tsx`'s hero name still hardcodes `text-white` / `text-white/90`.
Pass 1 changed `--text-primary` from `#fafafa` to the warmer `#f5f0e8`,
but this component was never wired to the variable, so the biggest text
on the page never picked up the retint.

In the **non-reduced-motion** name block only (leave the reduced-motion
fallback branch alone — Step A3 handles it separately), change:

```tsx
className="block text-white/90 font-extralight"
```
to
```tsx
className="block text-[var(--text-primary)]/90 font-extralight"
```

and:
```tsx
className="relative inline-block text-white font-black"
```
to
```tsx
className="relative inline-block text-[var(--text-primary)] font-black"
```

**Checkpoint:** build succeeds. If the `/90` opacity modifier on the
arbitrary CSS variable does not visually apply (check devtools — the
computed color should not be flat pure white), replace it with an inline
style instead: `style={{ color: "var(--text-primary)", opacity: 0.9 }}`
merged into the existing `style` prop on that span. Report which path
you used.

**STOP.**

---

## STEP A1 — Add the correction components

Add these two components to `Overlay.tsx`, near the existing
`RoughUnderline` / `Rule` component (same file, same pattern — an SVG
absolutely positioned within a `relative` parent span, driven by
`useTransform` on the shared `progress` value).

```tsx
/* ── Correction mark ──────────────────────────────────────────────
 * The one deliberate hand-drawn line on the site. Everywhere else —
 * gridlines, the KRISHNA rule, all hairlines — is dead straight. This
 * is the single earned exception: a real correction, not decoration.
 * Struck-through official spelling; the name everyone actually uses,
 * written in above it, like a margin note on a proof. ─────────────── */
function CorrectionStrike({ progress }: { progress: MotionValue<number> }) {
  const pathLength = useTransform(progress, [0.30, 0.38], [0, 1]);
  return (
    <motion.svg
      viewBox="0 0 300 20"
      fill="none"
      className="absolute inset-0 w-full h-full pointer-events-none"
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <motion.path
        d="M4 11 C 50 6, 90 15, 140 9 C 190 4, 230 14, 260 8 C 275 6, 288 10, 296 9"
        stroke="var(--accent)"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        style={{ pathLength }}
      />
    </motion.svg>
  );
}

function Correction({ progress }: { progress: MotionValue<number> }) {
  const opacity = useTransform(progress, [0.36, 0.44], [0, 1]);
  const y = useTransform(progress, [0.36, 0.44], [8, 0]);
  return (
    <motion.span
      style={{ opacity, y }}
      className="absolute -top-[0.5em] left-[4%] text-[0.3em] font-serif italic text-[var(--accent)] select-none"
    >
      Yadhu
    </motion.span>
  );
}
```

Use the same `MotionValue`, `useTransform`, `motion` imports already at
the top of the file — no new imports needed.

**Do not use "YADHU" in caps for the correction.** Lowercase "Yadhu" is
deliberate: the struck-through word is the shouted, official,
all-caps record; the correction is the quiet, human, mixed-case
version. That contrast is the point.

**Do not change the stroke colour to red or introduce any new colour
token.** The accent (`var(--accent)`) is the site's only accent by
design; reuse it here rather than adding a second one.

**Checkpoint:** build succeeds, no unused-import or type errors. Nothing
visually changes yet — these components aren't mounted until Step A2.

**STOP.**

---

## STEP A2 — Mount the correction on "YEADHU"

Find the "YEADHU" span (now using `text-[var(--text-primary)]/90` from
Step A0). Change its className from `block` to `relative inline-block`
so the absolutely-positioned children size against it, and mount the
two new components inside it, after the text:

```tsx
<span
  className="relative inline-block text-[var(--text-primary)]/90 font-extralight"
  style={{ fontSize: "clamp(3.5rem, 12vw, 10rem)" }}
>
  YEADHU
  <CorrectionStrike progress={progress} />
  <Correction progress={progress} />
</span>
```

Then add the masthead line. Find the existing ambient index element:

```tsx
<div className="absolute top-8 left-8 md:left-12 z-20">
  <span className="font-mono text-[9px] tracking-[0.2em] text-white/20 select-none">
    YK · MMXXV
  </span>
</div>
```

Replace with a two-line stack, and warm the colour token at the same
time:

```tsx
<div className="absolute top-8 left-8 md:left-12 z-20 flex flex-col gap-1">
  <span className="font-mono text-[9px] tracking-[0.2em] text-[var(--text-muted)] select-none">
    YK · MMXXV
  </span>
  <span className="font-mono text-[9px] tracking-[0.2em] text-[var(--text-muted)] select-none">
    Final-year CS · VIT
  </span>
</div>
```

**Checkpoint:** scroll the hero from 0 to ~0.5. Report, specifically:
- Does the strike draw in cleanly between roughly 30–38% scroll?
- Does "Yadhu" land legibly above "YEADHU" without clipping off the top
  of the viewport, at both ~1440px and ~375px width? If it clips or
  overlaps badly at either size, report it — do not silently change the
  timing ranges or the copy to paper over a positioning problem; adjust
  only the `-top-[0.5em] left-[4%]` and `text-[0.3em]` values on
  `Correction` until it sits cleanly, and say what you changed.
- Does the masthead two-line stack fit without wrapping at 375px width?

**STOP.**

---

## STEP A3 — Reduced-motion parity

The reduced-motion fallback branch (the `if (reducedMotion) return (...)`
block) must also reflect the corrected name, since it's a static summary
of the same information — not the animated sequence.

Change its heading from:

```tsx
<span className="block text-5xl md:text-7xl font-light text-white/85">
  YEADHU
</span>
<span className="block text-5xl md:text-7xl font-bold text-white">
  KRISHNA.
</span>
```

to:

```tsx
<span className="block text-5xl md:text-7xl font-light text-[var(--text-primary)]/85">
  Yadhu
</span>
<span className="block text-5xl md:text-7xl font-bold text-[var(--text-primary)]">
  Krishna.
</span>
```

No strike animation here — reduced motion means no animation, so show
the corrected name directly rather than performing the correction.

**Checkpoint:** with `prefers-reduced-motion: reduce` set in devtools,
reload and confirm it renders "Yadhu Krishna." statically, no crash.
(Pass 1 Task 0 fixed the hooks-order crash in this branch — verify it
still holds after this edit.)

**STOP.**

---

# PART B — Scroll performance

Two real, specific bugs in `ScrollyCanvas.tsx`, not general tuning
advice. Both are safe, scoped, and testable.

## STEP B1 — Cap devicePixelRatio

`devicePixelRatio` is currently read raw and unclamped in two places:
once in `handleResize` (sizes the canvas), once in `drawImage` (converts
canvas pixels back to CSS pixels for the draw math). On a 3x-DPR device
this means drawing to a canvas with 9x the pixel count of a 1x screen,
every scroll-driven frame, for the full 600vh section — the most likely
cause of the lag.

Add near the top of the file, after the `getBreakpoint` function:

```ts
function getDPR() {
  return Math.min(window.devicePixelRatio || 1, 2);
}
```

Then replace **both** occurrences of:
```ts
const dpr = window.devicePixelRatio || 1;
```
with:
```ts
const dpr = getDPR();
```

**Both call sites must change together.** If only one is updated, the
canvas's stored pixel size and the draw math's coordinate scale will
disagree, and the frame will render at the wrong size or position.
Verify with `grep -n "devicePixelRatio" components/canvas/ScrollyCanvas.tsx`
— it should appear only once now, inside `getDPR`.

**Checkpoint:** build succeeds. On a high-DPI display (or devtools
device emulation at 3x), confirm the hero frame still fills the
viewport correctly with no visible misalignment or blur.

**STOP.**

---

## STEP B2 — Opaque canvas context

The canvas always fully covers the viewport (the cover-fit draw math
guarantees this) and the page background beneath it is fully opaque, so
the browser doesn't need to composite transparency for it. Declaring
that up front lets the browser skip that work.

Both `getContext("2d")` calls (`drawImage` and `handleResize`) — add the
option:

```ts
canvas?.getContext("2d", { alpha: false })
```

and

```ts
canvas.getContext("2d", { alpha: false })
```

**Checkpoint:** build succeeds. Confirm no visual change — canvas should
look identical, just render marginally cheaper.

**STOP.**

---

## STEP B3 — Coalesce draws to one per animation frame

Currently `drawImage`/`loadWindow` are called directly inside the
`useMotionValueEvent(frameIndex, "change", ...)` callback. Under Lenis's
smoothing this can fire more than once before the next paint, wasting
redraws that never reach the screen. Coalesce to at most one draw per
animation frame:

Replace:

```tsx
useMotionValueEvent(frameIndex, "change", (latest) => {
  const frame = Math.round(latest);
  if (frame !== currentFrameRef.current) {
    currentFrameRef.current = frame;
    loadWindow(frame, currentBp);
    drawImage(frame, currentBp);
  }
});
```

with:

```tsx
const rafIdRef = useRef<number | null>(null);
const pendingFrameRef = useRef<number | null>(null);

useMotionValueEvent(frameIndex, "change", (latest) => {
  pendingFrameRef.current = Math.round(latest);
  if (rafIdRef.current == null) {
    rafIdRef.current = requestAnimationFrame(() => {
      rafIdRef.current = null;
      const frame = pendingFrameRef.current;
      if (frame !== null && frame !== currentFrameRef.current) {
        currentFrameRef.current = frame;
        loadWindow(frame, currentBp);
        drawImage(frame, currentBp);
      }
    });
  }
});

useEffect(() => {
  return () => {
    if (rafIdRef.current != null) cancelAnimationFrame(rafIdRef.current);
  };
}, []);
```

`useRef` and `useEffect` are already imported in this file.

**Checkpoint:** build succeeds. Scroll the hero fast and slow; frames
should still track scroll position accurately, just with fewer wasted
draws. Report whether fast scrolling still feels responsive (it should
— this coalesces to the browser's own paint rate, ~60fps, not slower).

**STOP.**

---

## STEP B4 — Optional tuning (report, don't apply without confirmation)

Two smaller, taste-dependent levers. **Report your assessment of both,
but do not change either without being told to proceed** — they trade
off feel, not just performance, and that's a judgment call for the
site's owner, not this pass.

1. In `Overlay.tsx`, `nameBlur` animates `filter: blur()` from 12px to
   0px and back. Animated CSS blur is expensive to repaint, though it's
   only active in two narrow scroll windows (10–20% and 45–55%), not
   the full 600vh. Lowering the max to `[6, 0, 0, 6]` would cut that
   cost roughly in half with a subtler focus-pull effect.
2. In `LenisProvider.tsx`, `duration: 1.4` is on the slower end for
   Lenis smoothing. A shorter duration (~1.0–1.1) would feel snappier
   and more directly connected to input, at the cost of some of the
   current cinematic drift.

**STOP after reporting. Do not apply either without confirmation.**

---

## FINAL VERIFICATION

1. `npx tsc --noEmit` — clean.
2. `npm run build` — succeeds.
3. `git diff --stat` — only `Overlay.tsx`, `ScrollyCanvas.tsx`,
   optionally `LenisProvider.tsx` (Step B4 only, and only if confirmed).
4. `grep -n "devicePixelRatio" components/canvas/ScrollyCanvas.tsx` —
   exactly one match, inside `getDPR`.
5. `grep -n "YADHU\b" components/overlay/Overlay.tsx` — no match (the
   correction must be "Yadhu", not "YADHU").

Report, briefly:
- Does scrolling feel noticeably smoother than before this pass?
- Anything broken but out of scope.

---

## OUT OF SCOPE

- Converting `public/frames/*.jpg` to WebP. This is a real, separate
  lever for the same lag complaint — large JPGs at three breakpoints
  cost real decode time — but it's an asset-pipeline job, not a code
  change, and belongs in its own pass.
- Any change to `FRAME_COUNT`, `WINDOW_SIZE`, the breakpoint system, or
  the sticky/600vh structure.
- Any section outside the hero.
- Adding any new npm dependency.
