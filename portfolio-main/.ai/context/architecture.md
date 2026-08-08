# Architecture Overview

## Purpose
Detailed documentation of the application architecture, data flow, rendering pipelines, and server/client component boundaries.

## Responsibilities
- Provide a clear mental model of how components, routing, canvas frames, and static content interact.

## Goals
- Maintain strict separation of concerns and predictable rendering cycles.

## Design Philosophy
- **App Router Paradigm**: Root layouts manage global shells (`LenisProvider`, `NoiseOverlay`, `Navbar`), while `page.tsx` renders static section sequences.

## Engineering Philosophy
- Single page app experience driven by smooth scrolling inertia (`Lenis`).
- Static metadata hydration via Next.js SSG (`generateStaticParams` in dynamic project routes).

## Component Architecture Tree
```
RootLayout (app/layout.tsx)
 ├── NoiseOverlay (components/ui/NoiseOverlay.tsx)
 └── LenisProvider (components/layout/LenisProvider.tsx)
      ├── Navbar (components/layout/Navbar.tsx)
      └── Home (app/page.tsx)
           ├── ScrollyCanvas (components/canvas/ScrollyCanvas.tsx)
           │    └── Overlay (components/overlay/Overlay.tsx)
           └── Content Wrapper (div.relative.z-20.bg-[#0a0a0a])
                ├── About (components/sections/About.tsx)
                ├── Experience (components/sections/Experience.tsx)
                ├── Stack (components/sections/Stack.tsx)
                ├── Projects (components/sections/Projects.tsx)
                ├── Certifications (components/sections/Certifications.tsx)
                ├── Contact (components/sections/Contact.tsx)
                └── Footer (components/sections/Footer.tsx)
```

## Acceptance Criteria
- Client components marked with `"use client"` only when interactive state, hooks, or DOM refs are necessary.

## Examples
- Layout hierarchy in [layout.tsx:L31-L42](file:///z:/portfolio/app/layout.tsx#L31-L42).

## Best Practices & Anti-patterns
- **Best Practice**: Keep section components pure and hydrated from `lib/data.ts`.
- **Anti-pattern**: Inserting stateful business logic directly inside global layouts.

## Future Improvements & Related Documents
- Middleware-driven localization.
- **Related Documents**:
  - [folder-structure.md](file:///z:/portfolio/.ai/context/folder-structure.md)
  - [current-stack.md](file:///z:/portfolio/.ai/context/current-stack.md)
