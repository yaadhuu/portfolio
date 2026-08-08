# AI Prompt: Optimize Performance

## Purpose
Prompt template for profiling and optimizing canvas sequence rendering, frame load windows, or bundle sizes.

## Instructions for AI Agent
1. Review [.ai/context/canvas-engine.md](file:///z:/portfolio/.ai/context/canvas-engine.md) and [.ai/reviews/performance-review.md](file:///z:/portfolio/.ai/reviews/performance-review.md).
2. Verify image preloading moving window logic (`WINDOW_SIZE = 10`).
3. Ensure expensive event listeners are debounced.
