# 10. Future Roadmap

## Purpose
Outlines long-term architectural ideas, experimental features, and strategic tech stack upgrades for the portfolio.

## Responsibilities
- Keep long-term engineering vision aligned with cutting-edge web performance standards.

## Goals
- Evolve portfolio into an interactive showcase of AI/ML research and web architecture.

## Future Initiatives
- **Interactive ML Models**: Client-side ONNX Runtime models running real-time audio transcription and recommendation inference in the browser.
- **3D Scene Integration**: Selective WebGL/Three.js visualizers for specific project detail pages.
- **Blog & Technical Writings**: MDX-powered research blog section.
- **Global Search**: Command palette (`Cmd+K`) using Kbar or custom modal.

## Implementation Guidelines
- Ensure experimental additions are isolated behind feature flags or separate route segments.

## Acceptance Criteria
- New additions must not degrade main landing page scroll performance.

## Examples
- Project data expansion structures in `lib/data.ts`.

## Best Practices & Anti-patterns
- **Best Practice**: Keep main landing page lean.
- **Anti-pattern**: Overloading initial bundle with unused heavy libraries.

## Future Improvements & Related Documents
- Continuous roadmap updates.
- **Related Documents**:
  - [08_IMPLEMENTATION_PLAN.md](file:///z:/portfolio/.ai/docs/08_IMPLEMENTATION_PLAN.md)
