# 06. Component System

## Purpose
Catalogs the structural hierarchy of components divided into Layout, Overlay, Sections, Canvas, and UI primitives.

## Responsibilities
- Maintain strict modularity, reusability, and clean prop contracts.

## Goals
- Zero duplicated component logic across section views.

## Design Philosophy
- Micro-interaction wrappers (`CardSpotlight`, `TiltCard`, `MagneticButton`) wrapping semantic layout containers.

## Engineering Philosophy
- Single Responsibility Principle (SRP) per component file.

## Implementation Guidelines
- Place reusable interactive primitives in `components/ui/`.
- Place main page sections in `components/sections/`.

## Acceptance Criteria
- All interactive components must handle hover, focus, and disabled states properly.

## Examples
- Spotlight Card wrapper: [Projects.tsx:L10-L27](file:///z:/portfolio/components/sections/Projects.tsx#L10-L27).

## Best Practices & Anti-patterns
- **Best Practice**: Pass `className` prop to UI primitives using `cn()`.
- **Anti-pattern**: Monolithic multi-thousand line component files.

## Future Improvements & Related Documents
- Storybook integration for isolated component testing.
- **Related Documents**:
  - [reusable-components.md](file:///z:/portfolio/.ai/context/reusable-components.md)
