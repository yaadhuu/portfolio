"use client";

import { useEffect, useRef, useState } from "react";
import { archive } from "@/lib/site";
import SectionHead from "@/components/ui/SectionHead";

/*
  Further work: an index of the strongest repositories. On hover a card follows the cursor with the
  one-line brief and stack; rows open the repository, and live builds get their own link.
*/
export default function Archive() {
  const card = useRef<HTMLDivElement>(null);
  const [hover, setHover] = useState<number | null>(null);

  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const el = card.current!;
    let x = 0, y = 0, cx = 0, cy = 0, raf = 0;
    const move = (e: PointerEvent) => { x = e.clientX; y = e.clientY; };
    const tick = () => {
      cx += (x - cx) * 0.18; cy += (y - cy) * 0.18;
      el.style.transform = `translate3d(${cx + 24}px, ${cy - 40}px, 0)`;
      raf = requestAnimationFrame(tick);
    };
    addEventListener("pointermove", move, { passive: true });
    raf = requestAnimationFrame(tick);
    return () => { cancelAnimationFrame(raf); removeEventListener("pointermove", move); };
  }, []);

  const a = hover === null ? null : archive[hover];

  return (
    <section id="projects" data-theme="#ffffff #111111 #002fa7" className="px-[2.5vw] py-[16vh]">
      <SectionHead index="03" label="Further work" title="More I have built" />
      <ol className="border-t border-ink/10" onPointerLeave={() => setHover(null)}>
        {archive.map((r, i) => (
          <li key={r.name} data-reveal className="arch-row group relative border-b border-ink/10" onPointerEnter={() => setHover(i)}>
            <a href={r.code} target="_blank" rel="noreferrer" className="grid min-h-16 grid-cols-[3ch_1fr_auto] items-center gap-4 py-5 md:grid-cols-[3ch_minmax(0,2fr)_minmax(0,3fr)_10rem_4rem]">
              <span className="text-[12px] uppercase tracking-[0.08em] text-mute">{String(i + 1).padStart(2, "0")}</span>
              <span className="font-serif text-[clamp(26px,2.4vw,38px)] leading-none transition-[translate,color] duration-500 group-hover:translate-x-2 group-hover:text-accent">
                {r.name}
                {r.status && <span className="ml-3 align-middle text-[11px] uppercase tracking-[0.08em] text-accent">{r.status}</span>}
              </span>
              <span className="hidden text-[15px] leading-snug text-ink/70 md:block">{r.line}</span>
              <span className="hidden text-[12px] uppercase tracking-[0.08em] text-mute md:block">{r.stack}</span>
              <span className="text-right text-[12px] uppercase tracking-[0.08em] text-mute">{r.year}</span>
            </a>
            {r.live && <a href={r.live} target="_blank" rel="noreferrer" className="absolute right-0 top-full z-10 hidden -translate-y-[calc(100%+6px)] text-[11px] uppercase tracking-[0.08em] text-accent group-hover:md:inline">Live ↗</a>}
          </li>
        ))}
      </ol>
      <p className="mt-8 text-[12px] uppercase tracking-[0.08em] text-mute">
        Everything else lives on <a href="https://github.com/yaadhuu" target="_blank" rel="noreferrer" className="text-ink hover:text-accent">GitHub ↗</a>
      </p>

      <div ref={card} aria-hidden="true" className="arch-card pointer-events-none fixed left-0 top-0 z-50 hidden w-[300px] bg-ink p-5 text-paper md:block" data-on={hover !== null}>
        {a && (
          <>
            <p className="text-[11px] uppercase tracking-[0.08em] text-paper/60">{a.stack} · {a.year}</p>
            <p className="mt-2 font-serif text-[24px] leading-tight">{a.name}</p>
            <p className="mt-2 text-[14px] leading-snug text-paper/80">{a.line}</p>
            <p className="mt-4 text-[11px] uppercase tracking-[0.08em]">Open repository ↗{a.live ? " · Live build" : ""}</p>
          </>
        )}
      </div>
    </section>
  );
}
