# PASS 1 — ADDENDUM: Certifications

Apply this **after** all six tasks in `PASS-1.md` are done and building.
Same hard constraints apply. Scope is `lib/data.ts` and
`components/sections/Certifications.tsx` only.

---

## A1 — Data

In `lib/data.ts`, replace the `CERTS` array with:

```ts
export const CERTS = [
  { name: 'IBM Generative AI Engineering', issuer: 'IBM · Coursera', date: '2026', status: 'in-progress' as const },
  { name: 'Machine Learning in Production', issuer: 'DeepLearning.AI', date: '2026', status: 'in-progress' as const },
  { name: 'AWS Solutions Architect Associate', issuer: 'Amazon Web Services', date: '2024', status: 'complete' as const },
  { name: 'AWS Cloud Practitioner', issuer: 'Amazon Web Services', date: '2024', status: 'complete' as const },
  { name: 'Building LLM Applications', issuer: 'NVIDIA DLI', date: '2024', status: 'complete' as const },
  { name: 'Affective Computing', issuer: 'NPTEL', date: '2023', status: 'complete' as const },
  { name: 'MATLAB Programming', issuer: 'MathWorks', date: '2022', status: 'complete' as const },
];
```

Note: the previous `Deep Learning Specialization / Kaggle` entry has been
removed — the issuer was incorrect. Do not re-add it.

---

## A2 — Retire the marquee

`components/sections/Certifications.tsx` currently renders two infinite
marquee rows of identical pills. Replace the **body** of the section
(both marquee rows and the `CertPill` helper) with the structure below.

Keep the `<section>` wrapper, its id, and its padding classes. Keep the
`SectionLabel` that Task 4 already put at the top.

Rationale, so you don't flatten it back: the two `in-progress` entries
are a 16-course professional certificate and a production-ML course in
the exact target field. The rest are single exams from 2022–2024. Equal
visual weight throws away the signal.

### Structure

```tsx
const featured = CERTS.filter((c) => c.status === "in-progress");
const rest = CERTS.filter((c) => c.status === "complete");
```

**Featured** — two stacked rows, not cards. Each is a single hairline-
separated row (`border-t border-[var(--border)]`, `py-6`) containing:

- Name: `font-archivo text-lg md:text-xl text-text-primary`
- Issuer: `font-mono text-[10px] uppercase tracking-[0.2em] text-text-secondary`
- A status marker on the right: the text `In progress` in
  `font-mono text-[10px] uppercase tracking-[0.2em]` coloured
  `text-[var(--accent)]`, preceded by a `w-1 h-1 rounded-full
  bg-[var(--accent)]` dot.

Use the same `motion.div` reveal values as the rest of the site:
`initial={{ opacity: 0, y: 16 }}`, `whileInView={{ opacity: 1, y: 0 }}`,
`viewport={{ once: true, margin: "-80px" }}`,
`transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}`.
Stagger the two rows by 0.08s.

**Rest** — one quiet line below, after a `mt-10`:

```tsx
<p className="font-mono text-[10px] uppercase tracking-[0.2em] text-text-muted">
  Also — {rest.map((c) => c.name).join(" · ")}
</p>
```

Let it wrap naturally. No pills, no borders, no marquee.

### Cleanup

- Delete the `certs1` / `certs2` duplicate arrays.
- Delete the `CertPill` component.
- Delete the four edge-fade gradient divs.
- Remove `overflow-hidden` from the `<section>` if nothing else needs it.
- The `animate-marquee-left` / `animate-marquee-right` classes and their
  keyframes stay in `globals.css` — the Stack section still uses them.
  Do not remove them.
- The old pill used `bg-blue-500/60` for its dot. Nothing in this section
  should reference blue after this change.

---

## VERIFY

1. `npx tsc --noEmit` clean.
2. `npm run build` succeeds.
3. `grep -rn "blue-500\|2563EB" components/sections/Certifications.tsx`
   returns nothing.
4. Confirm the Stack section's marquee still animates — it shares the
   same keyframes.
