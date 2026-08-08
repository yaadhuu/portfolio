# Motion Components & Physics

## Purpose
Detailed breakdown of motion logic, framer-motion transforms, scroll listeners, and physics curves.

## Key Motion Implementations
- **`Overlay.tsx`**: Synchronizes scroll progress intervals (`0-0.22`, `0.18-0.44`, `0.40-0.66`, `0.66-0.96`) with opacity and Y-translation transforms.
- **`ScrollyCanvas.tsx`**: Uses `useScroll` + `useTransform` to map `scrollYProgress` (0 to 1) to frame indices (0 to 99).
- **`About.tsx` / `Counter`**: Uses `useInView` + `requestAnimationFrame` for smooth number counter rollups.

## Acceptance Criteria
- Animations must maintain 60fps on mobile devices and respect reduced motion settings.

## Examples
- Reduced motion check in [Overlay.tsx:L32-L43](file:///z:/portfolio/components/overlay/Overlay.tsx#L32-L43).

## Best Practices & Anti-patterns
- **Best Practice**: Always set `viewport={{ once: true }}` to prevent repetitive jarring entrance animations when scrolling up and down.
- **Anti-pattern**: Un-subscribed scroll event listeners causing memory leaks.

## Future Improvements & Related Documents
- Velocity-based dynamic scroll spring damping.
- **Related Documents**:
  - [05_MOTION_SYSTEM.md](file:///z:/portfolio/.ai/docs/05_MOTION_SYSTEM.md)
