# CLAUDE.md - Permanent AI Operating Guidelines

This file is the authoritative instruction manual for any AI agent working on the `yaadhuu/portfolio` repository.

---

## 1. Project Philosophy
This repository represents the digital identity of Yeadhu Krishna — AI/ML & Full-Stack Engineer. The portfolio must evoke the engineering discipline of Apple, the minimalist precision of Linear, the developer authority of Vercel, and the luxury editorial feel of modern design studios.

---

## 2. Coding Philosophy
- **Framework**: Next.js (App Router), React 19, TypeScript.
- **Styling**: Tailwind CSS v3, CSS custom properties (`app/globals.css`), `clsx` + `tailwind-merge` (`cn` helper in `lib/utils.ts`).
- **Motion**: Framer Motion, Lenis smooth scrolling.
- **Data Flow**: Data sources strictly separated in `lib/data.ts`. UI components render declaratively.
- **No Side Effects**: Clean side-effects in `useEffect` with proper cleanup.

---

## 3. Motion Philosophy
- Motion is intentional and tactile, never frivolous.
- **Spring Parameters**: Stiffness 150, Damping 15, Mass 0.1 for high-frequency magnetic responses.
- **Scroll Sync**: `useScroll` + `useTransform` mapped strictly across progress intervals.
- **Reduced Motion**: Mandatory fallback via `window.matchMedia("(prefers-reduced-motion: reduce)")`.

---

## 4. Design Philosophy
- **Colors**: Void Black (`#0a0a0a`), Secondary Zinc (`#111111`), Accent Electric Blue (`#2563EB`), Muted Zinc (`#a1a1aa`, `#52525b`).
- **Typography**:
  - `font-sans`: Geist Sans
  - `font-mono`: Geist Mono
  - `font-archivo`: Archivo (Headings)
  - `font-space`: Space Grotesk (Subtitles, Metadata, Microcopy)

---

## 5. Accessibility & Performance Expectations
- Lighthouse Performance target: >95.
- Zero CLS (Cumulative Layout Shift).
- Touch target minimum: 44x44px.
- All interactive links & buttons must feature explicit focus ring styling and ARIA tags.

---

## 6. Architecture & Folder Conventions
- `app/`: Next.js App Router routes (`page.tsx`, `layout.tsx`, `projects/[id]/page.tsx`, `api/`).
- `components/canvas/`: Canvas frame sequence engine (`ScrollyCanvas.tsx`).
- `components/layout/`: Global wrappers (`LenisProvider.tsx`, `Navbar.tsx`).
- `components/overlay/`: Fixed scroll-driven text overlays (`Overlay.tsx`).
- `components/sections/`: Landing page modular sections (`About.tsx`, `Projects.tsx`, `Experience.tsx`, `Stack.tsx`, `Certifications.tsx`, `Contact.tsx`, `Footer.tsx`).
- `components/ui/`: Micro-interaction primitives (`BlurText.tsx`, `MagneticButton.tsx`, `SpotlightCard.tsx`, `SplitText.tsx`, `TiltCard.tsx`, `NoiseOverlay.tsx`, `Particles.tsx`).
- `lib/`: Data contracts (`data.ts`), constants (`constants.ts`), project metadata (`projects.ts`), utilities (`utils.ts`).

---

## 7. Things to Avoid
- **DO NOT** modify existing visual layouts or functionality unless explicitly instructed.
- **DO NOT** hardcode project information directly inside page files.
- **DO NOT** introduce heavy UI component libraries (shadcn, MUI, AntD) when standard tailwind utility components exist.
- **DO NOT** mutate global canvas states or bypass the 10-frame moving window loading logic.

---

## 8. Development Commands
- `npm run dev` — Start local development server.
- `npm run build` — Compile production bundle.
- `npm run start` — Serve production build.
- `npm run lint` — Execute ESLint verification.
