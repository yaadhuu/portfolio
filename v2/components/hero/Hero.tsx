"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { HERO } from "@/lib/content";
import { FRAME_COUNT, PRIORITY_FRAMES, createFrameStore, pickSet } from "@/lib/frames";
import { clamp01, coverTop, frameAt, smooth, win as winF } from "@/lib/math";
import { deviceTier, prefersReducedMotion, type Tier } from "@/lib/device";
import { lenis } from "@/components/SmoothScroll";
import type { Lattice } from "./Lattice";

gsap.registerPlugin(ScrollTrigger);

// Timeline over hero progress p (BUILD_PLAN §4).
const T = {
  framesEnd: 0.62,
  name: [0.03, 0.2] as const,
  nameDimUntil: 0.4,
  eDrop: 0.32,
  beat2: [0.24, 0.4] as const,
  beat3: [0.44, 0.6] as const,
  dissolve: [0.66, 0.9] as const,
  closing: 0.9,
};
const FADE = 0.03;
const MIN_LOADER_MS = 1100;
const win = (p: number, a: number, b: number) => winF(p, a, b, FADE);

// Client-side returns to "/" skip the loader wait; frames are in the HTTP cache by then.
let visited = false;

export default function Hero() {
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const frameCanvas = useRef<HTMLCanvasElement>(null);
  const latticeCanvas = useRef<HTMLCanvasElement>(null);
  const light = useRef<HTMLDivElement>(null);
  const hint = useRef<HTMLDivElement>(null);
  const nameBlock = useRef<HTMLDivElement>(null);
  const nameRest = useRef<HTMLSpanElement>(null);
  const eLetter = useRef<HTMLSpanElement>(null);
  const underline = useRef<SVGPathElement>(null);
  const beat2 = useRef<HTMLDivElement>(null);
  const beat3 = useRef<HTMLDivElement>(null);
  const closing = useRef<HTMLParagraphElement>(null);

  const [loaded, setLoaded] = useState(0); // 0..1 of priority frames
  const [ready, setReady] = useState(visited);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const isReduced = prefersReducedMotion();
    setReduced(isReduced);
    const tier: Tier = deviceTier();
    const set = pickSet();
    const ctrl = new AbortController();
    const ctx = frameCanvas.current!.getContext("2d", { alpha: false })!;
    const dprCap = tier === "low" ? 1 : tier === "mid" ? 1.5 : 2;

    if ("scrollRestoration" in history) history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    lenis?.stop();

    let size = { w: 1, h: 1, dpr: 1 };
    let dirty = true;
    let progress = 0;
    let cur = 0; // smoothed frame position
    let lastDrawn: ImageBitmap | undefined;
    let active = true;
    let lattice: Lattice | null = null;
    const mouse = { x: -9999, y: -9999, on: false, nx: 0, ny: 0 };
    const lightPos = { x: 0, y: 0 };

    let priorityCount = 0;
    const frames = createFrameStore(set, ctrl.signal, () => {
      if (priorityCount < PRIORITY_FRAMES) setLoaded(++priorityCount / PRIORITY_FRAMES);
      dirty = true;
    });
    const first = frames.first;
    const minWait = visited ? 0 : MIN_LOADER_MS;

    const started = performance.now();
    const failsafe = setTimeout(reveal, 5000);
    first.then(() => setTimeout(reveal, Math.max(0, minWait - (performance.now() - started))));
    let revealed = false;
    function reveal() {
      if (revealed || ctrl.signal.aborted) return;
      revealed = true;
      visited = true;
      clearTimeout(failsafe);
      setReady(true);
      lenis?.start();
      if (!isReduced) idle(initLattice);
    }

    function idle(fn: () => void) {
      const w = window as Window & { requestIdleCallback?: (cb: () => void) => number };
      if (w.requestIdleCallback) w.requestIdleCallback(fn);
      else setTimeout(fn, 200);
    }

    async function initLattice() {
      try {
        const { Lattice } = await import("./Lattice");
        if (ctrl.signal.aborted) return;
        lattice = new Lattice(latticeCanvas.current!, tier);
        resize();
      } catch {
        // no WebGL: the last frame simply stays
      }
    }

    function resize() {
      const r = stage.current!.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, dprCap);
      size = { w: r.width, h: r.height, dpr };
      const c = frameCanvas.current!;
      c.width = Math.round(r.width * dpr);
      c.height = Math.round(r.height * dpr);
      dirty = true;
      const last = frames.last();
      if (lattice && last) lattice.resize(r.width, r.height, dpr, coverTop(last.width, last.height, r.width, r.height));
    }
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(stage.current!);

    // E drop: a triggered tween (not scrubbed) so it reads as a moment.
    // Width in em, measured after fonts load, so it survives resizes and the font swap.
    const e = eLetter.current!;
    let eTl: gsap.core.Timeline | null = null;
    let eDropped = false;
    document.fonts.ready.then(() => {
      if (ctrl.signal.aborted) return;
      const em = e.getBoundingClientRect().width / parseFloat(getComputedStyle(e).fontSize);
      eTl = gsap
        .timeline({ paused: true })
        .to(e, { yPercent: 120, rotate: 28, opacity: 0, duration: 0.55, ease: "power3.in" })
        .fromTo(e, { width: `${em}em` }, { width: 0, duration: 0.6, ease: "expo.inOut", immediateRender: false }, "-=0.15");
      if (isReduced || eDropped) eTl.progress(1);
    });

    const st = ScrollTrigger.create({
      trigger: section.current,
      start: "top top",
      end: "bottom bottom",
      onUpdate: (self) => (progress = self.progress),
    });

    const io = new IntersectionObserver(([e]) => (active = e.isIntersecting));
    io.observe(section.current!);

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.nx = e.clientX / size.w - 0.5;
      mouse.ny = e.clientY / size.h - 0.5;
      mouse.on = true;
    };
    const onLeave = () => (mouse.on = false);
    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    const showLight = tier !== "low" && window.matchMedia("(pointer: fine)").matches;
    lightPos.x = size.w * 0.5;
    lightPos.y = size.h * 0.35;

    const tick = (time: number, deltaMs: number) => {
      if (!active) return;
      const p = isReduced ? 0 : progress;
      const k = 1 - Math.exp(-(deltaMs / 1000) * 10);

      // frames
      const target = frameAt(p, T.framesEnd, FRAME_COUNT);
      cur += (target - cur) * k;
      if (Math.abs(target - cur) < 0.01) cur = target;
      frames.focus(Math.round(cur));
      const bmp = frames.get(Math.round(cur));
      if (bmp && (bmp !== lastDrawn || dirty)) {
        const f = coverTop(bmp.width, bmp.height, size.w, size.h);
        ctx.setTransform(size.dpr, 0, 0, size.dpr, 0, 0);
        ctx.drawImage(bmp, f.x, f.y, f.w, f.h);
        lastDrawn = bmp;
        dirty = false;
      }

      // lattice
      const last = frames.last();
      if (lattice && last && !lattice.hasTexture) {
        lattice.setTexture(last);
        resize();
      }
      const lp = clamp01((p - T.dissolve[0]) / (T.dissolve[1] - T.dissolve[0]));
      const latticeOn = !!lattice?.hasTexture && p > T.dissolve[0] - 0.01;
      if (latticeOn) lattice!.render(lp, time, mouse);
      latticeCanvas.current!.style.opacity = latticeOn ? String(smooth(lp / 0.06)) : "0";
      frameCanvas.current!.style.opacity = latticeOn ? String(1 - smooth((lp - 0.02) / 0.08)) : "1";

      // light follows the cursor, fades as the face dissolves
      if (showLight) {
        lightPos.x += ((mouse.on ? mouse.x : size.w * 0.5) - lightPos.x) * k * 0.8;
        lightPos.y += ((mouse.on ? mouse.y : size.h * 0.35) - lightPos.y) * k * 0.8;
        light.current!.style.transform = `translate3d(${lightPos.x}px, ${lightPos.y}px, 0) translate(-50%, -50%)`;
        light.current!.style.opacity = String(1 - smooth((p - T.framesEnd) / 0.06));
      }

      if (isReduced) return;

      // name: full, then dimmed while the E drops, then gone
      const nameIn = smooth((p - T.name[0]) / FADE);
      const nameFull = 1 - smooth((p - (T.name[1] - FADE)) / FADE);
      const nameOut = 1 - smooth((p - (T.nameDimUntil - FADE)) / FADE);
      nameBlock.current!.style.opacity = String(nameIn * (0.35 + 0.65 * nameFull) * nameOut);
      nameRest.current!.style.opacity = String(nameFull);
      underline.current!.style.strokeDashoffset = String(1 - smooth((p - 0.06) / 0.08));
      if (p >= T.eDrop !== eDropped) {
        eDropped = p >= T.eDrop;
        if (eDropped) eTl?.play();
        else eTl?.reverse();
      }

      beat(beat2.current!, win(p, ...T.beat2));
      beat(beat3.current!, win(p, ...T.beat3));
      beat(closing.current!, smooth((p - T.closing) / FADE));
      hint.current!.style.opacity = String(1 - smooth(p / 0.02));
    };
    gsap.ticker.add(tick);

    return () => {
      ctrl.abort();
      clearTimeout(failsafe);
      gsap.ticker.remove(tick);
      st.kill();
      eTl?.kill();
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      lattice?.dispose();
      frames.dispose();
    };
  }, []);

  return (
    <>
      <Loader progress={loaded} done={ready} />
      <section
        ref={section}
        aria-label="Introduction"
        className={reduced ? "relative" : "relative h-[600vh]"}
      >
        <div ref={stage} className="sticky top-0 h-[100svh] overflow-hidden bg-bg">
          <canvas ref={frameCanvas} aria-hidden className="absolute inset-0 h-full w-full" />
          <canvas ref={latticeCanvas} aria-hidden className="absolute inset-0 h-full w-full opacity-0" />
          <div
            ref={light}
            aria-hidden
            className="pointer-events-none absolute left-0 top-0 h-[60vmax] w-[60vmax] opacity-0 mix-blend-screen will-change-transform"
            style={{
              background:
                "radial-gradient(closest-side, rgba(240,162,60,0.16), rgba(240,162,60,0.09) 30%, rgba(240,162,60,0.035) 60%, rgba(240,162,60,0) 100%)",
            }}
          />
          {/* scrims keep type readable over the face */}
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-bg/90 via-bg/40 to-transparent" />
          <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-bg/60 to-transparent" />

          {/* beat 1: name */}
          <div
            ref={nameBlock}
            className="absolute bottom-[9svh] left-4 right-4 md:bottom-[10svh] md:left-10"
            style={{ opacity: reduced ? 1 : 0 }}
          >
            <h1 className="text-fg">
              <span className="sr-only">Yadhu Krishna</span>
              <span aria-hidden className="block text-[clamp(64px,13vw,200px)] font-light leading-[0.82] tracking-[-0.045em]">
                {HERO.given[0]}
                <span ref={eLetter} className="inline-block origin-bottom-left overflow-visible">
                  {HERO.given[1]}
                </span>
                {HERO.given[2]}
              </span>
              <span ref={nameRest} aria-hidden className="block">
                <span className="relative inline-block text-[clamp(64px,13vw,200px)] font-black leading-[0.9] tracking-[-0.04em]">
                  {HERO.family}
                  <svg
                    className="absolute -bottom-1 left-0 h-3 w-full md:-bottom-2"
                    viewBox="0 0 400 12"
                    preserveAspectRatio="none"
                    aria-hidden
                  >
                    <path
                      ref={underline}
                      d="M2 8 C 120 3, 260 11, 398 5"
                      pathLength={1}
                      strokeDasharray={1}
                      strokeDashoffset={reduced ? 0 : 1}
                      fill="none"
                      stroke="var(--accent)"
                      strokeWidth={1.5}
                    />
                  </svg>
                </span>
              </span>
            </h1>
            <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.12em] text-dim md:mt-7">{HERO.role}</p>
          </div>

          {!reduced && (
            <>
              <Beat refEl={beat2} lead={HERO.beat2.lead} tail={HERO.beat2.tail} />
              <Beat refEl={beat3} meta={HERO.beat3.meta} lead={HERO.beat3.lead} tail={HERO.beat3.tail} />
              <p
                ref={closing}
                className="absolute bottom-[10svh] left-4 right-4 max-w-[16ch] font-serif text-[clamp(36px,5vw,72px)] italic leading-[1] text-fg opacity-0 md:left-10"
              >
                {HERO.closing}
              </p>
              <div
                ref={hint}
                aria-hidden
                className="absolute bottom-6 right-4 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.14em] text-dim md:right-10"
              >
                Scroll
                <span className="relative h-8 w-px overflow-hidden bg-line">
                  <span className="absolute inset-x-0 top-0 h-3 animate-[drip_1.8s_cubic-bezier(.6,0,.3,1)_infinite] bg-accent" />
                </span>
              </div>
            </>
          )}
        </div>
      </section>

      {reduced && (
        <div className="space-y-16 px-4 py-24 md:px-10">
          <StaticBeat lead={HERO.beat2.lead} tail={HERO.beat2.tail} />
          <StaticBeat meta={HERO.beat3.meta} lead={HERO.beat3.lead} tail={HERO.beat3.tail} />
        </div>
      )}
    </>
  );
}

function beat(el: HTMLElement, v: number) {
  el.style.opacity = String(v);
  el.style.transform = `translate3d(0, ${(1 - v) * 18}px, 0)`;
  el.style.visibility = v < 0.001 ? "hidden" : "visible";
}

type BeatProps = { meta?: string; lead: string; tail: string };

function BeatBody({ meta, lead, tail }: BeatProps) {
  return (
    <>
      {meta && <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.12em] text-dim">{meta}</p>}
      <p className="text-[clamp(30px,3.6vw,56px)] font-medium leading-[1.02] tracking-[-0.025em] text-fg">{lead}</p>
      <p className="mt-1 font-serif text-[clamp(30px,3.6vw,56px)] italic leading-[1.05] text-accent">{tail}</p>
    </>
  );
}

function Beat({ refEl, ...props }: BeatProps & { refEl: React.RefObject<HTMLDivElement | null> }) {
  return (
    <div
      ref={refEl}
      className="invisible absolute left-4 right-4 top-[16svh] max-w-[17ch] opacity-0 md:left-auto md:right-10 md:top-[30svh] md:w-[min(30vw,480px)] md:max-w-none"
    >
      <BeatBody {...props} />
    </div>
  );
}

function StaticBeat(props: BeatProps) {
  return (
    <div className="max-w-2xl">
      <BeatBody {...props} />
    </div>
  );
}

function Loader({ progress, done }: { progress: number; done: boolean }) {
  return (
    <div
      aria-hidden={done}
      role="status"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-bg transition-[opacity,visibility] duration-700 ease-out ${
        done ? "invisible opacity-0" : "opacity-100"
      }`}
    >
      <p className="font-serif text-2xl italic text-fg">Yadhu Krishna</p>
      <div className="mt-5 h-px w-40 bg-line">
        <div
          className="h-full origin-left bg-accent transition-transform duration-500 ease-out"
          style={{ transform: `scaleX(${done ? 1 : progress})` }}
        />
      </div>
      <span className="sr-only">{done ? "Loaded" : "Loading"}</span>
    </div>
  );
}
