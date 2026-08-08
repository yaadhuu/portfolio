# Canvas Engine Architecture

## Purpose
In-depth technical specification of the scroll-synchronized HTML5 Canvas sequence renderer (`ScrollyCanvas.tsx`).

## Core Architecture
- **Frame Total**: `FRAME_COUNT = 100` (Index 0 to 99).
- **Window Size**: `WINDOW_SIZE = 10` (Loads frames `current - 10` to `current + 10`).
- **Aspect Aspect Cover Fitting**: Calculates scale factor `Math.max(cW / iW, cH / iH)` to ensure edge-to-edge cover positioning without distortion.
- **High-DPI Scaling**: Multiplies canvas buffer dimensions by `window.devicePixelRatio` and calls `ctx.scale(dpr, dpr)`.
- **Resize Debouncing**: 150ms timeout debounce on window resize events to prevent canvas buffer re-allocation spam.

## Code Blueprint
```typescript
const scale = Math.max(cW / iW, cH / iH);
const w = iW * scale;
const h = iH * scale;
const x = (cW - w) / 2;
const y = (cH - h) / 2;
ctx.clearRect(0, 0, cW, cH);
ctx.drawImage(img, x, y, w, h);
```

## Acceptance Criteria
- Initial frame (Frame 0) MUST load and render first before page loading indicator dismisses.

## Examples
- Draw image cover math in [ScrollyCanvas.tsx:L52-L73](file:///z:/portfolio/components/canvas/ScrollyCanvas.tsx#L52-L73).

## Best Practices & Anti-patterns
- **Best Practice**: Cache loaded images in `imagesRef.current` object map.
- **Anti-pattern**: Triggering full canvas image sequence reloads on every minor window resize.

## Future Improvements & Related Documents
- OffscreenCanvas rendering off main thread.
- **Related Documents**:
  - [04_HERO_EXPERIENCE.md](file:///z:/portfolio/.ai/docs/04_HERO_EXPERIENCE.md)
