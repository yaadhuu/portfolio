# AI Workspace: Yaadhu Krishna Portfolio System

Welcome to the AI Workspace of the portfolio repository. This directory (`.ai/`) acts as the permanent knowledge base, design system blueprint, and execution framework for both human developers and autonomous AI coding agents (such as Claude Code, Cursor, Codex, and Antigravity).

---

## 1. Purpose

The purpose of this workspace is to bridge the gap between traditional codebase files and cognitive agent execution. By establishing structured, explicit architectural contexts, creative directives, design decisions, and step-by-step checklists, we eliminate context drift and preserve the artistic and engineering integrity of this project.

## 2. Responsibilities

- **Maintain Aesthetic Integrity**: Preserve the "editorial luxury" and "cinematic scrollytelling" motion system.
- **Architectural Guardrails**: Block visual clutter, off-grid elements, redundant libraries, or sub-par motion profiles.
- **Ensure Code Scalability**: Align new features with React 19 rules, Next.js App Router rules, and efficient Canvas preloading patterns.

## 3. Goals

- Provide a single source of truth for the codebase structure and motion engine.
- Set high-quality gates that prevent regressions in Core Web Vitals (INP, LCP, CLS) and accessibility (WCAG 2.2 AA).
- Maintain historical and architectural decisions so that any future AI agent can self-onboard and start contributing within 10 seconds.

---

## 4. Design & Engineering Philosophy

- **Editorial Luxury**: Design with generous whitespace, sharp typography ratios (using Geist Sans and Space Grotesk), and high contrast grids. Less is more.
- **Intentional Motion**: Animations must never feel cheap or bouncy without cause. We use custom spring dynamics (`stiffness: 150`, `damping: 15`, `mass: 0.1` as seen in `MagneticButton.tsx`) and scroll-synced image arrays to create tactile interactions.
- **Performant Canvas Rendering**: Complex visual sequences must use windowed preloading (as implemented in `ScrollyCanvas.tsx`) to avoid network spam and main-thread blocks.

---

## 5. Implementation Guidelines

### Developer & AI Agent Onboarding Flow
1. **Initialize Context**: Read [CLAUDE.md](file:///z:/portfolio/CLAUDE.md) first to learn the core execution commands and code conventions.
2. **Consult Vision & Design DNA**: Review [.ai/docs/00_PROJECT_VISION.md](file:///z:/portfolio/.ai/docs/00_PROJECT_VISION.md) and [.ai/docs/02_DESIGN_DNA.md](file:///z:/portfolio/.ai/docs/02_DESIGN_DNA.md).
3. **Analyze Code Context**: Browse [.ai/context/folder-structure.md](file:///z:/portfolio/.ai/context/folder-structure.md) and [.ai/context/canvas-engine.md](file:///z:/portfolio/.ai/context/canvas-engine.md) to understand current implementations.
4. **Choose Task**: Find an open item in [.ai/tasks/backlog.md](file:///z:/portfolio/.ai/tasks/backlog.md) or follow the prompts in `.ai/prompts/`.
5. **Enforce Quality Gate**: Run audits using the files under `.ai/reviews/` and ensure checks in [.ai/docs/09_QUALITY_GATE.md](file:///z:/portfolio/.ai/docs/09_QUALITY_GATE.md) pass.

---

## 6. Acceptance Criteria

Any task executed in this workspace must meet the following criteria:
- **Zero Regression**: Performance and layout behavior of existing elements must remain unchanged.
- **Typographic System Alignment**: Colors must match theme CSS variables in [app/globals.css](file:///z:/portfolio/app/globals.css) and layout must use Tailwind classes matching the design token bindings.
- **Fully Documented**: Any major technical shift must be recorded in `.ai/decisions/`.

---

## 7. Examples

### Recommended Workflow for Implementing a Feature (e.g. Project Gallery filter)
1. Developer selects: `implement-feature.md` template.
2. Reads `.ai/context/reusable-components.md` to see if existing filters or buttons exist.
3. Builds the filter logic with zero layout shifts.
4. Validates via `.ai/reviews/engineering-review.md`.

---

## 8. Best Practices & Anti-patterns

### Best Practices
- Refer to active code symbols using absolute or relative paths with line ranges (e.g., [ScrollyCanvas.tsx:L80-L91](file:///z:/portfolio/components/canvas/ScrollyCanvas.tsx#L80-L91)).
- Keep canvas preloads clean using a moving cache window (WINDOW_SIZE = 10).

### Anti-patterns
- Adding heavy visual frameworks (like Framer Motion 3D or R3F) when standard Canvas 2D satisfies performance budgets.
- Adding hardcoded strings instead of structuring content in `lib/data.ts`.

---

## 9. Future Improvements & Related Documents

- **Future Improvements**: We plan to automate local testing of preloads and generate automated lighthouse scores in CI.
- **Related Documents**:
  - [CLAUDE.md](file:///z:/portfolio/CLAUDE.md)
  - [.ai/docs/07_ENGINEERING_RULES.md](file:///z:/portfolio/.ai/docs/07_ENGINEERING_RULES.md)
  - [.ai/docs/09_QUALITY_GATE.md](file:///z:/portfolio/.ai/docs/09_QUALITY_GATE.md)
