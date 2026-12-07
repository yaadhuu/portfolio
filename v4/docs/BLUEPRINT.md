# v4 Blueprint

The outline of the portfolio. Every section below exists as a working wireframe in `v4/`. We polish them one at a time, in the build order at the end.

---

## 1. Intent

**Audience:** recruiters and HR hiring a final-year student (B.Tech CSE, VIT-AP, graduating 2027) for AI/ML and software roles. They skim. The sites we studied belong to designers with 2 to 15 years of experience. We take their polish and structure; our proof is projects, internships and coding practice.

**Style:** interactive and semi-minimal. A white, quiet page. Each section has one considered interaction that plays in and out with the scroll.

**The thread through everything:** *machine learning that shows its work.* TrueFlood gives the reason for each alert. StudyMind AI cites the page. Bliss shows where in the photo it matched. Lyra reports an honest 0.53 F1. This is the line recruiters should remember, and it is true of the work.

**Anti-goals:** a template look, effects without purpose, invented numbers, phone number anywhere, a wall of skill badges.

---

## 2. Research summary

**Five sites you liked** (arjun-r.com, poorviii.vercel.app, rishikeshyawalkar.netlify.app, farzad-k.com, aarya.wtf):
- A short, human hero line. A numbered project list, one line and one number per project.
- Case studies with an arc: role, problem, decisions, what was cut, results, reflection. Honest numbers.
- Resume in the nav. Exactly one playful interaction. A plain closing CTA with an easy contact.

**meganyap.me (the downloaded repo):** ideas only. It has no licence file and its display font (Gelica) is a paid font, so no code or font files are copied.
- Taken as ideas: impact stat tiles, case-study sidebar, "next case study" link, footer words that react to hover, a live local clock.
- Its structure is the scalability lesson: components grouped by area (`home/`, `casestudy/`, `ui/`), shared case-study parts reused on every work page, design tokens separate from components. We go one step further: case studies are generated from data instead of one hand-made page each.

**Component libraries checked:**

| Library | Licence | Built on | Use it? |
|---|---|---|---|
| Lenis | MIT | none | **Yes**, smooth scroll (installed) |
| GSAP + ScrollTrigger, SplitText | free incl. plugins | — | **Yes**, scroll scenes (installed) |
| Motion (framer-motion) | MIT | — | **Yes**, UI transitions (installed) |
| Magic UI | MIT | Motion | **Yes**, copy-paste pieces |
| Motion Primitives | MIT | Motion | **Yes**, copy-paste pieces |
| React Bits | MIT + Commons Clause | GSAP / WebGL / CSS | **Yes, carefully.** Free to use; the clause forbids selling or redistributing the components themselves. Fine inside a portfolio. |
| Annnimate starter pack | free, no attribution | GSAP | **Yes** (already in the repo) |
| Aceternity UI | proprietary licence | Motion | **No.** Not open source. |

---

## 3. Design system

| Token | Value | Use |
|---|---|---|
| Paper | `#ffffff` | 60%: background, space |
| Ink | `#111111` | 30%: type |
| Mute | `#6b6b6b` | secondary text (AA at 12px) |
| Accent, Klein blue | `#002fa7` | 10%: "Engineering is Art.", links on hover, selection, focus |
| Night | `#0d0a08` | the one dark scene (Horizon) |
| Dawn ramp | `#fff4e0` → `#ffb36b` → `#ff6a2b` | Horizon glow only. Amber is the complement of Klein blue, so the two never clash. |

**Type:** Instrument Serif (display, roman and italic) and Geist Mono (labels, UI, body). Open question: add Geist Sans for long case-study paragraphs.

**Motion rules:** ease out `cubic-bezier(.16,1,.3,1)`; 0.5 to 0.8s entrances; 150 to 250ms hovers; transform, opacity and clip only; zero layout shift; every scroll scene has a reduced-motion version. Lenis drives scrolling, and GSAP's ticker drives Lenis, so scroll scenes and smooth scroll share one clock.

---

## 4. Site map and directory structure

```
/                Home
/work/[slug]     Case studies, generated from lib/projects.ts
                 bliss · trueflood · studymind-ai · lyra
/play            (later) full dither tool
/resume          (later) PDF, phone number removed
```

```
v4/
├─ app/
│  ├─ layout.tsx             fonts, metadata, SmoothScroll
│  ├─ page.tsx               home: section order only
│  ├─ globals.css            tokens (@theme), base, imports styles/*
│  └─ work/[slug]/page.tsx   case-study template
├─ components/
│  ├─ home/                  Hero, Horizon, Exhibition, Play, About, Coding, Contact
│  ├─ casestudy/             ImpactStats, NextProject (later: Sidebar, MediaBlock, Diagram)
│  ├─ ui/                    shared pieces: SectionHead (later: Cursor, Magnetic, SplitFlap)
│  └─ providers/             SmoothScroll (Lenis + GSAP)
├─ lib/
│  ├─ site.ts                person, nav, links, thesis, experience, certifications, coding
│  └─ projects.ts            typed Project data; drives home and /work
├─ styles/                   one CSS file per complex section (hero.css, horizon.css)
├─ public/media/projects/<slug>/   cover.jpg, shots, clips
└─ docs/BLUEPRINT.md
```

**Adding a project:** add one entry to `lib/projects.ts` and drop its media in `public/media/projects/<slug>/`. The home exhibition, its case-study page and the "next piece" link all appear automatically.

---

## 5. Home, section by section

| # | Section | Status | Interaction (target) | Built from |
|---|---|---|---|---|
| 01 | **Hero** | ✅ done | Letters rise, flip italic on hover; `e` slides in on scroll | own |
| — | **Horizon** | ✅ done | A dark planet rises with an amber dawn on its edge; thesis reveals word by word; three evidence rows; it lifts away | own, after Annnimate Horizon Gradient (paid, code not used) |
| 02 | **Selected work, "the exhibition"** | wireframe | see §5.1 | GSAP ScrollTrigger + React Bits *Tilted Card* / *Spotlight Card* ideas + View Transitions |
| 03 | **Play** | wireframe | Drop a photo, it dithers live | port of your Dithering-software |
| 04 | **About, "So far"** | wireframe | Timeline draws in as you scroll (Annnimate *process-rail*) | Annnimate |
| 05 | **Coding platforms** | wireframe | Numbers flip in like a station board (Annnimate *split-flap-board*); hover a platform, its row lights | Annnimate |
| 06 | **Contact + footer** | wireframe | see §6 | Annnimate *dual-scramble*, *elastic-divider* |

**Horizon copy (new, replaces the cliché line):**
> *I build machine learning that shows its work.*
> A flood alert that states its reason. — TrueFlood · F1 0.90, 99% recall
> An answer that cites its page. — StudyMind AI · hybrid search, 33-question eval
> A photo search that shows where it looked. — Bliss · 1st place, MLH Hack Day

### 5.1 Selected work, "the exhibition"
*Engineering is Art*, taken literally: each project is a framed piece in a gallery.
- **Pinned horizontal gallery:** the section pins and the wall slides sideways as you scroll down (GSAP ScrollTrigger). Counter `01 / 04` and a thin progress line.
- **Each piece is alive, not a screenshot:** a small generative artwork made from the project's own idea, which turns into the real screenshot on hover.
  - Bliss: a slowly turning galaxy of dots.
  - TrueFlood: a river line that rises past a threshold, then the alert ticks.
  - StudyMind AI: a page whose cited line highlights.
  - Lyra: a piano roll that plays left to right.
- **Placard** beside each piece in mono: title and year, medium (`kind`), stack, the one number, "View the piece →".
- **Hover:** the frame tilts slightly toward the cursor and a soft spotlight follows it (React Bits *Tilted Card* and *Spotlight Card* as reference; written to our tokens).
- **Click:** the artwork grows out of its frame into the case-study cover (React View Transitions), so you walk into the piece.
- **Mobile:** a vertical stack of the same pieces, no pinning.

### 5.2 Case studies (`/work/[slug]`), ✅ template done
Built from `lib/projects.ts`: title, tagline, cover, sticky sidebar (role, team, year, stack, live, code), The problem, What I built, Results (impact tiles), the honest note, Next piece.
**To add:** photo and video blocks, an architecture diagram per project, a "What I let go" section, a progress table of contents in the sidebar.

---

## 6. Contact and footer

- **Opener:** "Hiring for AI/ML or software roles in 2027? Let's talk." with the email (click to copy, with a "Copied" toast).
- **Elastic divider:** one hairline that rings like a guitar string when the cursor crosses it.
- **"Engineering is Art."** set huge. Letters near the cursor scramble and switch between two hands: Geist Mono upright in ink (engineering) on the left half, Instrument Serif italic in Klein blue (art) on the right. On touch it plays once from engineering to art as you scroll in. Reduced motion shows the art style.
- **Bottom row:** GitHub, LinkedIn, LeetCode, Cosmos, Resume · a live Calicut clock · © 2026.

---

## 7. What I still need from you

1. **Portrait** for About.
2. **Project media:** screenshots or 10-second screen recordings for Bliss, TrueFlood, StudyMind AI, Lyra.
3. **Years** for each project.
4. **Coding platforms** besides LeetCode and GitHub, with handles.
5. **Resume to publish:** a copy without the phone number.
6. **FedSentry:** include it (with confirmed numbers and repo) or leave it out.

---

## 8. Build order

1. Selected work, the exhibition (§5.1). *Next.*
2. Contact and footer (§6).
3. Coding platforms.
4. About timeline.
5. Play (dither).
6. Case-study media blocks, once media arrives.
7. Mobile, accessibility and Lighthouse pass.
