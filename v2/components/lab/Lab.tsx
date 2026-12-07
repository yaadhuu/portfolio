"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { deviceTier, prefersReducedMotion } from "@/lib/device";
import type { LabScene } from "./LabScene";
import { STRUCTURES, type StructureId } from "./structures";

const IDS = Object.keys(STRUCTURES) as StructureId[];

export default function Lab() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const scene = useRef<LabScene | null>(null);
  const [id, setId] = useState<StructureId>("rocksalt");
  const [cells, setCells] = useState(6);
  const [temp, setTemp] = useState(0.12);
  const [count, setCount] = useState(0);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);

  // scene lifecycle
  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};
    import("./LabScene")
      .then(({ LabScene }) => {
        if (disposed) return;
        const s = new LabScene(canvas.current!);
        scene.current = s;
        const reduced = prefersReducedMotion();
        const dprCap = deviceTier() === "low" ? 1 : 1.75;
        const resize = () => {
          const r = stage.current!.getBoundingClientRect();
          s.resize(r.width, r.height, Math.min(devicePixelRatio || 1, dprCap));
        };
        resize();
        const ro = new ResizeObserver(resize);
        ro.observe(stage.current!);

        let visible = true;
        const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
        io.observe(stage.current!);

        // drag to turn (horizontal drags on touch, so vertical swipes still scroll)
        const vel = { x: 0, y: 0 };
        let drag: { x: number; y: number } | null = null;
        const el = canvas.current!;
        const down = (e: PointerEvent) => {
          drag = { x: e.clientX, y: e.clientY };
          el.setPointerCapture(e.pointerId);
        };
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          s.uniforms.uMouse.value.set(((e.clientX - r.left) / r.width) * 2 - 1, -(((e.clientY - r.top) / r.height) * 2 - 1));
          if (e.pointerType !== "touch") s.uniforms.uMouseOn.value = 1;
          if (!drag) return;
          vel.y = (e.clientX - drag.x) * 0.006;
          vel.x = (e.clientY - drag.y) * 0.006;
          s.rot.y += vel.y;
          s.rot.x = Math.max(-1.3, Math.min(1.3, s.rot.x + vel.x));
          drag = { x: e.clientX, y: e.clientY };
        };
        const up = () => (drag = null);
        const leave = () => (s.uniforms.uMouseOn.value = 0);
        el.addEventListener("pointerdown", down);
        el.addEventListener("pointermove", move);
        el.addEventListener("pointerup", up);
        el.addEventListener("pointercancel", up);
        el.addEventListener("pointerleave", leave);

        const tick = (time: number) => {
          if (!visible) return;
          if (!drag) {
            vel.x *= 0.94;
            vel.y *= 0.94;
            s.rot.y += vel.y + (reduced ? 0 : 0.0025);
            s.rot.x = Math.max(-1.3, Math.min(1.3, s.rot.x + vel.x));
          }
          s.render(reduced ? 0 : time);
        };
        gsap.ticker.add(tick);

        cleanup = () => {
          gsap.ticker.remove(tick);
          ro.disconnect();
          io.disconnect();
          el.removeEventListener("pointerdown", down);
          el.removeEventListener("pointermove", move);
          el.removeEventListener("pointerup", up);
          el.removeEventListener("pointercancel", up);
          el.removeEventListener("pointerleave", leave);
          s.dispose();
          scene.current = null;
        };
        setReady(true);
      })
      .catch(() => setFailed(true));
    return () => {
      disposed = true;
      cleanup();
    };
  }, []);

  // structure / size: rebuild and snap from chaos into order
  useEffect(() => {
    const s = scene.current;
    if (!s) return;
    s.build(id, cells);
    setCount(s.count);
    const reduced = prefersReducedMotion();
    gsap.fromTo(s.uniforms.uMorph, { value: reduced ? 1 : 0 }, { value: 1, duration: reduced ? 0 : 1.4, ease: "power2.out", overwrite: true });
  }, [id, cells, ready]);

  useEffect(() => {
    if (scene.current) scene.current.uniforms.uTemp.value = temp;
  }, [temp, ready]);

  const info = STRUCTURES[id];
  const phase = temp < 0.45 ? "Solid" : temp < 0.75 ? "Hot" : "Melting";

  return (
    <div ref={stage} className="relative h-[100svh] overflow-hidden">
      <div aria-hidden className="plane-grid absolute inset-0 opacity-50" />
      <canvas
        ref={canvas}
        className="absolute inset-0 h-full w-full cursor-grab touch-pan-y active:cursor-grabbing"
        role="img"
        aria-label={`${info.name} crystal lattice, ${count} atoms. Drag to turn it.`}
      />
      {failed && <p className="absolute inset-0 grid place-items-center text-dim">This lab needs WebGL, which this browser has turned off.</p>}

      <div className="pointer-events-none absolute left-4 top-24 md:left-10 md:top-28">
        <p className="font-mono text-[11px] tracking-[0.12em] text-accent">(111)</p>
        <h1 className="mt-3 text-[clamp(48px,7vw,104px)] font-black leading-[0.86] tracking-[-0.045em] text-fg">Lab</h1>
      </div>

      <div className="pointer-events-none absolute right-4 top-24 max-w-[16rem] text-right md:right-10 md:top-28" aria-live="polite">
        <p className="font-serif text-2xl italic leading-tight text-fg">{info.name}</p>
        <p className="mt-2 text-sm leading-relaxed text-dim">{info.note}</p>
        <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.1em] text-mute">
          {count > 0 ? count.toLocaleString("en-US") : "—"} atoms · {info.coordination} neighbours · {phase}
        </p>
      </div>

      <div className="absolute inset-x-4 bottom-6 flex flex-col gap-5 md:inset-x-10 md:bottom-10 md:flex-row md:items-end md:justify-between">
        <div role="radiogroup" aria-label="Crystal structure" className="flex flex-wrap gap-1">
          {IDS.map((k) => (
            <button
              key={k}
              type="button"
              role="radio"
              aria-checked={k === id}
              onClick={() => setId(k)}
              className={`min-h-[44px] border px-3 font-mono text-[11px] uppercase tracking-[0.08em] transition-colors ${
                k === id ? "border-accent text-accent" : "border-line text-dim hover:border-fg/40 hover:text-fg"
              }`}
            >
              {STRUCTURES[k].name}
            </button>
          ))}
        </div>
        <div className="flex gap-8">
          <label className="flex min-h-[44px] flex-col justify-end gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-mute">
            <span>Size · {cells}³ cells</span>
            <input type="range" min={3} max={10} step={1} value={cells} onChange={(e) => setCells(+e.target.value)} className="w-36 accent-[var(--accent)]" />
          </label>
          <label className="flex min-h-[44px] flex-col justify-end gap-2 font-mono text-[11px] uppercase tracking-[0.1em] text-mute">
            <span>Heat</span>
            <input type="range" min={0} max={1} step={0.01} value={temp} onChange={(e) => setTemp(+e.target.value)} className="w-44 accent-[var(--accent)]" />
          </label>
        </div>
      </div>
    </div>
  );
}
