# 05. Motion System

## Purpose
Defines animation physics, Framer Motion spring presets, scroll-linked progress transforms, and accessibility motion overrides.

## Responsibilities
- Ensure unified animation behavior across UI cards, text reveals, magnetic buttons, and page transitions.

## Goals
- 60fps smooth animations across all desktop and mobile devices.

## Design Philosophy
- **Spring Parameters**: Stiffness 150, Damping 15, Mass 0.1 (`MagneticButton.tsx`).
- **Ease Curves**: `ease: [0.16, 1, 0.3, 1]` for crisp, high-end reveals.

## Engineering Philosophy
- Declarative motion orchestration via Framer Motion's `motion.div`, `useInView`, `useScroll`, and `useTransform`.

## Implementation Guidelines
- Always include `viewport={{ once: true, margin: "-60px" }}` for scroll-triggered entry animations.

## Acceptance Criteria
- Mandatory compliance with `prefers-reduced-motion`.

## Examples
- Magnetic physics spring configuration: [MagneticButton.tsx:L41](file:///z:/portfolio/components/ui/MagneticButton.tsx#L41).

## Best Practices & Anti-patterns
- **Best Practice**: Use `transform` and `opacity` properties exclusively for animated elements.
- **Anti-pattern**: Animating layout properties like `width`, `height`, `margin`, or `top`.

## Future Improvements & Related Documents
- Shared layout animations using Framer Motion `layoutId`.
- **Related Documents**:
  - [motion-components.md](file:///z:/portfolio/.ai/context/motion-components.md)
