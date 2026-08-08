# ADR 004: Why Current Folder Structure

## Status
Accepted

## Context
The repository requires a clean, predictable component and data organization for long-term scalability.

## Decision
Structure components by architectural responsibility (`canvas/`, `layout/`, `overlay/`, `sections/`, `ui/`) and isolate data in `lib/data.ts`.

## Rationale
- Maintains clear separation of concerns.
- Prevents component monoliths and simplifies AI agent navigation.

## Consequences
- All new UI additions must be categorized strictly according to this directory pattern.
