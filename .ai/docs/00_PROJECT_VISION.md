# 00. Project Vision

## Purpose
The purpose of this project is to create an industry-defining digital portfolio for Yeadhu Krishna (AI/ML & Full-Stack Engineer). It synthesizes high-performance web engineering, scroll-driven interactive canvas sequences, and refined editorial typography.

## Responsibilities
- Serve as the flagship digital platform showcasing production ML models, LLM memory architectures, and full-stack systems.
- Communicate technical depth, aesthetic sophistication, and attention to performance.
- Demonstrate modern web mastery using React 19, Next.js App Router, Framer Motion, and HTML5 Canvas.

## Goals
- Position Yeadhu Krishna as an elite engineer capable of bridging machine learning research and production UI systems.
- Deliver sub-second page loads and fluid 60fps canvas scroll experiences.
- Maintain high accessibility standards without sacrificing visual elegance.

## Design Philosophy
The visual direction follows **Editorial Luxury & Monochromatic Precision**:
- High-contrast typography hierarchy utilizing `Geist Sans`, `Geist Mono`, `Archivo`, and `Space Grotesk`.
- Minimalist dark aesthetic (`#0a0a0a`) with glowing radial blue spotlights (`#2563EB`).
- Generous grid margins (`max-w-5xl mx-auto px-6 md:px-12`) ensuring readability.

## Engineering Philosophy
- Zero bloated UI frameworks; hand-crafted micro-interactions (`SpotlightCard.tsx`, `MagneticButton.tsx`).
- Moving window image caching for canvas frames (`ScrollyCanvas.tsx`).
- Declarative state management and typed data structures (`lib/data.ts`).

## Implementation Guidelines
- Preserve dark theme consistency (`dark` class on html root).
- Ensure all narrative copy reflects real engineering experience (VIT Amaravati, Zidio, CompileIT, GSSOC, Null Chapter).

## Acceptance Criteria
- 100% adherence to dark void aesthetic without unstyled white flashes.
- Flawless performance on mobile, tablet, and desktop viewports.

## Examples
- High-contrast text presentation in [About.tsx:L37-L55](file:///z:/portfolio/components/sections/About.tsx#L37-L55).

## Best Practices & Anti-patterns
- **Best Practice**: Use structured data models from `lib/data.ts`.
- **Anti-pattern**: Inserting raw inline hardcoded content in component files.

## Future Improvements & Related Documents
- Interactive live ML demo sandboxes embedded directly into project detail pages.
- **Related Documents**:
  - [01_CREATIVE_DIRECTION.md](file:///z:/portfolio/.ai/docs/01_CREATIVE_DIRECTION.md)
  - [02_DESIGN_DNA.md](file:///z:/portfolio/.ai/docs/02_DESIGN_DNA.md)
