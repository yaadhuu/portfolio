"use client";

import { useEffect, useRef, useState } from "react";
import { dither, type Algo } from "@/lib/dither";

const ALGOS: { id: Algo; label: string }[] = [
  { id: "floyd", label: "Floyd–Steinberg" },
  { id: "atkinson", label: "Atkinson" },
  { id: "bayer", label: "Bayer 4×4" },
  { id: "threshold", label: "Threshold" },
];

// Palettes run dark to light.
const PALETTES: { id: string; colors: string[] }[] = [
  { id: "Ink", colors: ["#111111", "#ffffff"] },
  { id: "Klein", colors: ["#c2410c", "#f4f6ff"] },
  { id: "Night", colors: ["#060a1f", "#3b5bdb", "#eef1ff"] },
  { id: "Newsprint", colors: ["#1b1b1b", "#8a8a85", "#f1efe8"] },
];

const hex = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));

/*
  Live dither playground. The image is drawn small (width / pixel size), converted to grey with
  brightness and contrast, dithered with lib/dither, painted in the palette, then scaled up with
  pixelated rendering so each dot stays crisp.
*/
export default function Ditherer() {
  const view = useRef<HTMLCanvasElement>(null);
  const [img, setImg] = useState<HTMLImageElement | null>(null);
  const [algo, setAlgo] = useState<Algo>("floyd");
  const [palette, setPalette] = useState(PALETTES[0]);
  const [px, setPx] = useState(3);
  const [contrast, setContrast] = useState(1.1);
  const [bright, setBright] = useState(0);
  const [drag, setDrag] = useState(false);

  const load = (src: string) => {
    const i = new Image();
    i.onload = () => setImg(i);
    i.src = src;
  };
  useEffect(() => load("/lab/sample.jpg"), []);

  useEffect(() => {
    if (!img) return;
    const cv = view.current!;
    const w = Math.max(1, Math.round(Math.min(img.naturalWidth, 1400) / px));
    const h = Math.max(1, Math.round((w * img.naturalHeight) / img.naturalWidth));
    cv.width = w; cv.height = h;
    const ctx = cv.getContext("2d", { willReadFrequently: true })!;
    ctx.drawImage(img, 0, 0, w, h);
    const data = ctx.getImageData(0, 0, w, h);
    const grey = new Float32Array(w * h);
    for (let i = 0; i < w * h; i++) {
      const l = (0.2126 * data.data[i * 4] + 0.7152 * data.data[i * 4 + 1] + 0.0722 * data.data[i * 4 + 2]) / 255;
      grey[i] = Math.min(1, Math.max(0, (l - 0.5) * contrast + 0.5 + bright));
    }
    const cols = palette.colors.map(hex);
    const idx = dither(grey, w, h, algo, cols.length);
    for (let i = 0; i < w * h; i++) {
      const [r, g, b] = cols[idx[i]];
      data.data[i * 4] = r; data.data[i * 4 + 1] = g; data.data[i * 4 + 2] = b; data.data[i * 4 + 3] = 255;
    }
    ctx.putImageData(data, 0, 0);
  }, [img, algo, palette, px, contrast, bright]);

  const pick = (f?: File) => { if (f && f.type.startsWith("image/")) load(URL.createObjectURL(f)); };

  const save = () => {
    const a = document.createElement("a");
    a.href = view.current!.toDataURL("image/png");
    a.download = `dithered-${algo}.png`;
    a.click();
  };

  const label = "text-[12px] uppercase tracking-[0.08em] text-mute";
  const chip = (on: boolean) =>
    `inline-flex min-h-11 items-center border px-3 text-[12px] uppercase tracking-[0.08em] transition-colors ${on ? "border-ink bg-ink text-paper" : "border-ink/15 hover:border-ink"}`;

  return (
    <div className="grid gap-8 lg:grid-cols-12">
      <div
        className={`relative lg:col-span-8 ${drag ? "outline outline-1 outline-accent" : ""}`}
        onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
        onDragLeave={() => setDrag(false)}
        onDrop={(e) => { e.preventDefault(); setDrag(false); pick(e.dataTransfer.files[0]); }}
        data-verb="Drop a photo"
      >
        <canvas ref={view} role="img" aria-label="Dithered preview" className="block h-auto w-full bg-[#f6f6f3] [image-rendering:pixelated]" />
      </div>

      <div className="flex flex-col gap-7 lg:col-span-4">
        <fieldset>
          <legend className={label}>Algorithm</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {ALGOS.map((a) => <button key={a.id} type="button" aria-pressed={algo === a.id} onClick={() => setAlgo(a.id)} className={chip(algo === a.id)}>{a.label}</button>)}
          </div>
        </fieldset>

        <fieldset>
          <legend className={label}>Palette</legend>
          <div className="mt-3 flex flex-wrap gap-2">
            {PALETTES.map((p) => (
              <button key={p.id} type="button" aria-pressed={palette.id === p.id} onClick={() => setPalette(p)} className={`${chip(palette.id === p.id)} gap-2`}>
                <span className="flex">{p.colors.map((c) => <i key={c} className="h-3 w-3 border border-ink/10" style={{ background: c }} />)}</span>
                {p.id}
              </button>
            ))}
          </div>
        </fieldset>

        {[
          { name: "Pixel size", v: px, set: setPx, min: 1, max: 8, step: 1, show: `${px}px` },
          { name: "Contrast", v: contrast, set: setContrast, min: 0.5, max: 2.5, step: 0.05, show: contrast.toFixed(2) },
          { name: "Brightness", v: bright, set: setBright, min: -0.4, max: 0.4, step: 0.01, show: bright.toFixed(2) },
        ].map((s) => (
          <label key={s.name} className="block">
            <span className={`${label} flex justify-between`}><span>{s.name}</span><span className="text-ink">{s.show}</span></span>
            <input type="range" min={s.min} max={s.max} step={s.step} value={s.v} onChange={(e) => s.set(Number(e.target.value))} className="mt-3 w-full accent-[var(--ac)]" />
          </label>
        ))}

        <div className="mt-auto flex flex-wrap gap-2">
          <label className={`${chip(false)} cursor-pointer`}>
            Upload photo
            <input type="file" accept="image/*" className="sr-only" onChange={(e) => pick(e.target.files?.[0])} />
          </label>
          <button type="button" onClick={save} className={chip(true)}>Download PNG</button>
        </div>
        <p className="text-[12px] leading-relaxed text-mute">Runs in your browser. Your photo never leaves this page.</p>
      </div>
    </div>
  );
}
