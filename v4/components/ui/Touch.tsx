"use client";

import { useEffect, useRef } from "react";
import Radiance from "@/components/ui/Radiance";

/*
  Footer signature. The two hands from the Creation of Adam (dithered, public/adam) slide in
  from the edges as the footer scrolls into view and almost touch when the page bottoms out.
  At the touch, "Engineering is Art." writes itself in left to right (clip reveal).
  --t (0..1, eased) drives the hands; data-touched flips once and stays.
*/
export default function Touch() {
  const ref = useRef<HTMLDivElement>(null);
  const power = useRef(0); // light behind the hands: 0.15 of approach, full on touch

  useEffect(() => {
    const el = ref.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      // 0 when the block's top enters the viewport, 1 once its bottom is 12% above the fold.
      const t = reduced ? 1 : Math.min(1, Math.max(0, (innerHeight - r.top) / (r.height + innerHeight * 0.12)));
      el.style.setProperty("--t", (1 - Math.pow(1 - t, 3)).toFixed(4));
      if (t > 0.97) el.dataset.touched = "true";
      power.current = el.dataset.touched ? 1 : t * 0.18;
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => { cancelAnimationFrame(raf); removeEventListener("scroll", on); removeEventListener("resize", on); };
  }, []);

  return (
    <div ref={ref} className="touch" aria-label="Engineering is Art.">
      <Radiance power={power} />
      <div className="touch-hands" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element -- 1-bit art: pixelated scaling, no optimiser resampling */}
        <img src="/adam/left.png" alt="" width={624} height={400} className="touch-hand touch-left" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/adam/right.png" alt="" width={592} height={400} className="touch-hand touch-right" />
        <i className="touch-spark" />
      </div>
      <p className="touch-words" aria-hidden="true">Engineering is <em>Art.</em></p>
    </div>
  );
}
