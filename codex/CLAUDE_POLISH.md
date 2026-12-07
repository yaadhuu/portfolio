# Polish pass in Claude Code

Use this after Codex has finished the build. Open Claude Code on `Z:\portfolio` and paste everything below the line.

---

Codex has built my new portfolio in `v3/`. Your job is to polish it into clean, premium, smooth, award-level work. Do not rebuild it.

Read first: `codex/HANDOFF.md`, `codex/PORTFOLIO_PLAN.md` (especially sections 3, 9 and 11), `v3/docs/DECISIONS.md`.

Rules:
- Run `v3` on port 3100. Leave `localhost:3001` and the root app alone.
- Facts come only from plan section 9. Keep its privacy rules.
- Prefer targeted file-level changes over rewrites.
- Do not commit, push or deploy without asking.

**Pass 1, audit only.** Look at every route in a real browser at 390, 768 and 1440, with reduced motion too. Record scroll scenes. Flag anything that looks like AI filler or cliché geometry, and anything that does not serve my interests or projects. Then give me one ranked list of what feels crowded, generic, misaligned, rough, janky or slow, each with a screenshot, the file to change and the fix. Check HANDOFF claims yourself. Stop and wait for my choices.

**Pass 2, polish what I approve**, in small batches: spacing and type, motion timing and easing, scroll smoothness, shader quality (ink wake, dither crispness, plane alignment), hover and focus details, hero, footer, mobile feel, performance. Show before and after for each batch.

**Pass 3, final check:** build, tests, accessibility, performance numbers, empty media slots, links, then score plan section 11 honestly.
