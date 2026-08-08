# ADR 006: Typography Philosophy & Font Pairings

## Status
Accepted

## Context
Typography must convey both technical precision (code/data) and editorial elegance (headings).

## Decision
Pair `Geist Sans` (body), `Geist Mono` (code tags), `Archivo` (headings), and `Space Grotesk` (metadata/subtitles).

## Rationale
- Archivo delivers strong, architectural headline impact.
- Space Grotesk adds a modern technical aesthetic to metadata labels and badges.

## Consequences
- Requires font loading via Next.js Google Fonts and Geist font packages in `app/layout.tsx`.
