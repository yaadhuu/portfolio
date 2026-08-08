# AI Prompt: Implement Motion

## Purpose
Prompt template for implementing Framer Motion animations or scroll-linked transforms.

## Instructions for AI Agent
1. Consult [.ai/docs/05_MOTION_SYSTEM.md](file:///z:/portfolio/.ai/docs/05_MOTION_SYSTEM.md).
2. Use standard spring parameters (`stiffness: 150`, `damping: 15`, `mass: 0.1`) or ease curves (`[0.16, 1, 0.3, 1]`).
3. Animate strictly `opacity` and `transform` properties.
4. Implement `prefers-reduced-motion` fallbacks using `window.matchMedia`.
