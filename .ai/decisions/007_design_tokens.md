# ADR 007: CSS Custom Properties & Design Tokens

## Status
Accepted

## Context
Color and spacing design tokens must be centralized and easily manageable.

## Decision
Define CSS custom properties in `app/globals.css` and bind them into `tailwind.config.ts`.

## Rationale
- Enables global dark theme token overrides and seamless utility class integration.

## Consequences
- Utility classes use custom color names (`bg-background`, `text-text-primary`, `border-border`).
