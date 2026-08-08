# 03. Storytelling & Copy Architecture

## Purpose
Outlines the narrative structure of the scroll experience, transforming a standard portfolio into a guided story of engineering mastery.

## Responsibilities
- Structure scroll progress intervals to reveal text overlays in sync with canvas frame progression.

## Goals
- Engage visitors through a multi-stage narrative reveal: Name -> Specialty -> Philosophy -> Section Index.

## Design Philosophy
- **Pacing**: Progressive reveals using opacity transforms over scroll ranges (0-22%, 18-44%, 40-66%, 66-96%).
- **Tone**: Professional, authoritative, concise, and focused on real-world impact.

## Engineering Philosophy
- Framer Motion `useTransform` hooks mapping `scrollYProgress` to opacity and translateY values (`Overlay.tsx`).

## Implementation Guidelines
- Position overlays using `sticky top-0 h-screen w-full overflow-hidden`.
- Ensure text overlay pointer events are set to `pointer-events-none` so scroll events flow to the canvas container.

## Acceptance Criteria
- Narrative reveals must not overlap awkwardly during rapid scrolling.

## Examples
- Scroll progress transform mappings: [Overlay.tsx:L17-L30](file:///z:/portfolio/components/overlay/Overlay.tsx#L17-L30).

## Best Practices & Anti-patterns
- **Best Practice**: Keep overlay strings brief and impactful.
- **Anti-pattern**: Wall-of-text copy over scroll sequence frames.

## Future Improvements & Related Documents
- Multi-language copy options.
- **Related Documents**:
  - [04_HERO_EXPERIENCE.md](file:///z:/portfolio/.ai/docs/04_HERO_EXPERIENCE.md)
