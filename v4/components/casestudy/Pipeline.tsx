"use client";

import { useEffect, useRef, useState } from "react";

/*
  How it works: the system as a row of stages. A pulse travels the rail; click or hover a stage
  (or use the arrow keys) to read what happens there. Plays through once on its own, then waits.
*/
export default function Pipeline({ steps }: { steps: { step: string; detail: string }[] }) {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!auto || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let id = 0;
    const io = new IntersectionObserver(([e]) => {
      clearInterval(id);
      if (e.isIntersecting) id = window.setInterval(() => setActive((a) => { if (a + 1 >= steps.length) { setAuto(false); return a; } return a + 1; }), 2200);
    }, { threshold: 0.5 });
    io.observe(root.current!);
    return () => { io.disconnect(); clearInterval(id); };
  }, [auto, steps.length]);

  const go = (i: number) => { setAuto(false); setActive(Math.max(0, Math.min(steps.length - 1, i))); };
  const pct = steps.length > 1 ? (active / (steps.length - 1)) * 100 : 0;

  return (
    <div ref={root} onKeyDown={(e) => { if (e.key === "ArrowRight") go(active + 1); if (e.key === "ArrowLeft") go(active - 1); }}>
      <div className="relative">
        <div className="absolute left-0 right-0 top-[22px] h-px bg-ink/15" aria-hidden="true" />
        <div className="absolute left-0 top-[22px] h-px bg-accent transition-[width] duration-700 ease-[cubic-bezier(.16,1,.3,1)]" style={{ width: `${pct}%` }} aria-hidden="true" />
        <ol role="tablist" aria-label="How it works" className="relative grid" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
          {steps.map((s, i) => {
            const on = i === active, done = i < active;
            return (
              <li key={s.step} className={i === steps.length - 1 ? "justify-self-end text-right" : i === 0 ? "" : "justify-self-center text-center"}>
                <button
                  type="button" role="tab" aria-selected={on} tabIndex={on ? 0 : -1}
                  onClick={() => go(i)} onPointerEnter={(e) => e.pointerType === "mouse" && go(i)}
                  className="group inline-flex min-h-11 flex-col items-center gap-3"
                >
                  <span className={`grid h-11 w-11 place-items-center rounded-full border text-[12px] transition-all duration-500 ${on ? "scale-110 border-accent bg-accent text-paper" : done ? "border-accent bg-paper text-accent" : "border-ink/20 bg-paper text-mute group-hover:border-ink"}`}>
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className={`text-[12px] uppercase tracking-[0.08em] transition-colors ${on ? "text-ink" : "text-mute"}`}>{s.step}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>
      <div className="mt-10 min-h-[7.5rem] border-l-2 border-accent pl-6" aria-live="polite">
        <p className="text-[12px] uppercase tracking-[0.08em] text-accent">Stage {active + 1} of {steps.length} · {steps[active].step}</p>
        <p key={active} className="pipe-detail mt-3 max-w-[56ch] font-serif text-[clamp(24px,2.4vw,34px)] leading-[1.2]">{steps[active].detail}</p>
      </div>
    </div>
  );
}
