"use client";

import { useEffect, useRef } from "react";

/*
  Generative artworks, one per project, each drawn from the project's own idea.
  Not screenshots and not measured output: illustrations of what each system does.
  One canvas, one draw loop that runs only while visible; reduced motion draws a still frame.
*/

const INK = "#111111";
const MUTE = "#b9b9b4";
const ACCENT = "#002fa7";
const PAPER = "#f6f6f3";

type Draw = (c: CanvasRenderingContext2D, w: number, h: number, t: number) => void;

// Seeded random so every visit shows the same composition.
const rand = (seed: number) => () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;

// Bliss: photos as a galaxy grouped by meaning; one cluster is the "match" for a search.
const galaxy = (() => {
  const r = rand(7);
  const pts = Array.from({ length: 520 }, (_, i) => {
    const arm = i % 3, d = Math.pow(r(), 0.6);
    return { a: arm * ((Math.PI * 2) / 3) + d * 4.2 + (r() - 0.5) * 0.5, d, s: r() < 0.08 ? 3 : 1.7, hit: arm === 1 && d > 0.45 && d < 0.6 };
  });
  const draw: Draw = (c, w, h, t) => {
    const cx = w / 2, cy = h / 2, R = Math.min(w, h) * 0.46, spin = t * 0.00006;
    for (const p of pts) {
      const x = cx + Math.cos(p.a + spin) * p.d * R * 1.35, y = cy + Math.sin(p.a + spin) * p.d * R * 0.78;
      c.fillStyle = p.hit ? ACCENT : p.d < 0.18 ? INK : "#9d9d98";
      c.fillRect(x, y, p.s * (p.hit ? 1.6 : 1), p.s * (p.hit ? 1.6 : 1));
    }
    const hit = pts.find((p) => p.hit)!;
    const hx = cx + Math.cos(hit.a + spin) * hit.d * R * 1.35, hy = cy + Math.sin(hit.a + spin) * hit.d * R * 0.78;
    c.strokeStyle = ACCENT; c.lineWidth = 1;
    c.beginPath(); c.arc(hx, hy, 18 + Math.sin(t * 0.003) * 3, 0, Math.PI * 2); c.stroke();
    label(c, hx + 26, hy + 4, "“dog on a beach” · matched here", ACCENT);
  };
  return draw;
})();

// TrueFlood: a river level with one flood peak, drawn over time; crossing the threshold fires an alert with its reason.
const river: Draw = (c, w, h, t) => {
  const n = 160, th = 0.62, pad = h * 0.14, base = h - pad, top = pad;
  const v = (i: number) => { const x = i / (n - 1); return 0.3 + 0.06 * Math.sin(x * 12) + 0.035 * Math.sin(x * 31 + 1) + 0.42 * Math.exp(-(((x - 0.72) / 0.07) ** 2)); };
  const Y = (val: number) => base - val * (base - top);
  const shown = Math.floor(((t * 0.00012) % 1.25) * n);
  c.setLineDash([4, 5]); c.strokeStyle = MUTE; c.beginPath(); c.moveTo(0, Y(th)); c.lineTo(w, Y(th)); c.stroke(); c.setLineDash([]);
  label(c, 12, Y(th) - 8, "alert threshold", "#8a8a86");
  c.strokeStyle = INK; c.lineWidth = 1.4; c.beginPath();
  let crossed = -1;
  for (let i = 0; i <= Math.min(shown, n - 1); i++) {
    const x = (i / (n - 1)) * w;
    if (i) c.lineTo(x, Y(v(i))); else c.moveTo(x, Y(v(i)));
    if (crossed < 0 && v(i) >= th) crossed = i;
  }
  c.stroke();
  if (crossed >= 0 && shown >= crossed) {
    const x = (crossed / (n - 1)) * w, y = Y(v(crossed));
    c.fillStyle = ACCENT; c.beginPath(); c.arc(x, y, 4, 0, Math.PI * 2); c.fill();
    label(c, x - 150, y - 16, "ALERT · level above threshold", ACCENT);
  }
};

// StudyMind AI: a page of text; one line is retrieved and cited.
const page: Draw = (c, w, h, t) => {
  const pw = Math.min(w * 0.42, h * 0.62), ph = pw * 1.3, px = w * 0.16, py = (h - ph) / 2;
  c.fillStyle = "#fff"; c.fillRect(px, py, pw, ph); c.strokeStyle = "#e4e4e0"; c.strokeRect(px, py, pw, ph);
  const r = rand(3), lines = 17, hit = 9, phase = (t * 0.0004) % 1;
  for (let i = 0; i < lines; i++) {
    const y = py + ph * 0.1 + i * (ph * 0.8) / lines, lw = pw * (0.55 + r() * 0.3);
    if (i === hit) { c.fillStyle = "rgba(0,47,167,0.14)"; c.fillRect(px + pw * 0.1 - 4, y - 5, lw * Math.min(1, phase * 2.2) + 8, 10); }
    c.fillStyle = i === hit ? ACCENT : "#cfcfca"; c.fillRect(px + pw * 0.1, y - 1.5, lw, 3);
  }
  label(c, px + pw * 0.1, py + ph + 18, "p. 12", "#8a8a86");
  if (phase > 0.45) {
    const ax = px + pw + 24, ay = py + ph * 0.1 + hit * (ph * 0.8) / lines;
    c.strokeStyle = ACCENT; c.beginPath(); c.moveTo(px + pw - 6, ay); c.lineTo(ax, ay); c.stroke();
    label(c, ax + 8, ay - 10, "Answer", INK);
    label(c, ax + 8, ay + 8, "…as defined on p. 12 [1]", ACCENT);
  }
};

// Lyra: a piano roll; notes light up as they cross the playhead.
const roll = (() => {
  const r = rand(11);
  const notes = Array.from({ length: 70 }, () => ({ x: r() * 3, k: Math.floor(r() * 26), l: 0.04 + r() * 0.14 }));
  const draw: Draw = (c, w, h, t) => {
    const keys = 26, kh = (h * 0.8) / keys, top = h * 0.1, kw = w * 0.06, head = w * 0.38, off = (t * 0.00005) % 1;
    for (let k = 0; k < keys; k++) {
      c.fillStyle = [1, 3, 6, 8, 10].includes(k % 12) ? INK : "#fff";
      c.fillRect(0, top + k * kh, kw, kh - 1);
    }
    for (const n of notes) {
      for (const shift of [0, 3]) {
        const x = kw + ((n.x + shift - off * 3) / 1.6) * w, len = n.l * w;
        if (x > w || x + len < kw) continue;
        const on = x <= head && x + len >= head;
        c.fillStyle = on ? ACCENT : MUTE;
        c.fillRect(Math.max(kw, x), top + n.k * kh + 1, len, kh - 3);
      }
    }
    c.fillStyle = ACCENT; c.fillRect(head, top - 6, 1, h * 0.8 + 12);
    label(c, head + 8, top - 10, "frame-level prediction", ACCENT);
  };
  return draw;
})();

function label(c: CanvasRenderingContext2D, x: number, y: number, text: string, color: string) {
  c.font = "11px ui-monospace, monospace"; c.fillStyle = color; c.fillText(text, x, y);
}

const ART: Record<string, Draw> = { bliss: galaxy, trueflood: river, "studymind-ai": page, lyra: roll };

export default function ProjectArt({ slug, className = "" }: { slug: string; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const cv = ref.current!, c = cv.getContext("2d")!, draw = ART[slug];
    if (!draw) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, raf = 0, visible = false;

    const frame = (t: number) => {
      c.fillStyle = PAPER; c.fillRect(0, 0, w, h);
      draw(c, w, h, still ? 60000 : t);
      if (visible && !still) raf = requestAnimationFrame(frame);
    };
    const size = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = cv.clientWidth; h = cv.clientHeight;
      cv.width = w * dpr; cv.height = h * dpr; c.setTransform(dpr, 0, 0, dpr, 0, 0);
      frame(performance.now());
    };
    const ro = new ResizeObserver(size);
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible) raf = requestAnimationFrame(frame);
    });
    ro.observe(cv); io.observe(cv);
    return () => { ro.disconnect(); io.disconnect(); cancelAnimationFrame(raf); };
  }, [slug]);

  return <canvas ref={ref} className={`block h-full w-full ${className}`} aria-hidden="true" />;
}
