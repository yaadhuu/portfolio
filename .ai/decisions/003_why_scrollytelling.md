# ADR 003: Why Scrollytelling Hero Architecture

## Status
Accepted

## Context
Initial landing impressions need to captivate visitors while progressively introducing Yeadhu's identity, specialization, and engineering philosophy.

## Decision
Implement a 500vh scroll-pinned hero section combining `ScrollyCanvas` with layered motion overlays (`Overlay.tsx`).

## Rationale
- Engages visitors interactively without requiring complex UI navigation.
- Progressively reveals key narrative points synced to scroll depth.

## Consequences
- Content section begins after 500vh sticky releases (`z-20 bg-[#0a0a0a]`).
