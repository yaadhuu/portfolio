# 01. Creative Direction

## Purpose
Establishes the artistic and mood requirements for the portfolio, ensuring that every visual detail conveys elegance, technical authority, and luxury.

## Responsibilities
- Guide choices of typography, color palette, particle systems, noise overlays, and card lighting.
- Ensure visual harmony between canvas image sequences and overlay copy.

## Goals
- Wow visitors on initial load through subtle film grain (`NoiseOverlay.tsx`) and smooth canvas sequences.
- Create an atmosphere of engineering craftsmanship.

## Design Philosophy
- **Cinematic Minimalist**: Dark void backdrops paired with subtle noise texture for tactile depth.
- **High-contrast Typography**: Sharp sans-serif headings (`Archivo`) and technical monospaced descriptors (`Space Grotesk`).
- **Interactive Light**: Subtle radial blue spotlights following mouse movement on interactive cards (`card-spotlight`).

## Engineering Philosophy
- CSS variable driven design tokens mapped cleanly into Tailwind CSS (`tailwind.config.ts`).
- Performant GPU-accelerated backdrop blur (`backdrop-blur-md`).

## Implementation Guidelines
- Primary background color must remain `#0a0a0a`.
- Hover states should accent borders (`border-zinc-600` or `border-zinc-700`) rather than changing card backgrounds dramatically.

## Acceptance Criteria
- Film grain overlay (`NoiseOverlay.tsx`) must cover the entire viewport fixed at `opacity-20` with `pointer-events-none`.
- Radial spotlights must update smoothly via CSS custom variables (`--mouse-x`, `--mouse-y`).

## Examples
- Noise overlay implementation: [NoiseOverlay.tsx:L1-L15](file:///z:/portfolio/components/ui/NoiseOverlay.tsx#L1-L15).

## Best Practices & Anti-patterns
- **Best Practice**: Use subtle border transitions (`transition-colors duration-200`).
- **Anti-pattern**: Bright saturated neon backgrounds or chaotic non-standard color palettes.

## Future Improvements & Related Documents
- Dynamic ambient light changes based on section scroll depth.
- **Related Documents**:
  - [02_DESIGN_DNA.md](file:///z:/portfolio/.ai/docs/02_DESIGN_DNA.md)
  - [04_HERO_EXPERIENCE.md](file:///z:/portfolio/.ai/docs/04_HERO_EXPERIENCE.md)
