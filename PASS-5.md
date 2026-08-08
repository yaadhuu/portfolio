# PASS 5 — Kinetic name correction (letter deletion + reflow)

Prerequisite: PASS-2.md is done. PASS-3.md may or may not have been run
— Step 1 below handles both cases via a grep check first.

**This supersedes Pass 3's name-correction design (the permanent strike
+ margin-note "Yadhu").** That approach is being replaced, not kept
alongside this one — they are visually incompatible in the same scene.

Work one step at a time. After each step: run the checkpoint, report the
result, and **STOP**. Wait to be told to continue.

Scope: `components/overlay/Overlay.tsx` only.

---

## THE CONCEPT

"YEADHU" splits into six individual letters. When scroll crosses a
threshold, the **E** is removed — not faded on top of a static
strikethrough, but actually deleted from the layout, with the
neighbouring letters animating into the gap it leaves, the way text
closes up when you delete a character mid-word. "YADHU" is the letters
that were already there, minus one.

The sequence has two beats, in order, not simultaneous:
1. A quick hand-drawn X draws over the E (~250ms).
2. The E vanishes and the row springs shut around the gap (~300ms).

Scrolling back up restores E immediately, with no staged delay — an
undo should feel instant, not like the delete animation playing in
reverse.

This is a discrete, threshold-triggered moment (state toggles once when
scroll crosses ~32%), not a continuous scroll-scrub like the rest of the
choreography. That's intentional: a deletion is a discrete event: trying
to tie letter-width continuously to scroll position would look like the
letter is being dragged, not deleted.

---

## STEP 1 — Remove Pass 3's correction components (if present)

Check first:

```bash
grep -n "CorrectionStrike\|function Correction\b" components/overlay/Overlay.tsx
```

**If this returns matches:** remove the `CorrectionStrike` and
`Correction` component definitions entirely, and remove their usage
(`<CorrectionStrike progress={progress} />` and
`<Correction progress={progress} />`) from inside the "YEADHU" span. Do
not remove anything else Pass 3 added (the `getDPR` performance work in
`ScrollyCanvas.tsx` is unrelated and untouched by this pass).

**If this returns no matches:** Pass 3 wasn't run, or was run before
this feature existed. Nothing to remove — proceed to Step 2.

**Do not touch** Step A0's token fix (`text-[var(--text-primary)]`) or
Step A3's reduced-motion branch from Pass 3 if present — both are
correct and compatible with what follows. Step A3 in particular already
shows "Yadhu Krishna." statically for reduced-motion users, which is
exactly right for this new approach too: reduced motion means no
animation, so show the end state directly. No further change needed
there.

**Checkpoint:** build succeeds. Report whether Pass 3's components were
found and removed, or absent.

**STOP.**

---

## STEP 2 — Add the KineticName component

Add this component to `Overlay.tsx`. It needs `useState`, `useRef`,
`useEffect` from React (add to the existing React import if not already
present) and `AnimatePresence` from `framer-motion` (add to the existing
framer-motion import — `useTransform`, `useScroll`, `MotionValue`,
`motion` are already imported; add `AnimatePresence` and
`useMotionValueEvent` to that same import if `useMotionValueEvent` isn't
already there from earlier passes).

```tsx
/* ── Kinetic name correction ──────────────────────────────────────
 * "YEADHU" splits into individual letters. At ~32% scroll, the E is
 * removed — not covered up, actually deleted — and the neighbouring
 * letters spring into the gap it leaves, the way text closes up when
 * you delete a character. A quick hand-drawn X marks the moment just
 * before the letter goes. Scrolling back up restores it instantly.
 * ─────────────────────────────────────────────────────────────── */
function KineticName({ progress }: { progress: MotionValue<number> }) {
  const [ePresent, setEPresent] = useState(true);
  const [flashMark, setFlashMark] = useState(false);
  const removeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const flashTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useMotionValueEvent(progress, "change", (v) => {
    const shouldRemove = v >= 0.32;

    if (shouldRemove && ePresent) {
      setFlashMark(true);
      if (removeTimeoutRef.current) clearTimeout(removeTimeoutRef.current);
      removeTimeoutRef.current = setTimeout(() => setEPresent(false), 250);
      if (flashTimeoutRef.current) clearTimeout(flashTimeoutRef.current);
      flashTimeoutRef.current = setTimeout(() => setFlashMark(false), 450);
    } else if (!shouldRemove && !ePresent) {
      if (removeTimeoutRef.current) clearTimeout(removeTimeoutRef.current);
      if (flashTimeoutRef.current) clearTimeout(flashTimeoutRef.current);
      setFlashMark(false);
      setEPresent(true);
    }
  });

  useEffect(() => {
    return () => {
      if (removeTimeoutRef.current) clearTimeout(removeTimeoutRef.current);
      if (flashTimeoutRef.current) clearTimeout(flashTimeoutRef.current);
    };
  }, []);

  const spring = { type: "spring", stiffness: 300, damping: 30 } as const;
  // Reapplies the site's own existing -0.04em tracking (already used on
  // the parent h1) via explicit per-letter margin. CSS letter-spacing on
  // a flex row does not add space between block-level children — this
  // is the mechanism that actually works. See checkpoint below re:
  // whether the value needs tightening once you can see it rendered.
  const letterStyle = { marginRight: "-0.01em" } as const;

  return (
    <span className="inline-flex">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span key="Y" layout transition={spring} style={letterStyle} className="inline-block">
          Y
        </motion.span>

        {ePresent && (
          <motion.span
            key="E"
            layout
            initial={{ opacity: 0, scale: 0.3 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.3, transition: { duration: 0.3 } }}
            transition={spring}
            style={letterStyle}
            className="relative inline-block"
          >
            E
            {flashMark && (
              <motion.svg
                viewBox="0 0 36 52"
                className="absolute inset-0 w-full h-full pointer-events-none"
                aria-hidden="true"
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
              >
                <motion.path
                  d="M8 6 L30 46 M28 6 L6 46"
                  stroke="var(--accent)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                />
              </motion.svg>
            )}
          </motion.span>
        )}

        {["A", "D", "H", "U"].map((l) => (
          <motion.span key={l} layout transition={spring} style={letterStyle} className="inline-block">
            {l}
          </motion.span>
        ))}
      </AnimatePresence>
    </span>
  );
}
```

**Do not change the stroke colour** of the X mark from `var(--accent)`,
and do not introduce a new colour token — same rule as every prior
pass: one accent, reused, not a second "correction red."

**Do not use "YADHU" in caps anywhere** — there is no separate corrected
word here; the letters that remain after E is removed already spell it.

**STOP.**

---

## STEP 3 — Mount it

Find the "YEADHU" span (the one whose text content is currently the
literal string `YEADHU`, possibly still with Pass 3's now-removed
`CorrectionStrike`/`Correction` children per Step 1). Replace its text
content:

```tsx
<span
  className="relative inline-block text-[var(--text-primary)]/90 font-extralight"
  style={{ fontSize: "clamp(3.5rem, 12vw, 10rem)" }}
>
  <KineticName progress={progress} />
</span>
```

Font size, weight, and colour are inherited by the letters from this
wrapping span — do not repeat them on each individual letter.

**Checkpoint:** scroll from 0 to ~0.5. Report:
- Does the X draw cleanly over the E around 32% scroll, then does the E
  vanish and the remaining letters spring together into "YADHU" shortly
  after?
- Scrolling back up past 32% — does it restore to "YEADHU" instantly,
  without replaying the staged delay?
- Does the reflow look like a clean spring settle, or does it look
  glitchy/jumpy? If jumpy, it's most likely the `layout` prop missing
  from one of the always-rendered letters — verify all five non-E
  letters have `layout` set.

**STOP.**

---

## STEP 4 — Kerning check (visual, not prescriptive)

The `marginRight: "-0.01em"` value is a conservative starting point, not
a verified-correct one — true OpenType kerning between YEADHU's letters
is lost once they're split into separate elements, and no CSS property
fully restores it.

Compare the rendered word, both before and after the E is removed,
against how tight the original single-text-node "YEADHU" looked (check
git history or Pass 2's rendering if unsure). If letters read as
visibly looser than before, increase the negative margin in small steps
(try `-0.015em`, then `-0.02em`) until it reads as a single confident
wordmark rather than six independent characters with gaps. Do not
exceed roughly `-0.03em` — beyond that letters begin to overlap rather
than sit adjacent.

Apply the same final value to all letters uniformly (don't hand-tune
individual pairs — that requires visual iteration this pass doesn't have
budget for; a single well-chosen uniform value is the right scope here).

**Checkpoint:** report the final margin value used and describe how it
compares to the pre-split rendering.

**STOP.**

---

## FINAL VERIFICATION

1. `npx tsc --noEmit` — clean.
2. `npm run build` — succeeds.
3. `git diff --stat` — only `Overlay.tsx`.
4. `grep -n "YADHU\b" components/overlay/Overlay.tsx` — no match in the
   animated branch (the word is never typed as a literal string there;
   it only exists as the remaining letters after E is removed). It
   **should** still appear once, literally, in the reduced-motion
   fallback branch from Pass 3 (`Yadhu` — mixed case, static) if that
   branch exists — that one is correct and expected.
5. With `prefers-reduced-motion: reduce` set, confirm the reduced-motion
   branch is unaffected by this pass (no crash, shows the static
   corrected name as it did before).

Report:
- Final kerning value used.
- Anything broken but out of scope.

---

## OUT OF SCOPE

- Any change to `KRISHNA.` or its underline/`Rule` component.
- Any change to the Scene 03 thesis/evidence content from Pass 2.
- Any change to `ScrollyCanvas.tsx` or `LenisProvider.tsx` — this pass
  is Overlay.tsx only.
- Extending the letter-split/kinetic technique to any other word or
  section — this is a single, deliberate, contained moment.
