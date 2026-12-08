"use client";

import { useEffect, useRef } from "react";
import { capabilities } from "@/lib/site";

const INK = "#0d0a08"; // warm night, so the orange dawn reads as light, not fire
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const ease = (t: number) => 1 - Math.pow(1 - t, 3);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/*
  Scroll scene after the hero. A dark curved horizon rises out of the white page with an
  bright orange dawn on its edge (the complement of the site's Klein blue); the curve flattens as it rises until the dark fills the screen,
  the statement reveals, then the dark lifts away from the bottom. Progress p runs 0..1 over
  the section's sticky travel and is also exposed as --p for the CSS text reveals.
*/
export default function Horizon() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const sec = sectionRef.current!;
    const cv = canvasRef.current!;
    const ctx = cv.getContext("2d")!;

    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      sec.dataset.static = "true";
      sec.style.setProperty("--p", "0.7");
      return;
    }

    let W = 0, H = 0, raf = 0;

    // Glow radiating outward (dir 1) or inward-below (dir -1) from a circle edge.
    const glow = (cx: number, cy: number, R: number, edgeY: number, strength: number) => {
      const G = H * 0.5 * strength;
      const g = ctx.createRadialGradient(cx, cy, R, cx, cy, R + G);
      g.addColorStop(0, "rgba(255,244,224,0.95)");
      g.addColorStop(0.06, "rgba(255,170,80,0.85)");
      g.addColorStop(0.3, "rgba(255,98,20,0.3)");
      g.addColorStop(1, "rgba(255,98,20,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, W, H);
      // A hotter, taller bloom in the middle, where the "sun" sits.
      const s = ctx.createRadialGradient(cx, edgeY, 0, cx, edgeY, G * 1.3);
      s.addColorStop(0, "rgba(255,150,60,0.42)");
      s.addColorStop(1, "rgba(255,150,60,0)");
      ctx.fillStyle = s;
      ctx.fillRect(0, 0, W, H);
    };

    const planet = (cx: number, cy: number, R: number, top: boolean) => {
      ctx.fillStyle = INK;
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fill();
      // Hairline rim: white where the sun is, amber toward the sides.
      const rim = ctx.createLinearGradient(0, 0, W, 0);
      rim.addColorStop(0, "rgba(255,130,40,0.7)");
      rim.addColorStop(0.5, "rgba(255,248,235,0.95)");
      rim.addColorStop(1, "rgba(255,130,40,0.7)");
      ctx.strokeStyle = rim;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, R, top ? Math.PI : 0, top ? Math.PI * 2 : Math.PI);
      ctx.stroke();
    };

    const draw = () => {
      raf = 0;
      const r = sec.getBoundingClientRect();
      const p = clamp(-r.top / (r.height - H));
      sec.style.setProperty("--p", p.toFixed(4));

      const a = ease(clamp(p / 0.3));
      const b = ease(clamp((p - 0.78) / 0.22));
      ctx.clearRect(0, 0, W, H);

      if (a >= 1 && b <= 0) {
        ctx.fillStyle = INK;
        ctx.fillRect(0, 0, W, H);
        return;
      }
      if (b <= 0) {
        // In: edge rises from the bottom while the curve flattens.
        const edge = H * (1 - a);
        const R = lerp(W * 0.75, W * 12, a);
        glow(W / 2, edge + R, R, edge, 1 - a * 0.5);
        planet(W / 2, edge + R, R, true);
        if (a > 0.97) { ctx.fillStyle = INK; ctx.fillRect(0, edge + 2, W, H); }
      } else {
        // Out: the dark hangs from the top and lifts; corners clear first.
        const edge = H * (1 - b);
        const R = lerp(W * 12, W * 0.9, b);
        glow(W / 2, edge - R, R, edge, 0.4 + b * 0.6);
        planet(W / 2, edge - R, R, false);
      }
    };

    const schedule = () => { if (!raf) raf = requestAnimationFrame(draw); };
    const size = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      W = cv.clientWidth; H = cv.clientHeight;
      cv.width = W * dpr; cv.height = H * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };

    size();
    addEventListener("scroll", schedule, { passive: true });
    addEventListener("resize", size);
    return () => {
      removeEventListener("scroll", schedule);
      removeEventListener("resize", size);
      cancelAnimationFrame(raf);
    };
  }, []);

  const heading = "Four areas I work across.".split(" ");

  return (
    <section ref={sectionRef} className="horizon" aria-label="How I work">
      <div className="horizon-stage">
        <canvas ref={canvasRef} className="horizon-canvas" aria-hidden="true" />
        <div className="horizon-copy">
          <p className="mb-4 text-[12px] md:mb-6 uppercase tracking-[0.12em] text-[#a39a8f]">How I work</p>
          <h2 className="horizon-statement font-serif">
            {heading.map((w, i) => (
              <span key={i} className="word" style={{ "--t": (0.3 + (i / heading.length) * 0.08).toFixed(3) } as React.CSSProperties}>
                {w}{" "}
              </span>
            ))}
          </h2>
          <ol className="mt-6 border-t md:mt-10 border-white/12">
            {capabilities.map((c, i) => (
              <li key={c.id} className="proof grid gap-x-8 gap-y-2 border-b border-white/12 py-3 md:grid-cols-12 md:py-5"
                style={{ "--t": (0.4 + i * 0.08).toFixed(3) } as React.CSSProperties}>
                <span className="cap-num text-[12px] uppercase tracking-[0.08em] md:col-span-1 md:pt-2">0{i + 1}</span>
                <h3 className="font-serif text-[clamp(22px,2.3vw,36px)] leading-[1.05] md:col-span-4">{c.title}</h3>
                <div className="md:col-span-7">
                  <p className="max-w-[60ch] text-[14px] leading-snug text-[#d9d1c6] md:text-[15px] md:leading-relaxed">{c.summary}</p>
                  <p className="mt-2 hidden text-[11px] uppercase tracking-[0.08em] text-[#8f867b] md:block">{c.tools.join(" · ")}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
