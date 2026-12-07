# Portfolio media

Add owner-cleared material here. Run `npm run media:check` after dropping a file in. Development startup and production builds also run the check. Each image gets an orientation-corrected Proof and a two-colour Plate at `/media-derived/<original path>.webp` and `/media-derived/<original path>.plate.png`. Keep the original extension in the derived name. Videos stay in their original slots.

| Material | Filename relative to this directory |
|---|---|
| Portrait and avatar | `me/portrait.jpg`, `me/avatar.png` |
| Interests | `interests/<name>/` containing JPG, PNG, WebP or MP4 files |
| Project cover, screenshots and video | `<slug>/cover.jpg`, `<slug>/shot-01.png` onward, `<slug>/demo.mp4` |
| Event photos | `honors/` |

Project slugs are bliss, trueflood, fedsentry, studymind, lyra, dithering, compparity, ozilly, primetrade, devos and ocr-glasses. The inventory reports missing media as pending owner input. The foundation route uses separate labelled type studies in `public/studies/`.

For the motion lab, each slot resolves to the owner's file first, then the identical relative filename in `_temp/`, then the original typographic stand-in with the missing filename. New files take effect on the next build. The checker prints every temporary image still serving a slot. Development shows a TEMP label. Production omits the label. [Temporary file credits](_temp/CREDITS.md) list each source, including individual crops.

