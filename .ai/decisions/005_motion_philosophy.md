# ADR 005: Motion Philosophy & Physics Presets

## Status
Accepted

## Context
Animations must feel natural, high-frequency, and tactile without feeling floaty or sluggish.

## Decision
Standardize on Framer Motion spring physics (`stiffness: 150`, `damping: 15`, `mass: 0.1`) and high-end cubic bezier ease curves (`[0.16, 1, 0.3, 1]`).

## Rationale
- Provides immediate tactile response to cursor and scroll movement.

## Consequences
- Custom spring settings must be reused across interactive primitives.
