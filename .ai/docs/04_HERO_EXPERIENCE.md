# 04. Hero Experience & ScrollyCanvas

## Purpose
Documents the core interactive hero section featuring the 100-frame image sequence rendered on an HTML5 canvas synchronized with scroll progress.

## Responsibilities
- Manage high-fps 2D canvas drawing, windowed image preloading, viewport resize debouncing, and responsive device breakpoints.

## Goals
- Instant initial render (Frame 0 loads first, unlocking page visibility).
- Zero main-thread scrolling stutter.

## Design Philosophy
- Cinematic visual narrative anchored by smooth scroll progress across a 500vh container.

## Engineering Philosophy
- **Windowed Preloading**: Preloads frames within a moving range (`[current - 10, current + 10]`) instead of firing 100 simultaneous image requests.
- **DPR Scaling**: Adjusts canvas width/height by `window.devicePixelRatio` for high-DPI (Retina) displays.

## Implementation Guidelines
- Container height: `h-[500vh]`.
- Frame index formula: `Math.round(frameIndex.get())`.
- Device Breakpoints: `mobile` (<768px), `tablet` (<1024px), `desktop` (>=1024px).

## Acceptance Criteria
- Frame 0 load MUST trigger `setLoaded(true)` and draw immediately.
- Window resizing MUST execute debounced (150ms) to prevent memory churn.

## Examples
- Windowed preloading loop: [ScrollyCanvas.tsx:L75-L92](file:///z:/portfolio/components/canvas/ScrollyCanvas.tsx#L75-L92).

## Best Practices & Anti-patterns
- **Best Practice**: Retain image instances in `imagesRef.current` to prevent garbage collection spikes.
- **Anti-pattern**: Re-instantiating `new Image()` on every single animation frame.

## Future Improvements & Related Documents
- Web Worker image decompression pipeline.
- **Related Documents**:
  - [05_MOTION_SYSTEM.md](file:///z:/portfolio/.ai/docs/05_MOTION_SYSTEM.md)
  - [canvas-engine.md](file:///z:/portfolio/.ai/context/canvas-engine.md)
