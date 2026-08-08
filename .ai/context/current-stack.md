# Current Tech Stack

## Purpose
Exhaustive breakdown of frameworks, runtime environments, core libraries, and build tools utilized in this codebase.

## Responsibilities
- Track exact package versions and their operational roles within the project.

## Core Technologies
- **Framework**: Next.js (`^16.2.4` / App Router)
- **UI Runtime**: React (`^19.2.5`) & React DOM (`^19.2.5`)
- **Language**: TypeScript (`^5.0.0`)
- **Styling**: Tailwind CSS (`^3.4.17`), PostCSS (`^8.5.6`), Autoprefixer (`^10.4.21`)
- **Animation & Motion**: Framer Motion (`^11.18.2`)
- **Scroll Engine**: Lenis (`^1.3.26`)
- **Icons**: Lucide React (`^0.400.0`)
- **Typography**: Geist (`^1.7.0`), Google Fonts (`Archivo`, `Space Grotesk`)
- **Database & Email**: PostgreSQL (`pg ^8.22.0`), Resend (`^6.18.1`)
- **Utilities**: `clsx` (`^2.1.1`), `tailwind-merge` (`^3.5.0`)

## Acceptance Criteria
- Dependencies must strictly adhere to compatible React 19 types.

## Examples
- Package definition in [package.json:L11-L23](file:///z:/portfolio/package.json#L11-L23).

## Best Practices & Anti-patterns
- **Best Practice**: Use `cn()` helper to safely merge Tailwind utility classes.
- **Anti-pattern**: Installing duplicate icon or animation libraries.

## Future Improvements & Related Documents
- Upgrading to Tailwind CSS v4 when stable.
- **Related Documents**:
  - [dependencies.md](file:///z:/portfolio/.ai/context/dependencies.md)
