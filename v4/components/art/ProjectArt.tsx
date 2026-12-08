"use client";

import { useEffect, useRef } from "react";

/*
  Generative artworks, one per project, each drawn from the project's own idea.
  Not screenshots and not measured output: illustrations of what each system does.
  One canvas, one draw loop that runs only while visible; reduced motion draws a still frame.
*/

const INK = "#111111";
const MUTE = "#b9b9b4";
const ACCENT = "#c2410c";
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

// TrueFlood: a live hydrograph. Rain falls into gauges, the observed level scrolls in, the model
// draws a two-day forecast cone past "now", and when the cone crosses the threshold an alert card
// states its reason. Illustration of the system, not measured data.
const river: Draw = (c, w, h, t) => {
  const left = w * 0.06, right = w * 0.94, top = h * 0.2, base = h * 0.86, nowX = left + (right - left) * 0.68;
  const Y = (v: number) => base - v * (base - top);
  const s = t * 0.00035;
  const lvl = (x: number) => { const u = x + s; return 0.32 + 0.05 * Math.sin(u * 2.1) + 0.03 * Math.sin(u * 5.3 + 1) + 0.4 * Math.max(0, Math.sin(u * 0.85)) ** 6; };
  const X = (i: number, n: number) => left + (i / n) * (right - left);
  // grid
  c.strokeStyle = "#e7e7e2"; c.lineWidth = 1;
  for (let i = 0; i <= 8; i++) { const x = X(i, 8); c.beginPath(); c.moveTo(x, top); c.lineTo(x, base); c.stroke(); }
  for (let j = 0; j <= 4; j++) { const y = top + (j / 4) * (base - top); c.beginPath(); c.moveTo(left, y); c.lineTo(right, y); c.stroke(); }
  // rainfall bars hanging from the top, driven by the same signal
  for (let i = 0; i < 34; i++) {
    const x = X(i, 34), u = (i / 34) * 6 + s, rain = Math.max(0, Math.sin(u * 0.85 + 0.9)) ** 4 * 0.9 + 0.08 * Math.abs(Math.sin(u * 7));
    c.fillStyle = x < nowX ? "rgba(194,65,12,0.2)" : "rgba(194,65,12,0.08)";
    c.fillRect(x, top - h * 0.12, (right - left) / 34 - 3, rain * h * 0.1);
  }
  label(c, left, top - h * 0.14, "RAINFALL · MM/H", "#8a8a86");
  // threshold
  const th = 0.58;
  c.setLineDash([5, 5]); c.strokeStyle = "#c43c2c"; c.beginPath(); c.moveTo(left, Y(th)); c.lineTo(right, Y(th)); c.stroke(); c.setLineDash([]);
  label(c, right - 108, Y(th) - 8, "FLOOD STAGE", "#c43c2c");
  // forecast cone past now
  const n = 120, steps = Math.round(n * 0.32);
  c.fillStyle = "rgba(194,65,12,0.13)"; c.beginPath();
  for (let i = 0; i <= steps; i++) { const x = nowX + (i / steps) * (right - nowX), u = 6 * (0.68 + (i / steps) * 0.32); c.lineTo(x, Y(lvl(u) + 0.02 + i / steps * 0.1)); }
  for (let i = steps; i >= 0; i--) { const x = nowX + (i / steps) * (right - nowX), u = 6 * (0.68 + (i / steps) * 0.32); c.lineTo(x, Y(lvl(u) - 0.02 - i / steps * 0.06)); }
  c.fill();
  c.strokeStyle = ACCENT; c.lineWidth = 1.5; c.setLineDash([2, 4]); c.beginPath();
  let cross = -1;
  for (let i = 0; i <= steps; i++) { const x = nowX + (i / steps) * (right - nowX), v = lvl(6 * (0.68 + (i / steps) * 0.32)); if (i) c.lineTo(x, Y(v)); else c.moveTo(x, Y(v)); if (cross < 0 && v >= th) cross = x; }
  c.stroke(); c.setLineDash([]);
  // observed level up to now
  c.strokeStyle = INK; c.lineWidth = 2; c.beginPath();
  for (let i = 0; i <= n; i++) { const x = left + (i / n) * (nowX - left); const v = lvl(6 * 0.68 * (i / n)); if (i) c.lineTo(x, Y(v)); else c.moveTo(x, Y(v)); }
  c.stroke();
  // now marker
  c.fillStyle = INK; c.fillRect(nowX, top, 1, base - top);
  label(c, nowX + 6, base + 16, "NOW", INK); label(c, right - 70, base + 16, "+48 H", ACCENT); label(c, left, base + 16, "-7 DAYS", "#8a8a86");
  const nv = lvl(6 * 0.68); c.fillStyle = INK; c.beginPath(); c.arc(nowX, Y(nv), 4, 0, Math.PI * 2); c.fill();
  // alert card when the forecast crosses flood stage
  if (cross > 0) {
    const pulse = 0.5 + 0.5 * Math.sin(t * 0.006);
    c.fillStyle = `rgba(196,60,44,${0.25 + pulse * 0.5})`; c.beginPath(); c.arc(cross, Y(th), 5 + pulse * 5, 0, Math.PI * 2); c.fill();
    const bw = Math.min(250, w * 0.42), bx = Math.max(left, Math.min(cross - bw / 2, right - bw)), by = top + 6;
    c.fillStyle = "#fff"; c.fillRect(bx, by, bw, 58); c.strokeStyle = "#c43c2c"; c.strokeRect(bx + 0.5, by + 0.5, bw - 1, 58);
    label(c, bx + 10, by + 18, "ALERT · LEVEL 2 · IN ~36 H", "#c43c2c");
    label(c, bx + 10, by + 34, "Reason: 48 h rainfall high", INK);
    label(c, bx + 10, by + 48, "and level rising 3 days", INK);
  }
};

// SupportLens Copilot: a ticket is resolved only through evidence. Sources light up one by one,
// each linked to the ticket, then a recommendation waits for a human to approve it.
const evidence: Draw = (c, w, h, t) => {
  const cyc = (t * 0.00028) % 1;
  const tw = Math.min(w * 0.3, 260), tx = w * 0.06, ty = h * 0.3, th = h * 0.4;
  c.fillStyle = "#fff"; c.fillRect(tx, ty, tw, th); c.strokeStyle = "#dcdcd6"; c.strokeRect(tx + 0.5, ty + 0.5, tw, th);
  label(c, tx + 12, ty + 20, "TICKET #4471", "#8a8a86");
  c.font = "15px Georgia, serif"; c.fillStyle = INK;
  c.fillText("“I was charged twice", tx + 12, ty + 46); c.fillText("for one order.”", tx + 12, ty + 66);
  label(c, tx + 12, ty + th - 14, "priority · billing", ACCENT);
  const src = ["Customer record · 2 orders", "Payment log · 2 charges, 1 order", "Policy §4.2 · duplicate charges", "Rule · refund if duplicate"];
  const sx = w * 0.52, sw = Math.min(w * 0.4, 300);
  src.forEach((s, i) => {
    const y = h * 0.14 + i * h * 0.15, on = cyc > 0.1 + i * 0.13;
    c.strokeStyle = on ? ACCENT : "#e2e2dd"; c.lineWidth = on ? 1.4 : 1;
    c.beginPath(); c.moveTo(tx + tw, ty + th / 2); c.bezierCurveTo(sx - 60, ty + th / 2, sx - 60, y + 14, sx, y + 14); c.stroke();
    c.fillStyle = on ? "#fff" : PAPER; c.fillRect(sx, y, sw, 28); c.strokeStyle = on ? ACCENT : "#e2e2dd"; c.strokeRect(sx + 0.5, y + 0.5, sw, 28);
    label(c, sx + 10, y + 18, (on ? "✓ " : "· ") + s, on ? INK : "#a3a39e");
  });
  if (cyc > 0.68) {
    const ry = h * 0.76, pulse = 0.5 + 0.5 * Math.sin(t * 0.006);
    c.fillStyle = INK; c.fillRect(sx, ry, sw, 40);
    label(c, sx + 10, ry + 17, "RECOMMEND · REFUND ONE CHARGE", "#fff");
    label(c, sx + 10, ry + 32, "4 sources · awaiting approval", "#9fb4ff");
    c.fillStyle = `rgba(194,65,12,${0.5 + pulse * 0.5})`; c.fillRect(sx + sw - 74, ry + 10, 64, 20);
    label(c, sx + sw - 64, ry + 24, "APPROVE", "#fff");
  }
};

// StudyMind AI: a page of text; one line is retrieved and cited.
const page: Draw = (c, w, h, t) => {
  const pw = Math.min(w * 0.42, h * 0.62), ph = pw * 1.3, px = w * 0.16, py = (h - ph) / 2;
  c.fillStyle = "#fff"; c.fillRect(px, py, pw, ph); c.strokeStyle = "#e4e4e0"; c.strokeRect(px, py, pw, ph);
  const r = rand(3), lines = 17, hit = 9, phase = (t * 0.0004) % 1;
  for (let i = 0; i < lines; i++) {
    const y = py + ph * 0.1 + i * (ph * 0.8) / lines, lw = pw * (0.55 + r() * 0.3);
    if (i === hit) { c.fillStyle = "rgba(194,65,12,0.14)"; c.fillRect(px + pw * 0.1 - 4, y - 5, lw * Math.min(1, phase * 2.2) + 8, 10); }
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

const ART: Record<string, Draw> = { bliss: galaxy, trueflood: river, supportlens: evidence, "studymind-ai": page, lyra: roll };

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
      cancelAnimationFrame(raf);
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
