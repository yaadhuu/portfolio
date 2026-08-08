# Custom Hooks Guidelines & Catalog

## Purpose
Documentation of custom React hooks in the repository and guidelines for creating new custom hooks.

## Current Status
- The `hooks/` directory is currently empty.
- Scroll progress and in-view state management are handled directly via Framer Motion hooks (`useScroll`, `useTransform`, `useInView`, `useMotionValueEvent`).

## Guidelines for Future Hooks
- Create custom hooks in `hooks/` when stateful logic is reused across 2 or more components (e.g. `useMediaQuery`, `useWindowSize`, `useCanvasPreloader`).
- Always follow React 19 hook conventions and return strictly typed tuples or objects.

## Acceptance Criteria
- Custom hooks must clean up subscriptions, timers, and event listeners on unmount.

## Examples
- In-line counter hook pattern in [About.tsx:L7-L28](file:///z:/portfolio/components/sections/About.tsx#L7-L28).

## Best Practices & Anti-patterns
- **Best Practice**: Prefix hook filenames with `use` (e.g. `useBreakpoint.ts`).
- **Anti-pattern**: Storing global UI state in custom hooks without context or Zustand.

## Future Improvements & Related Documents
- Extracting `useBreakpoint` hook from `ScrollyCanvas.tsx`.
- **Related Documents**:
  - [07_ENGINEERING_RULES.md](file:///z:/portfolio/.ai/docs/07_ENGINEERING_RULES.md)
