"use client";

import { useEffect, useRef, useState } from "react";
import { capabilities, highlights } from "@/lib/site";
import SectionHead from "@/components/ui/SectionHead";
import ToolIcon from "@/components/ui/ToolIcon";

/*
  What I bring. Four capabilities, each with proof and tools. Hover (or tap) a row to open it;
  the panel on the right swaps to a live diagram of that capability. Until the visitor picks
  one, the board walks through them on its own every 6s.
*/
export default function Capabilities() {
  const [active, setActive] = useState(0);
  const touched = useRef(false);

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => { if (!touched.current) setActive((a) => (a + 1) % capabilities.length); }, 6000);
    return () => clearInterval(id);
  }, []);

  const pick = (i: number) => { touched.current = true; setActive(i); };
  const cap = capabilities[active];

  return (
    <section id="capabilities" data-theme="#ffffff #111111 #002fa7" className="px-[2.5vw] py-[16vh]">
      <SectionHead index="01" label="What I bring" title="Built to be relied on" />

      <ul className="mb-[10vh] grid grid-cols-2 border-t border-ink/10 md:grid-cols-4">
        {highlights.map((h) => (
          <li key={h.label} data-reveal className="border-b border-ink/10 py-6 pr-4 md:border-b-0">
            <span className="block font-serif text-[clamp(44px,5vw,84px)] leading-none">
              <span data-count>{h.value}</span>{h.suffix}
            </span>
            <span className="mt-2 block text-[12px] uppercase tracking-[0.08em] text-mute">{h.label}</span>
          </li>
        ))}
      </ul>

      <div className="grid gap-10 lg:grid-cols-12">
        <ol className="border-t border-ink/10 lg:col-span-6" onPointerLeave={() => (touched.current = false)}>
          {capabilities.map((c, i) => {
            const on = i === active;
            return (
              <li key={c.id} className="border-b border-ink/10">
                <button
                  type="button"
                  aria-expanded={on}
                  onPointerEnter={(e) => e.pointerType === "mouse" && pick(i)}
                  onClick={() => pick(i)}
                  className="group flex w-full items-baseline gap-6 py-6 text-left"
                >
                  <span className={`text-[12px] uppercase tracking-[0.08em] transition-colors ${on ? "text-accent" : "text-mute"}`}>0{i + 1}</span>
                  <span className={`font-serif text-[clamp(28px,2.8vw,44px)] leading-[1.05] transition-[color,translate] duration-500 ${on ? "translate-x-2 text-ink" : "text-ink/45 group-hover:text-ink/80"}`}>{c.title}</span>
                </button>
                <div className="cap-body grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(.16,1,.3,1)]" style={{ gridTemplateRows: on ? "1fr" : "0fr" }}>
                  <div className="min-h-0 overflow-hidden">
                    <div className="pb-8 pl-[calc(2ch+24px)]">
                      <p className="max-w-[56ch] text-[16px] leading-relaxed text-ink/80">{c.summary}</p>
                      <ul className="mt-5 flex flex-wrap gap-2">
                        {c.tools.map((t) => (
                          <li key={t} className="inline-flex items-center gap-2 border border-ink/10 px-3 py-1.5 text-[13px]"><ToolIcon name={t} />{t}</li>
                        ))}
                      </ul>
                      <p className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-[12px] uppercase tracking-[0.08em]">
                        <span className="text-mute">Proof</span>
                        {c.proof.map((p) => <a key={p.label} href={p.href} className="underline decoration-ink/20 underline-offset-4 hover:text-accent hover:decoration-accent">{p.label}</a>)}
                      </p>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        <div className="lg:col-span-6">
          <div className="cap-stage relative aspect-[4/3] overflow-hidden bg-[#f6f6f3] lg:sticky lg:top-[12vh]" aria-hidden="true">
            {capabilities.map((c, i) => (
              <div key={c.id} className="cap-visual absolute inset-0" data-on={i === active}>
                {c.id === "llm" && <RagVisual />}
                {c.id === "ml" && <ForecastVisual />}
                {c.id === "backend" && <ServiceVisual />}
                {c.id === "interface" && <SearchVisual />}
              </div>
            ))}
            <span className="absolute bottom-4 left-4 text-[12px] uppercase tracking-[0.08em] text-mute">{String(active + 1).padStart(2, "0")} · {cap.title}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

const mono = { fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.06em" } as const;

// Query flows through embed and retrieve; three of eight chunks light up; the answer cites its page.
function RagVisual() {
  const chunks = Array.from({ length: 8 }, (_, i) => i);
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full">
      <path id="rag-path" d="M40 150 H120 M160 150 H230 M300 150 H360" stroke="#d9d9d4" fill="none" />
      <rect x="20" y="128" width="100" height="44" fill="#fff" stroke="#111" /><text x="70" y="154" textAnchor="middle" style={mono}>QUERY</text>
      {chunks.map((i) => (
        <rect key={i} className={[1, 4, 6].includes(i) ? "rag-hit" : ""} style={{ animationDelay: `${[1, 4, 6].indexOf(i) * 0.25}s` }}
          x={160 + (i % 2) * 36} y={78 + Math.floor(i / 2) * 38} width="30" height="30" fill="#fff" stroke="#cfcfca" />
      ))}
      <text x="195" y="68" textAnchor="middle" style={mono} fill="#8a8a86">TOP 3 OF 8</text>
      <rect x="240" y="128" width="60" height="44" fill="#111" /><text x="270" y="154" textAnchor="middle" style={mono} fill="#fff">LLM</text>
      <rect x="310" y="112" width="80" height="76" fill="#fff" stroke="#002fa7" />
      <text x="320" y="138" style={mono}>ANSWER</text><text x="320" y="158" style={mono} fill="#002fa7">[p. 12]</text><text x="320" y="176" style={mono} fill="#002fa7">[p. 31]</text>
      <circle r="5" fill="#002fa7" className="rag-dot" />
    </svg>
  );
}

// An observed series, then a forecast with its band, drawn in on a loop.
function ForecastVisual() {
  const obs = "M20 200 C60 190 80 160 110 170 S160 210 190 180 S240 120 270 140";
  const fc = "M270 140 C300 150 320 110 350 100 S380 90 390 86";
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full">
      {[60, 110, 160, 210, 260].map((y) => <line key={y} x1="20" x2="390" y1={y} y2={y} stroke="#e6e6e1" />)}
      <path d="M270 140 C300 130 320 80 350 66 S380 56 390 50 L390 124 C380 128 360 136 350 136 S300 172 270 140Z" fill="rgba(0,47,167,.12)" className="fc-band" />
      <path d={obs} stroke="#111" strokeWidth="2" fill="none" className="fc-draw" pathLength={1} />
      <path d={fc} stroke="#002fa7" strokeWidth="2" strokeDasharray="4 5" fill="none" className="fc-draw fc-late" pathLength={1} />
      <line x1="270" x2="270" y1="40" y2="270" stroke="#111" />
      <text x="276" y="50" style={mono}>NOW</text><text x="330" y="280" style={mono} fill="#002fa7">FORECAST</text><text x="20" y="280" style={mono} fill="#8a8a86">OBSERVED</text>
      <text x="20" y="34" style={mono}>F1 0.90 · RECALL 0.99 · TIME-SERIES CV</text>
    </svg>
  );
}

// Request travels client to API to database; the test run types out below.
function ServiceVisual() {
  const boxes = [{ x: 20, t: "CLIENT" }, { x: 150, t: "FASTAPI" }, { x: 280, t: "POSTGRES" }];
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full">
      <line x1="120" x2="150" y1="90" y2="90" stroke="#cfcfca" /><line x1="250" x2="280" y1="90" y2="90" stroke="#cfcfca" />
      {boxes.map((b) => (<g key={b.t}><rect x={b.x} y="64" width="100" height="52" fill="#fff" stroke="#111" /><text x={b.x + 50} y="94" textAnchor="middle" style={mono}>{b.t}</text></g>))}
      <circle r="4" fill="#002fa7" className="svc-dot" />
      <rect x="20" y="150" width="360" height="120" fill="#111" />
      {["$ pytest -q", "tests/test_alerts.py ............", "tests/test_api.py ..........", "38 passed in 4.1s", "$ docker compose up --build"].map((l, i) => (
        <text key={l} x="34" y={176 + i * 20} style={{ ...mono, animationDelay: `${i * 0.45}s` }} fill={i === 3 ? "#7ee2a8" : "#e8e8e4"} className="svc-line">{l}</text>
      ))}
    </svg>
  );
}

// A search types out and one cluster of points answers it.
function SearchVisual() {
  const pts = Array.from({ length: 90 }, (_, i) => {
    const g = i % 3, a = i * 2.39996, r = 10 + ((i * 37) % 40);
    const cx = [120, 260, 200][g], cy = [180, 170, 100][g];
    return { x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r * 0.8, hit: g === 1 };
  });
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full">
      <rect x="20" y="24" width="360" height="36" fill="#fff" stroke="#111" />
      <text x="34" y="47" style={mono} className="srch-type">“DOG ON A BEACH”</text>
      {pts.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={p.hit ? 3 : 2.4} className={p.hit ? "srch-hit" : ""} fill={p.hit ? "#002fa7" : "#b3b3ae"} />)}
      <circle cx="260" cy="170" r="58" fill="none" stroke="#002fa7" className="srch-ring" />
      <text x="290" y="244" style={mono} fill="#002fa7">MATCH · SHOWN WHY</text>
    </svg>
  );
}
