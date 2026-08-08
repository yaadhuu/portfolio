# 07. Engineering Rules

## Purpose
Establishes mandatory software engineering standards, TypeScript conventions, Next.js App Router rules, and linting standards.

## Responsibilities
- Maintain codebase cleanliness, type safety, and maintainability.

## Goals
- Strict TypeScript validation without `any` overrides.

## Design Philosophy
- Clean, self-documenting code with clear variable and function names.

## Engineering Philosophy
- Next.js 16 / React 19 standards (`async` params in dynamic routes, `use client` directives where hooks are used).

## Implementation Guidelines
- Server Components by default; mark with `"use client"` only when state, refs, or browser APIs are required.

## Acceptance Criteria
- `npm run lint` and `npm run build` must pass cleanly without warnings.

## Examples
- Next.js 16 dynamic route signature: [page.tsx:L13](file:///z:/portfolio/app/projects/%5Bid%5D/page.tsx#L13).

## Best Practices & Anti-patterns
- **Best Practice**: Export typed interface contracts for domain entities (`Project` interface in `lib/projects.ts`).
- **Anti-pattern**: Suppressing TypeScript errors using `@ts-ignore`.

## Future Improvements & Related Documents
- ESLint strict rule additions and automated pre-commit hooks via Husky.
- **Related Documents**:
  - [dependencies.md](file:///z:/portfolio/.ai/context/dependencies.md)
