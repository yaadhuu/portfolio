# 02. Design DNA

## Purpose
Defines the core design system tokens, color palettes, typography scales, spacing grids, and component primitives.

## Responsibilities
- Maintain exact visual rules for colors, font families, margins, and borders across all pages.

## Goals
- Provide unambiguous specifications for building new UI primitives.

## Design Philosophy
- **Colors**:
  - Void Primary: `#0a0a0a` (`var(--bg-primary)`)
  - Surface Secondary: `#111111` (`var(--bg-secondary)`)
  - Accent Electric Blue: `#2563EB` (`var(--accent-blue)`)
  - Border Muted: `rgba(255, 255, 255, 0.07)` (`var(--border)`)
  - Border Hover: `rgba(255, 255, 255, 0.15)` (`var(--border-hover)`)
- **Typography Tokens**:
  - Sans: Geist Sans (`font-sans`)
  - Mono: Geist Mono (`font-mono`)
  - Archivo: Archivo (`font-archivo`)
  - Space: Space Grotesk (`font-space`)

## Engineering Philosophy
- Design tokens defined in `app/globals.css` and bound to Tailwind in `tailwind.config.ts`.

## Implementation Guidelines
- All text headings use `font-archivo` or `font-space`.
- Metadata labels must use uppercase tracking (`tracking-widest text-[10px]` or `text-xs`).

## Acceptance Criteria
- Zero orphan inline CSS colors; use predefined CSS token classes or Tailwind utility tokens.

## Examples
- Tailwind theme extension: [tailwind.config.ts:L11-L30](file:///z:/portfolio/tailwind.config.ts#L11-L30).

## Best Practices & Anti-patterns
- **Best Practice**: Use `cn()` helper from `lib/utils.ts` for conditional class merges.
- **Anti-pattern**: Arbitrary hex colors inside inline styles.

## Future Improvements & Related Documents
- CSS design token linting setup.
- **Related Documents**:
  - [06_COMPONENT_SYSTEM.md](file:///z:/portfolio/.ai/docs/06_COMPONENT_SYSTEM.md)
