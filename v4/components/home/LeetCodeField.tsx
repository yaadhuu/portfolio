"use client";

import { useEffect, useRef, useState } from "react";

type Mode = "all" | "easy" | "medium" | "hard";
const GROUPS = [
  { id: "easy" as const, n: 113, color: "#1f9d55" },
  { id: "medium" as const, n: 98, color: "#d48a00" },
  { id: "hard" as const, n: 16, color: "#c43c2c" },
];

/*
  LeetCode, as something to play with. One dot per solved problem (227). The cursor pushes dots
  aside; a click sends a ripple. Pick a difficulty and the field regroups into three columns
  with the chosen one lit. Counts are a snapshot (2026-12-04).
*/
export default function LeetCodeField() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [mode, setMode] = useState<Mode>("all");
  const modeRef = useRef<Mode>("all");
  useEffect(() => { modeRef.current = mode; }, [mode]);

  useEffect(() => {
    const cv = ref.current!, c = cv.getContext("2d")!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dots = GROUPS.flatMap((g) => Array.from({ length: g.n }, (_, i) => ({ g: g.id, color: g.color, i, x: 0, y: 0, vx: 0, vy: 0 })));
    let visible = true;
    let w = 0, h = 0, raf = 0, mx = -1e4, my = -1e4, ripple = { x: 0, y: 0, t: -1 };
    const order = dots.map((_, i) => i).sort((a, b) => ((a * 7919) % 227) - ((b * 7919) % 227)); // stable shuffle

    const target = (d: (typeof dots)[number], k: number) => {
      if (modeRef.current === "all") {
        const cols = Math.ceil(Math.sqrt((227 * w) / h)), rows = Math.ceil(227 / cols), pos = order.indexOf(k);
        return { x: ((pos % cols) + 0.5) * (w / cols), y: (Math.floor(pos / cols) + 0.5) * (h / rows) };
      }
      const gi = GROUPS.findIndex((g) => g.id === d.g), colW = w / 3, per = 12, cell = Math.min(colW / (per + 2), 14);
      return { x: gi * colW + cell * 1.5 + (d.i % per) * cell, y: h - cell * 1.5 - Math.floor(d.i / per) * cell };
    };
    const size = () => {
      const dpr = Math.min(devicePixelRatio, 2); w = cv.clientWidth; h = cv.clientHeight;
      cv.width = w * dpr; cv.height = h * dpr; c.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots.forEach((d, k) => { const t = target(d, k); if (!d.x) { d.x = t.x; d.y = t.y; } });
    };
    const frame = (now: number) => {
      c.clearRect(0, 0, w, h);
      const m = modeRef.current;
      dots.forEach((d, k) => {
        const t = target(d, k);
        let fx = (t.x - d.x) * 0.06, fy = (t.y - d.y) * 0.06;
        const dx = d.x - mx, dy = d.y - my, dist = Math.hypot(dx, dy);
        if (dist < 90) { const f = (90 - dist) / 90; fx += (dx / (dist || 1)) * f * 6; fy += (dy / (dist || 1)) * f * 6; }
        if (ripple.t >= 0) {
          const rr = (now - ripple.t) * 0.5, rd = Math.hypot(d.x - ripple.x, d.y - ripple.y);
          if (Math.abs(rd - rr) < 20) { fx += ((d.x - ripple.x) / (rd || 1)) * 4; fy += ((d.y - ripple.y) / (rd || 1)) * 4; }
          if (rr > Math.max(w, h)) ripple.t = -1;
        }
        if (reduced) { d.x = t.x; d.y = t.y; } else { d.vx = (d.vx + fx) * 0.72; d.vy = (d.vy + fy) * 0.72; d.x += d.vx; d.y += d.vy; }
        const lit = m === "all" || m === d.g;
        c.fillStyle = lit ? d.color : "rgba(255,255,255,0.14)";
        c.beginPath(); c.arc(d.x, d.y, lit ? 3.4 : 2.4, 0, Math.PI * 2); c.fill();
      });
      if (visible) raf = requestAnimationFrame(frame);
    };
    const move = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; };
    const leave = () => { mx = my = -1e4; };
    const click = (e: PointerEvent) => { const r = cv.getBoundingClientRect(); ripple = { x: e.clientX - r.left, y: e.clientY - r.top, t: performance.now() }; };
    const ro = new ResizeObserver(size); ro.observe(cv);
    cv.addEventListener("pointermove", move); cv.addEventListener("pointerleave", leave); cv.addEventListener("pointerdown", click);
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; cancelAnimationFrame(raf); if (visible) raf = requestAnimationFrame(frame); });
    io.observe(cv);
    size(); raf = requestAnimationFrame(frame);
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); cv.removeEventListener("pointermove", move); cv.removeEventListener("pointerleave", leave); cv.removeEventListener("pointerdown", click); };
  }, []);

  const chip = (on: boolean) => `inline-flex min-h-11 items-center gap-2 border px-4 text-[12px] uppercase tracking-[0.08em] transition-colors ${on ? "border-paper bg-paper text-[#0d0a08]" : "border-paper/20 hover:border-paper"}`;

  return (
    <div>
      <canvas ref={ref} data-verb="Push" className="block aspect-[16/7] w-full cursor-crosshair touch-none" aria-label="227 LeetCode problems solved: 113 easy, 98 medium, 16 hard" role="img" />
      <div className="mt-6 flex flex-wrap gap-2">
        <button type="button" aria-pressed={mode === "all"} onClick={() => setMode("all")} className={chip(mode === "all")}>All 227</button>
        {GROUPS.map((g) => (
          <button key={g.id} type="button" aria-pressed={mode === g.id} onClick={() => setMode(g.id)} className={chip(mode === g.id)}>
            <i className="h-2 w-2 rounded-full" style={{ background: g.color }} />{g.id} {g.n}
          </button>
        ))}
      </div>
    </div>
  );
}
