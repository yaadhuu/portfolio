"use client";

import { useEffect, useRef, ViewTransition } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "@/lib/projects";
import ProjectArt from "@/components/art/ProjectArt";

gsap.registerPlugin(ScrollTrigger);

const pad = (n: number) => String(n).padStart(2, "0");

/*
  Selected work as an exhibition (BLUEPRINT §5.1). On wide screens with motion allowed, the
  section pins and the wall of framed pieces slides sideways with the scroll. Otherwise the
  same pieces stack vertically. Layout is decided in CSS; JS only adds the pin and the tween.
*/
export default function Exhibition() {
  const pinRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const countRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const pin = pinRef.current!, view = viewRef.current!, track = trackRef.current!;
    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
      const dist = () => track.scrollWidth - view.clientWidth;
      gsap.to(track, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: pin, start: "top top", end: () => `+=${dist()}`, pin: true, scrub: 0.6, invalidateOnRefresh: true,
          onUpdate: (s) => {
            countRef.current!.textContent = pad(Math.round(s.progress * (projects.length - 1)) + 1);
            barRef.current!.style.transform = `scaleX(${s.progress})`;
          },
        },
      });
    });
    document.fonts.ready.then(() => ScrollTrigger.refresh());
    return () => mm.revert();
  }, []);

  return (
    <section id="work" data-theme="#f6f6f3 #111111 #002fa7" className="exhibit" aria-labelledby="work-title">
      <div ref={pinRef} className="exhibit-pin">
        <header className="flex items-baseline justify-between gap-6 px-[2.5vw] pt-[6vh]">
          <div className="flex items-baseline gap-6">
            <span className="text-[12px] uppercase tracking-[0.12em] text-mute">02 (selected work)</span>
            <h2 id="work-title" className="font-serif text-[clamp(36px,4vw,64px)] leading-none">Selected work</h2>
          </div>
          <span className="exhibit-hud text-[12px] uppercase tracking-[0.12em] text-mute" aria-hidden="true">
            <span ref={countRef} className="text-ink">01</span> / {pad(projects.length)}
          </span>
        </header>

        <div ref={viewRef} className="exhibit-view">
          <ol ref={trackRef} className="exhibit-track">
            {projects.map((p, i) => (
              <li key={p.slug} className="piece">
                <Frame slug={p.slug} title={p.title} />
                <dl className="placard">
                  <dt>
                    <span className="mb-3 block text-[12px] uppercase tracking-[0.12em] text-mute">No. {pad(i + 1)}</span>
                    <ViewTransition name={`title-${p.slug}`} share="morph" default="none">
                      <span className="font-serif text-[clamp(36px,3.4vw,56px)] normal-case leading-none tracking-normal">{p.title}</span>
                    </ViewTransition>
                    {p.year && <span className="font-serif text-[24px] text-mute">, {p.year}</span>}
                  </dt>
                  <dd className="mt-3 font-serif text-[20px] italic leading-snug">{p.tagline}</dd>
                  {p.status && <dd className="mt-3 text-accent">● {p.status}</dd>}
                  <dd className="mt-5 text-mute">{p.kind}</dd>
                  <dd className="text-mute">{p.stack.slice(0, 4).join(" · ")}</dd>
                  <dd className="mt-5 border-t border-ink/15 pt-4">
                    <span className="block font-serif text-[44px] normal-case leading-none tracking-normal">{p.metric.value}</span>
                    <span className="text-mute">{p.metric.label}</span>
                  </dd>
                  <dd className="mt-5">
                    <Link href={`/work/${p.slug}`} className="inline-flex min-h-11 items-center hover:text-accent">View the piece →</Link>
                  </dd>
                </dl>
              </li>
            ))}
          </ol>
        </div>

        <div className="exhibit-hud flex items-center gap-4 px-[2.5vw] pb-[5vh] text-[12px] uppercase tracking-[0.12em] text-mute" aria-hidden="true">
          <span className="relative h-px flex-1 bg-ink/10"><span ref={barRef} className="absolute inset-0 origin-left scale-x-0 bg-ink" /></span>
          Scroll
        </div>
      </div>
    </section>
  );
}

// The framed artwork: tilts a few degrees toward the cursor with a soft spotlight; click walks into the case study.
function Frame({ slug, title }: { slug: string; title: string }) {
  const ref = useRef<HTMLAnchorElement>(null);

  const move = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    const el = ref.current!, r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${x * 100}%`);
    el.style.setProperty("--my", `${y * 100}%`);
    el.style.setProperty("--ry", `${(x - 0.5) * 6}deg`);
    el.style.setProperty("--rx", `${(0.5 - y) * 5}deg`);
  };
  const leave = () => {
    const el = ref.current!;
    el.style.setProperty("--ry", "0deg");
    el.style.setProperty("--rx", "0deg");
  };

  return (
    <Link ref={ref} href={`/work/${slug}`} className="frame" data-verb="View" onPointerMove={move} onPointerLeave={leave} aria-label={`${title}: view the case study`}>
      <ViewTransition name={`cover-${slug}`} share="morph" default="none">
        <div className="frame-art"><ProjectArt slug={slug} /></div>
      </ViewTransition>
      <span className="frame-light" aria-hidden="true" />
    </Link>
  );
}
