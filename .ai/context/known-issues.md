# Known Issues & Technical Debt

## Purpose
Log of identified technical debt, unimported legacy files, visual placeholders, and optimization opportunities.

## Identified Items
1. **Unused File `lib/projects.ts`**: Contains an unimported `featuredProjects` array that duplicates project data in `lib/data.ts`. Should be safely deprecated or unified.
2. **Visual Asset Pending Placeholders**: Dynamic project pages (`app/projects/[id]/page.tsx`) currently contain a static "Visual Asset Pending" placeholder container.
3. **Hardcoded Frame Count**: `FRAME_COUNT` is set to `100` in `ScrollyCanvas.tsx` and `144` in `lib/constants.ts`. Must be unified.
4. **Project Demo Links**: Multiple project entries in `lib/data.ts` contain `demo: '#'` or `demo: null`. Should be updated with real live URLs or handled cleanly in the UI.

## Acceptance Criteria
- Technical debt items should be addressed systematically as scheduled in `.ai/tasks/backlog.md`.

## Examples
- Visual asset placeholder in [page.tsx:L53-L58](file:///z:/portfolio/app/projects/%5Bid%5D/page.tsx#L53-L58).

## Best Practices & Anti-patterns
- **Best Practice**: Document newly discovered technical debt immediately in this log.
- **Anti-pattern**: Leaving dead, unimported files silently accumulating in the repository.

## Future Improvements & Related Documents
- Automated dead code removal scripts.
- **Related Documents**:
  - [backlog.md](file:///z:/portfolio/.ai/tasks/backlog.md)
