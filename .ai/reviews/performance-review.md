# Performance Review Audit

## Audit Checklist
- [ ] **INP (Interaction to Next Paint)**: < 200ms for all button/card clicks.
- [ ] **LCP (Largest Contentful Paint)**: < 2.5s; Frame 0 loads instantly.
- [ ] **CLS (Cumulative Layout Shift)**: strictly 0.00.
- [ ] **Canvas Window Preloading**: 10-frame moving window active in `ScrollyCanvas.tsx`.
- [ ] **Debounced Listeners**: Window resize listener debounced by 150ms.
