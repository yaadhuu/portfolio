export const motionTokens = {micro:.25, ui:.45, reveal:.9, scene:1.2, lines:.08, chars:.025, scrub:.6, out:"expo.out", snap:"power4.out", inOut:"power3.inOut"} as const;
export const moves = [
  ["Line rise","0.90 s / lines 0.08 s","Scroll to lift the two lines out of their masks."],
  ["Blinds","10 strips / scrub 0.6","Scroll to open the TrueFlood chart from its centre."],
  ["Resolve","32 → 1 px / colour 0 → 1","Scroll slowly to bring the Bliss demo into focus. Scroll fast and it stays coarse."],
  ["Ink wake","Decay 1.2 s","Move the pointer over the photo to reveal its colour."],
  ["Clip expand","Scale 1.15 → 1 / scrub 0.6","Scroll to grow the frame to full width."],
  ["Velocity bend","Clamp ±6° / 0.45 s","Change your scroll speed and watch the image settle."],
  ["Pinned sideways","Depth 0.6× / 1.2×","Scroll down to move five interest frames sideways."],
  ["Word scrub","Opacity 0.15 → 1","Scroll to light the sentence word by word."],
  ["Hover trail","Follow 0.12 / skew ±6°","Move through the list; each project's image follows the pointer."],
  ["Counter roll","0.90 s / expo.out","Digits settle on the values from the dated snapshot."],
  ["Line draw","0.90 s / expo.out","Scroll to draw the citation thread to its source line."],
  ["Sand type","Radius 12vw / return 0.8 s","Move through the letters; the particles return in 0.8 s."],
  ["Infinite drag","Wrap x + y / inertia","Drag the 48 Bliss demo photos in any direction."],
  ["Page lift","1.0 s / power3.inOut","Open the diagram as a page, then go back."],
] as const;

