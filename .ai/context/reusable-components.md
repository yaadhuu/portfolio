# Reusable Component Catalog

## Purpose
Catalog of interactive primitives inside `components/ui/` and `components/layout/`.

## Primitive Inventory
1. **`BlurText.tsx`**: Fades in text with a `blur(10px)` to `blur(0px)` transform via Framer Motion.
2. **`MagneticButton.tsx`**: Applies mouse-tracking magnetic spring displacement (`stiffness: 150`, `damping: 15`).
3. **`SpotlightCard.tsx` / `CardSpotlight`**: Tracks mouse coordinates (`--mouse-x`, `--mouse-y`) to render a dynamic radial spotlight highlight.
4. **`SplitText.tsx`**: Splits string headers into animated character or word spans.
5. **`TiltCard.tsx`**: 3D tilt transformation following cursor position.
6. **`NoiseOverlay.tsx`**: Fixed grain overlay using SVG noise pattern (`opacity-20`).
7. **`Particles.tsx`**: Canvas particle background system.
8. **`StatusBadge.tsx`**: Live availability badge ("Available for work").
9. **`TechTag.tsx`**: Styled tag badge for technology stack items.

## Acceptance Criteria
- All UI primitives must support `className` overrides via `cn()`.

## Examples
- Magnetic Button physics in [MagneticButton.tsx:L25-L42](file:///z:/portfolio/components/ui/MagneticButton.tsx#L25-L42).

## Best Practices & Anti-patterns
- **Best Practice**: Wrap card contents in `pointer-events-none` when using absolute overlay links inside spotlight cards.
- **Anti-pattern**: Re-implementing mouse position tracking logic in individual sections.

## Future Improvements & Related Documents
- Interactive Storybook workspace.
- **Related Documents**:
  - [06_COMPONENT_SYSTEM.md](file:///z:/portfolio/.ai/docs/06_COMPONENT_SYSTEM.md)
