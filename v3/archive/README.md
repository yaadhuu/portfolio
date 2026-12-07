# Archive (not built)

Moved out of the app in M7 so nothing here ships. Kept so it can be restored.

- `foundation/`: the M2 `/foundation` test page with the dither Plate engine (`proof/`). The owner ruled out dither (M4). To restore, move `foundation/` back to `app/foundation/` and fix the `./proof/*` imports.
- `components.json`: the shadcn config from the scaffold. No shadcn components are used.
- `favicon.ico`: the Next.js default icon; replaced by `app/icon.svg`.
- `foundation/foundation.spec.ts`: its e2e test.
- `foundation/prepare-plate.mjs` and `foundation/studies/`: dither plate builder and its sample images (the media script no longer makes plates).
