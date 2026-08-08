# AI Prompt: Implement Feature

## Purpose
Standardized prompt template to guide an AI agent in implementing a new feature without breaking existing UI or canvas sequence mechanics.

## Instructions for AI Agent
When given a feature implementation request, follow these steps:
1. Read [.ai/docs/07_ENGINEERING_RULES.md](file:///z:/portfolio/.ai/docs/07_ENGINEERING_RULES.md) and [.ai/context/architecture.md](file:///z:/portfolio/.ai/context/architecture.md).
2. Check `lib/data.ts` to see if new data models or contracts are required.
3. Build the component using existing design tokens (`var(--bg-primary)`, `var(--border)`, `font-archivo`, `font-space`).
4. Ensure zero CLS and include `prefers-reduced-motion` compliance.
5. Run `npm run build` and `npm run lint` to verify zero errors.

## Prompt Input Template
```markdown
### Feature Name: [Insert Feature Name]
### Description: [Insert Feature Description]
### Affected Components: [Insert Component Paths]
### Expected Outcome: [Insert Expected Behavior]
```
