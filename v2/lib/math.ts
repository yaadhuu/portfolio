// Pure helpers shared by the hero and frame engine. Checked by lib/math.check.mjs.

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export const smooth = (v: number) => {
  const t = clamp01(v);
  return t * t * (3 - 2 * t);
};

/** 0 → 1 → 0 window over [a, b] with soft edges of width `fade`. */
export const win = (p: number, a: number, b: number, fade: number) =>
  smooth((p - a) / fade) * (1 - smooth((p - (b - fade)) / fade));

/** Scroll progress → frame position (float), reaching the last frame at `end`. */
export const frameAt = (p: number, end: number, count: number) => clamp01(p / end) * (count - 1);

/** Cover-fit anchored to the top (the frames' bottoms were cropped). */
export function coverTop(iw: number, ih: number, cw: number, ch: number) {
  const s = Math.max(cw / iw, ch / ih);
  const w = iw * s;
  const h = ih * s;
  return { x: (cw - w) / 2, y: 0, w, h };
}

/** Nearest index (searching outward from i) for which `has` is true, or -1. */
export function nearestIndex(i: number, count: number, has: (k: number) => boolean) {
  for (let d = 0; d < count; d++) {
    if (i - d >= 0 && has(i - d)) return i - d;
    if (i + d < count && has(i + d)) return i + d;
  }
  return -1;
}
