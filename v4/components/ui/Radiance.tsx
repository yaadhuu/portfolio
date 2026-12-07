"use client";

import { useEffect, useRef } from "react";

/*
  The light at the touch: a sun between the fingertips, rays turning slowly, printed as an
  ordered (Bayer) dither in three golds on white so it matches the dithered hands.
  `power` (0..1) comes from the parent: faint while the hands approach, full once they touch.
*/
const INKS = [[255, 243, 160], [255, 212, 0], [245, 163, 0]];
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map((v) => (v + 0.5) / 16);

export default function Radiance({ power }: { power: React.RefObject<number> }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current!, c = cv.getContext("2d")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const PX = 4; // one dither dot = 4 CSS px
    let w = 0, h = 0, img: ImageData, raf = 0, visible = false, shown = 0;
    const size = () => { w = Math.ceil(cv.clientWidth / PX); h = Math.ceil(cv.clientHeight / PX); cv.width = w; cv.height = h; img = c.createImageData(w, h); };
    const frame = (now: number) => {
      shown += ((power.current ?? 0) - shown) * 0.05;
      const t = reduced ? 0 : now / 1000, cx = w / 2, cy = h * 0.47, R = Math.max(w, h) * 0.55, d = img.data;
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const dx = (x - cx) / R, dy = (y - cy) / (R * 0.7), r = Math.hypot(dx, dy), a = Math.atan2(dy, dx);
        const rays = Math.pow(0.5 + 0.5 * Math.cos(a * 14 + t * 0.25), 6) * 0.55 + Math.pow(0.5 + 0.5 * Math.cos(a * 5 - t * 0.15), 4) * 0.3;
        const v = shown * (Math.exp(-r * r * 9) * 1.15 + rays * Math.exp(-r * 3.4));
        const th = B4[(y & 3) * 4 + (x & 3)], i = (y * w + x) * 4;
        const lvl = v * 3 - th; // 0..3 levels of ink
        const k = lvl > 2 ? 2 : lvl > 1 ? 1 : lvl > 0 ? 0 : -1;
        if (k < 0) { d[i + 3] = 0; continue; }
        // deepest gold in the halo, pale at the core so the centre reads as light
        const ink = r < 0.08 ? INKS[0] : INKS[2 - k];
        d[i] = ink[0]; d[i + 1] = ink[1]; d[i + 2] = ink[2]; d[i + 3] = 255;
      }
      c.putImageData(img, 0, 0);
      if (visible && !reduced) raf = requestAnimationFrame(frame);
    };
    const ro = new ResizeObserver(() => { size(); frame(performance.now()); });
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; cancelAnimationFrame(raf); if (visible) raf = requestAnimationFrame(frame); });
    ro.observe(cv); io.observe(cv);
    return () => { ro.disconnect(); io.disconnect(); cancelAnimationFrame(raf); };
  }, [power]);

  return <canvas ref={ref} aria-hidden="true" className="touch-radiance" />;
}
