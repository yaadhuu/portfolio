# Motion Review Audit

## Audit Checklist
- [ ] **FPS Budget**: Canvas frame draw and scroll transforms maintain 60fps.
- [ ] **Spring Dynamics**: `MagneticButton` uses stiffness 150, damping 15, mass 0.1.
- [ ] **Viewport Triggers**: Section animations use `viewport={{ once: true }}`.
- [ ] **Reduced Motion**: Fallback state rendered cleanly when `prefers-reduced-motion` is active.
