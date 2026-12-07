# RESOLVE

Art direction for Yadhu Krishna · 4 December 2026

The E in YEADHU gives this portfolio a piece of type that belongs to one person. Lift it out and the name reads YADHU. Look closely at its printed edge and a solid stroke becomes a field of dots. That change of scale is how “Engineering is art” should feel here. The same gesture later lets a visitor look inside a piece of work.

![Material study showing a dithered capital E alongside the same letter printed in blue on folded paper](../v3/docs/qa/m1/plate-proof.png)

*Original generated print study for review. The fold is the detail to watch. On the left a change in dot density describes its edge. On the right the light caught in the crease does the same job. The two impressions differ slightly in alignment. In the site both states must sample the exact same source and crop.*

## Still composition

Use a cool, nearly white sheet (#F7F8F5), deep blue-black ink (#131627), and one ultramarine (#233ABB) for the loose E, links and focus. A quiet slate (#525969) carries captions. Project media keeps its own colour. Paper grain belongs inside a photographed object. The reading surface stays clean.

Set the name and large project titles in **Barlow Condensed Semibold**. Its narrow capitals let the name hold its scale on a phone. Set prose, controls and figures in **Source Sans 3**. Give case-study paragraphs about 60 characters per line. Let captions sit close enough to their images to be read as one thought. Reserve uppercase for the name artwork and the required STAND-IN stamp. These are type selections for M2. No font files were added in M1.

On desktop, keep a common left margin for titles and links. Give a featured image roughly two thirds of the available width and let the short description sit alongside its bottom edge. The open space above the description helps the eye find the one detail being discussed. On a phone the reading order is title, one-line purpose, image and caption, then case-study link. Keep the subject in frame even when that means a smaller image. For StudyMind, keep the entire cited passage visible even if its cover ends up taller than the others.

## The gesture

Give each featured image a visible **Show colour** button beside its caption. Activate it and a single straight edge passes across the image, like lifting a print to inspect the sheet underneath. The pixels on either side line up. One pass, about 320 ms, then complete stillness. The button becomes **Show dither**. The selection holds while the visitor reads or scrolls away and comes back. A second activation mid-pass reverses from the current position. No drag, hover discovery or hold is required.

Use the same button on touch and keyboard. Keep focus on it after activation and announce the chosen state with the image name. With reduced motion, swap directly between the two finished images. With no GPU, switch the HTML image between its prepared Plate and Proof. With scripting disabled, show the full-colour source, caption and case-study link.

## Opening and closing

Put **Yadhu Krishna**, a short description of his work, and **Work**, **Resume**, **Contact** in the first reading order. Work jumps directly to featured projects. Contact lands on the email actions at the foot. Keep the readable name in HTML from the first paint. The separate name artwork can move the E out of YEADHU without changing the accessible heading or making anyone wait. M3 will compare three compositions for this opening.

At the foot, the loose E returns beside the large YADHU impression. A **Put the E back** button seats it between Y and A, leaving YEADHU visible until the visitor chooses “Remove the E”. A short caption connects the two spellings to the site and résumé. Copy email, the mail link and social links sit above the impression and keep their positions. On a narrow phone the mark fits on one line, even in its six-letter state. This gives the footer an ending a visitor can make happen.

## What earns the space between them

Open the editorial sequence with Dither, the one confirmed interest. A single source shown at full size, with one enlarged edge beside it, can explain what Yadhu likes as soon as his own words arrive. Let that detail lead into the featured work. Additional interests each get one chosen piece and a line in his words. A recruiter can go straight past this sequence using Work.

| Featured work | What the visitor should be able to inspect |
|---|---|
| Bliss | One search and the area of a returned photo that explains the match. Lead with this detail. Save the full galaxy for the case study. Request a cleared example from the owner. |
| TrueFlood | A gauge reading beside the rule that explains an alert. Distinguish the rule from the model advisory. The case study includes the demo-data result where persistence wins. |
| StudyMind AI | A question, its answer, and the cited lines on the PDF page. Use an owner-cleared page. Keep the citation readable in a plain-text caption. |
| Lyra | Align a short audio excerpt, its spectrogram and the predicted piano notes on one time axis. Use an owner-supplied output and offer playback on request. |
| Dithering Web | Give the before and after identical crops. A magnified fragment can show which tones survived the conversion. Link to the confirmed code repository. |
| FedSentry | Follow one labelled illustrative input through triage and the decision gate. Keep figures out until the owner confirms the run. |

Show the six projects as a sequence with a few large images and quieter entries. Let the amount of evidence determine the space each gets. Every labelled illustration or scripted demo needs a short limit next to it. The rest of the work fits in a text index, followed by compact experience and honors. Each featured title leads to its own case study. About and the HTML résumé carry the longer record.

## How the image should work

1. Deliver the HTML name, links, captions and dimensioned media first. Derive a still Plate from the actual source file. Dropping owner media into the brief's named slots should update both impressions on the next build. Empty slots reserve the same dimensions and carry STAND-IN plus the expected filename. The review image above stays in QA.
2. Enhance visible media with one Three.js canvas. A custom fragment shader samples one texture in image coordinates, compares luminance to an ordered threshold pattern for Plate, and samples the original colour for Proof. Anchor the dots to the image so they travel with it during scroll. Clip rendering to the DOM image bounds. Keep HTML controls above it.
3. GSAP drives the reveal edge. Its ticker also advances Lenis when smooth scrolling is enabled, with Lenis autoRaf off and ScrollTrigger updated on scroll. Leave touch scrolling native. Render only when a visible image or its position changes. On context loss immediately expose the matching DOM still and keep controls usable.

## Where it could fail

- **Fine detail vanishes.** A dithered screenshot can make an interface illegible. Start each technical case study in colour, give evidence a readable caption and crop to one decisive detail. Test both the E and a text-heavy image before committing to dot size.
- **The pattern crawls while scrolling.** Check a slow trackpad pass and a phone flick. If pixels shimmer, use the prepared still during movement and recheck alignment at rest. Avoid changing dot size with scroll speed.
- **A beautiful name can bury the work.** Check the first screen at 360px with large text and the canvas disabled. Work, Resume and Contact must remain ordinary reachable links. Leave the art smaller if necessary.
- **Stand-ins can make unrelated projects look the same.** Vary the evidence itself. Ask for a Bliss match, a cited page and paired Lyra input/output before asking for six covers. Keep missing evidence visibly labelled.
- **Rendering costs are unknown.** In M2, compare the same test page with and without enhancement. Check reduced motion, keyboard reversal, context loss and idle rendering. The brief's mobile LCP, CLS and frame-rate figures are targets until measured.

## Owner material

Approval of the direction is enough for M2. For M5, ask for three to five interests with a sentence in Yadhu's own words and an image or clip for each. For M6, request the project evidence above, contributions and unresolved claims from brief §9. Portrait and avatar can arrive later. Personal publication permissions remain separate.

## Study provenance

The built-in imagegen tool generated the review still with the following prompt.

> Make a landscape diptych for an editorial art-direction review, a single flat sheet showing exactly the same macro photograph twice in two equal full-bleed vertical panels. Subject: a small once-folded sheet of uncoated white proof paper printed with one enormous condensed, solid ultramarine capital E in letterpress. Close crop with just enough margin to read the entire E; the piece of paper is tilted slightly, a diagonal fold crosses a blue bar; no objects beside it. RIGHT: rich full-colour photograph, cobalt ink, paper fibres, soft directional daylight and a crisp fold casting a pale blue-grey shadow. LEFT: replicate the right panel's exact subject pose, crop, scale, fold and light; convert it entirely to a rigorous coarse pixel dither of just dark ink and white paper, including the shadows and edge of the E. It must look like an actual ordered binary dither print with visible square dots, not grey noise. No other words, captions, numbers, marks, UI, fingers, frames or dividers. The image is a study of the change of medium. Sophisticated restrained printcraft, no decoration.
