# ADR 001: Why Canvas Frame Sequences Instead of MP4 Video

## Status
Accepted

## Context
The hero section requires a frame-accurate, scroll-synchronized animation sequence that reacts smoothly to user scroll position on both desktop and mobile devices.

## Decision
We chose a 100-frame HTML5 Canvas 2D image sequence (`ScrollyCanvas.tsx`) over an HTML5 `<video>` element with scrubbed `currentTime`.

## Rationale
- HTML5 Video scrubbing (`video.currentTime = progress * duration`) causes severe frame stuttering and keyframe decoding delay on WebKit/iOS devices.
- Canvas 2D rendering with windowed image preloading (`WINDOW_SIZE = 10`) allows instant, sub-millisecond frame swaps perfectly locked to scroll progress.

## Consequences
- Requires hosting image frame sequences in `public/frames/`.
- Memory footprint is controlled via moving window image caching.
