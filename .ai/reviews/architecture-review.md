# Architecture Review Audit

## Audit Checklist
- [ ] **Single Source of Data**: All portfolio content housed inside `lib/data.ts`.
- [ ] **Component Layering**: UI primitives isolated in `components/ui/`, section views in `components/sections/`.
- [ ] **Routing Structure**: Clean dynamic SSG routes in `app/projects/[id]/page.tsx`.
- [ ] **Zero Dead Code**: No unimported files accumulating in the codebase.
