"use client";

import { useEffect, useRef } from "react";
import { quote } from "@/lib/site";

// A pause between sections: the line darkens word by word as it scrolls through the screen.
export default function Quote() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current!;
    let raf = 0;
    const update = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (innerHeight * 0.85 - r.top) / (r.height * 0.9)));
      el.style.setProperty("--q", p.toFixed(3));
    };
    const on = () => { if (!raf) raf = requestAnimationFrame(update); };
    update();
    addEventListener("scroll", on, { passive: true });
    return () => { cancelAnimationFrame(raf); removeEventListener("scroll", on); };
  }, []);

  const words = quote.text.split(" ");
  return (
    <section ref={ref} data-theme="#ffffff #111111 #c2410c" className="quote px-[2.5vw] py-[22vh] text-center" aria-label={`${quote.text} ${quote.by}`}>
      <p aria-hidden="true" className="mx-auto max-w-[18ch] font-serif text-[clamp(44px,7vw,120px)] leading-[0.98] tracking-[-0.01em]">
        {words.map((w, i) => (
          <span key={i} className="quote-word" style={{ "--k": i / words.length } as React.CSSProperties}>{w} </span>
        ))}
      </p>
      <p aria-hidden="true" className="mt-8 text-[12px] uppercase tracking-[0.12em] text-mute">{quote.by}</p>
    </section>
  );
}
