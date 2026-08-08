# Folder Hierarchy & Responsibilities

## Purpose
Directory map detailing the role of every folder and subfolder in the repository.

## Directory Layout
```
z:/portfolio/
├── .ai/                    # AI Workspace knowledge base & guidelines
├── app/                    # Next.js App Router routes & global styles
│   ├── api/                # Backend API endpoints (e.g. contact email handling)
│   ├── projects/[id]/      # Dynamic project detail routes (SSG)
│   ├── globals.css         # CSS custom variables & global utility styles
│   ├── layout.tsx          # Root HTML shell & provider setup
│   └── page.tsx            # Main portfolio index page
├── components/             # React UI components
│   ├── canvas/             # Canvas frame sequence engine (ScrollyCanvas.tsx)
│   ├── layout/             # Navigation & smooth scroll provider
│   ├── overlay/            # Scroll-synchronized text overlays
│   ├── sections/           # Modular landing page sections
│   └── ui/                 # Micro-interaction primitives (Spotlight, Tilt, Magnetic)
├── lib/                    # Data sources, data contracts, and utility functions
│   ├── constants.ts        # Scroll copy ranges & tech group data
│   ├── data.ts             # Primary structured projects, experience, skills data
│   ├── projects.ts         # Unused legacy project contracts (flagged tech debt)
│   ├── skill-icons.ts      # Skill icon SVG string definitions
│   └── utils.ts            # Class merge utility (cn)
├── public/                 # Static assets & canvas frame image sequences
│   └── frames/             # Breakpoint-specific frames (desktop, tablet, mobile)
├── next.config.js          # Next.js compiler settings
├── tailwind.config.ts      # Tailwind token mappings
└── tsconfig.json           # TypeScript configuration
```

## Acceptance Criteria
- New components must be placed strictly in the correct subfolder based on their architectural role.

## Examples
- Section component placement in `components/sections/`.

## Best Practices & Anti-patterns
- **Best Practice**: Group reusable UI primitives inside `components/ui/`.
- **Anti-pattern**: Placing random helper files directly inside `app/`.

## Future Improvements & Related Documents
- Cleaning up legacy `lib/projects.ts` file.
- **Related Documents**:
  - [architecture.md](file:///z:/portfolio/.ai/context/architecture.md)
