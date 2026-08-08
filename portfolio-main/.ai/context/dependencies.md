# Dependency Analysis & Constraints

## Purpose
Audits installed dependencies, peer dependency compatibility, and technical constraints.

## Analysis
- **React 19 & Next.js 16 Compatibility**: The project runs React 19. Types `@types/react` are currently `^18.3.18`. Care must be taken with ref prop types.
- **PostgreSQL & Resend**: `pg` and `resend` are installed for server-side form submission handling in `app/api/contact/route.ts`.
- **Lenis Smooth Scroll**: High-performance inertia scroll engine instantiated in `LenisProvider.tsx`.

## Acceptance Criteria
- All dependencies must compile cleanly without peer dependency conflicts during `npm run build`.

## Examples
- Lenis provider implementation in [LenisProvider.tsx:L1-L20](file:///z:/portfolio/components/layout/LenisProvider.tsx#L1-L20).

## Best Practices & Anti-patterns
- **Best Practice**: Keep dependencies minimal to optimize bundle footprint.
- **Anti-pattern**: Importing client-only packages inside Server Components.

## Future Improvements & Related Documents
- Audit `@types/react` version alignment with React 19.
- **Related Documents**:
  - [current-stack.md](file:///z:/portfolio/.ai/context/current-stack.md)
