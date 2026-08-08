# Initial Task Backlog

## Task 1: Unify Data Contracts & Cleanup Technical Debt
- **Description**: Consolidate unimported `lib/projects.ts` data model with `lib/data.ts`.
- **Priority**: High
- **Difficulty**: Easy
- **Estimated Effort**: 30 mins
- **Affected Files**: `lib/projects.ts`, `lib/data.ts`, `app/projects/[id]/page.tsx`
- **Acceptance Criteria**: Single source of truth for project data; zero unused code files.
- **Status**: Pending

## Task 2: Synchronize Frame Count Constants
- **Description**: Unify `FRAME_COUNT` constants between `ScrollyCanvas.tsx` (100) and `lib/constants.ts` (144).
- **Priority**: Medium
- **Difficulty**: Easy
- **Estimated Effort**: 15 mins
- **Affected Files**: `lib/constants.ts`, `components/canvas/ScrollyCanvas.tsx`
- **Acceptance Criteria**: Single frame count constant imported across all canvas and copy hooks.
- **Status**: Pending

## Task 3: Hydrate Project Detail Visual Assets
- **Description**: Replace "Visual Asset Pending" placeholders in dynamic project detail pages with real project screenshots or canvas visualizers.
- **Priority**: Medium
- **Difficulty**: Medium
- **Estimated Effort**: 2 hours
- **Affected Files**: `app/projects/[id]/page.tsx`, `lib/data.ts`
- **Acceptance Criteria**: High-resolution responsive project media rendered cleanly on all detail routes.
- **Status**: Pending

## Task 4: Add OffscreenCanvas & Web Worker Rendering Evaluation
- **Description**: Explore moving HTML5 Canvas frame decompression to a Web Worker for extreme performance on low-end devices.
- **Priority**: Low
- **Difficulty**: Hard
- **Estimated Effort**: 4 hours
- **Affected Files**: `components/canvas/ScrollyCanvas.tsx`
- **Acceptance Criteria**: Smooth 60fps canvas scroll playback even under heavy main-thread CPU throttling.
- **Status**: Pending
