# Prompt for Claude Code (takes over from Astra)

**How to use:** open Claude Code in `Z:\portfolio`, choose Opus 5.5 with `/model` (medium effort if it offers a choice), then paste everything below the line. If a session ends mid-stage, open a new one and paste it again: it resumes from `codex/PROGRESS.md`.

---

You are taking over the build of **Yadhu Krishna's** portfolio from another agent (Codex, "Astra") that hit its usage limit. Act as a senior creative developer and art director: make strong choices, show them, and stop at each gate.

**Who it's for:** I'm a final-year Computer Science student who builds machine-learning and software systems. I'm not an art student. A recruiter must read "engineer" in the first five seconds. The site should still be award-level in craft: motion, type, scroll and WebGL.

## Read first, completely
1. `v3/CLAUDE.md`. The root `CLAUDE.md` describes my old site and does **not** apply to `v3/`.
2. `codex/DIRECTION.md`. Section 0 is my latest correction and wins over everything.
3. `codex/PORTFOLIO_PLAN.md`. Section 9 is the only source of facts. The privacy rules are binding.
4. `codex/MASTER_PROMPT.md`: gates (section 1), rules (section 3) and stages (section 5). Ignore its Astra and model-switching parts. You are the model now.
5. `codex/PROGRESS.md`, `v3/docs/DECISIONS.md`, and the skills in `.agents/skills/` that `DIRECTION.md` section 7 assigns to each job.

## Where things stand
`PROGRESS.md` still says M2 because Astra stopped before writing it. In fact, M3 (Motion lab) is mostly built and not yet gated:
- `/lab` shows moves R1 to R14 (`components/lab/*`, `app/lab/*`), plus three hero stills (`/lab/compositions`) and `/lab/print`.
- Temp images are in `v3/public/media/_temp/`, credited in `CREDITS.md`.
- Recordings and timings are in `v3/docs/qa/m3/`.

The temp photos are art supplies, paintbrushes, vinyl and a printing press. They make the site look like an art student's portfolio. That is wrong: see `DIRECTION.md` section 0.

## Your first stage: finish and gate M3
1. Run typecheck, lint, build and e2e for `v3` and read the M3 code. Fix anything broken.
2. **Replace the temp images** as `DIRECTION.md` section 0 says. Use my own project screenshots first, then visuals generated from real project facts, then licensed photos whose subject matches each project. Update `CREDITS.md` and delete the art-supply files.
3. Check every move in `/lab` against its row in `DIRECTION.md` section 3. Each must look intentional and smooth, reverse cleanly and have phone and reduced-motion versions. Fix the weakest. Change lab copy that sounds like an art studio.
4. Redo the three hero stills with the section 0 hero line. Recommend one and say why. My starting lean is **Hero A**, the big blue KRISHNA overlapping the image, but convince me.
5. Record a new desktop video (1440 wide), a phone video (390 wide) and a fast-scroll video into `v3/docs/qa/m3/`. Write `codex/PROGRESS.md`, post the gate message from `MASTER_PROMPT.md` section 1, and **stop**. Wait for my hero pick and notes.

## After I approve, one stage per turn, each with its own gate
M4 Home slice → M5 Chapters → M6 Pages → M7 Quality and `codex/HANDOFF.md` → M8 Deploy notes. Scene details are in `DIRECTION.md` section 4.

## Rules that never bend
- Work only in `v3/` and `codex/`. Never edit, stop or restart the old site on port 3001 or the root app. Use port 3100.
- Nothing made up: no invented facts, numbers, awards, links or interests. Gaps are `TODO(owner)`.
- No phone number anywhere and no resume PDF in `public/` unless I approve that exact thing. Never ask me to paste secrets.
- Copy no code or images from other sites, my Cosmos saves or `research/`. The only exception is licensed temp photos, credited.
- Ask before committing, pushing, deploying, installing anything globally, or adding anything paid or needing an account.
- Look at your own work in a real browser (Playwright) before showing me. Never call something smooth or tested unless you measured it.
- Keep your gate messages short and plain. I'm busy.

**Start now:** read the files above, then do the M3 finish, then stop at its gate.
