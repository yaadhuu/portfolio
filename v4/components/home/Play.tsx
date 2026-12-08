"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { dither, type Algo } from "@/lib/dither";

const ALGOS: { id: Algo; label: string }[] = [
  { id: "floyd", label: "Floyd–Steinberg" },
  { id: "atkinson", label: "Atkinson" },
  { id: "bayer", label: "Bayer 4×4" },
  { id: "threshold", label: "Threshold" },
];
const INK = [10, 10, 10], PAPER = [236, 230, 216];

/*
  The Lab, on a black terminal ground in mono: the sample photo dithered live in the browser.
  Pick an algorithm, drag the dot size, then open the full tool.
*/
export default function Play() {
  const cv = useRef<HTMLCanvasElement>(null);
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [algo, setAlgo] = useState<Algo>("floyd");
  const [px, setPx] = useState(4);
  const msRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const i = new Image();
    i.onload = () => setImg(i);
    i.src = "/lab/sample.jpg";
  }, []);

  useEffect(() => {
    if (!img) return;
    const t0 = performance.now();
    const c = cv.current!;
    const w = Math.round(900 / px), h = Math.round((w * img.naturalHeight) / img.naturalWidth);
    c.width = w; c.height = h;
    const ctx = c.getContext("2d", { willReadFrequently: true })!;
    ctx.drawImage(img, 0, 0, w, h);
    const data = ctx.getImageData(0, 0, w, h);
    const grey = new Float32Array(w * h);
    for (let i = 0; i < w * h; i++) {
      const l = (0.2126 * data.data[i * 4] + 0.7152 * data.data[i * 4 + 1] + 0.0722 * data.data[i * 4 + 2]) / 255;
      grey[i] = Math.min(1, Math.max(0, (l - 0.5) * 1.15 + 0.5));
    }
    const idx = dither(grey, w, h, algo, 2);
    for (let i = 0; i < w * h; i++) {
      const [r, g, b] = idx[i] ? PAPER : INK;
      data.data[i * 4] = r; data.data[i * 4 + 1] = g; data.data[i * 4 + 2] = b; data.data[i * 4 + 3] = 255;
    }
    ctx.putImageData(data, 0, 0);
    msRef.current!.textContent = `${(performance.now() - t0).toFixed(0)} ms`;
  }, [img, algo, px]);

  return (
    <section id="lab" data-theme="#0a0a0a #ece6d8 #ff8a3d" className="lab-home px-[2.5vw] py-[14vh] font-mono">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="flex flex-col lg:col-span-5">
          <p className="text-[12px] uppercase tracking-[0.12em] text-mute">~/lab <span className="lab-caret" aria-hidden="true">_</span></p>
          <h2 className="mt-6 font-mono text-[clamp(32px,3.6vw,56px)] font-medium uppercase leading-[1.02] tracking-[-0.03em]">
            Print anything<br /><span className="text-accent">in dots.</span>
          </h2>
          <p className="mt-6 max-w-[44ch] font-sans text-[15px] leading-relaxed text-ink/70">
            A side project for the fun of it: the dithering methods old printers and early screens used, running live in your browser.
          </p>

          <fieldset className="mt-10">
            <legend className="text-[11px] uppercase tracking-[0.08em] text-mute">Algorithm</legend>
            <div className="mt-3 grid grid-cols-2 gap-px bg-ink/15 p-px">
              {ALGOS.map((a) => (
                <button key={a.id} type="button" aria-pressed={algo === a.id} onClick={() => setAlgo(a.id)}
                  className={`min-h-11 px-3 text-left text-[12px] transition-colors active:scale-[.98] ${algo === a.id ? "bg-accent text-[#0a0a0a]" : "bg-paper hover:bg-ink/10"}`}>
                  {a.label}
                </button>
              ))}
            </div>
          </fieldset>

          <label className="mt-8 block text-[11px] uppercase tracking-[0.08em] text-mute">
            <span className="flex justify-between"><span>Dot size</span><span className="text-ink">{px}px</span></span>
            <input type="range" min={2} max={10} value={px} onChange={(e) => setPx(+e.target.value)} className="lab-range mt-3 w-full" />
          </label>

          <Link href="/lab" className="group mt-10 inline-flex min-h-11 items-center gap-3 self-start border border-ink/25 px-5 text-[12px] uppercase tracking-[0.08em] transition-colors hover:border-accent hover:text-accent">
            Open the full lab <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
          </Link>
        </div>

        <div className="lg:col-span-7">
          <div className="relative border border-ink/15 bg-[#0a0a0a] p-3">
            <canvas ref={cv} role="img" aria-label={`Sample photograph dithered with ${algo}`} className="block h-auto w-full [image-rendering:pixelated]" />
            <p className="mt-3 flex justify-between text-[11px] uppercase tracking-[0.08em] text-mute">
              <span>{ALGOS.find((a) => a.id === algo)!.label} · 1-bit</span>
              <span ref={msRef}>rendering</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
