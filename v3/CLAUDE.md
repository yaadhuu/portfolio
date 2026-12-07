# CLAUDE.md for v3 (the new portfolio)

@AGENTS.md

This folder is the new portfolio. **The `CLAUDE.md` in the repository root describes the old site (Geist, Framer Motion, `lib/data.ts`). It does not apply here. Ignore it when working in `v3/`.**

Read before any work, in this order:
1. `../codex/PROGRESS.md`: where the build stands.
2. `../codex/DIRECTION.md`: the director's book. Section 0 is the owner's latest correction and wins over everything.
3. `../codex/PORTFOLIO_PLAN.md`: section 9 is the only source of facts; the privacy rules are binding.
4. `../codex/MASTER_PROMPT.md`: sections 1 (gates), 3 (rules) and 5 (stages).
5. `docs/DECISIONS.md`.

Skills: the project skills live in `../.agents/skills/<name>/SKILL.md` (GSAP ones are also linked in `../.claude/skills/`). Read the ones `DIRECTION.md` section 7 assigns to the job before you start it.

Run: `npm run dev -- -p 3100`. Never touch the old site on port 3001 or the root app.
