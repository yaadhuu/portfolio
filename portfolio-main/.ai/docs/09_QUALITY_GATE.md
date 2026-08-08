# 09. Quality Gate

## Purpose
Provides an exhaustive verification checklist that every AI code implementation must pass before completing a task.

## Responsibilities
- Enforce strict standards for code quality, responsiveness, performance, accessibility, and visual aesthetics.

## Quality Checklist
1. **Architecture**: Clean component hierarchy, no duplicated code.
2. **TypeScript**: 100% strict type safety; no implicit `any`.
3. **Responsiveness**: Mobile (<768px), Tablet (<1024px), Desktop (>=1024px) verified.
4. **Performance**: INP < 200ms, LCP < 2.5s, CLS < 0.1. Canvas FPS strictly 60.
5. **Accessibility**: ARIA labels on interactive elements, keyboard operable, prefers-reduced-motion respected.
6. **Design**: Color token adherence, proper typography classes, spotlight physics intact.
7. **Production**: Clean `npm run build` and zero runtime console errors.

## Acceptance Criteria
- All 7 quality checklist dimensions satisfied completely.

## Examples
- Reduced motion fallback check: [Overlay.tsx:L32-L43](file:///z:/portfolio/components/overlay/Overlay.tsx#L32-L43).

## Best Practices & Anti-patterns
- **Best Practice**: Perform full build test before declaring completion.
- **Anti-pattern**: Bypassing failing lint errors.

## Future Improvements & Related Documents
- Automated CI quality gate workflows.
- **Related Documents**:
  - [07_ENGINEERING_RULES.md](file:///z:/portfolio/.ai/docs/07_ENGINEERING_RULES.md)
