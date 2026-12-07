"use client";
import {useEffect, useRef} from "react";
import Link from "next/link";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import Lenis from "lenis";
import {chapters} from "@/lib/home-content";
import type {LabStage} from "@/components/lab/stage";
import {mountHome} from "./motion";
import {mountWork, mountPage} from "./work-motion";

let lenis: Lenis | undefined;
export function scrollTop() {
  if (lenis) lenis.scrollTo(0, {duration: 1.2, easing: gsap.parseEase("power3.inOut")});
  else window.scrollTo({top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth"});
}

export function RollLabel({word}: {word: string}) {
  return <span className="roll-label" aria-hidden="true">{Array.from(word, (ch, i) => <span key={i}><i data-copy={ch} style={{transitionDelay: i * 0.02 + "s"}}>{ch === " " ? " " : ch}</i></span>)}</span>;
}

// style: page-level custom properties (a project page sets its ink here so the ground tint sits under the GL canvas).
export function HomeShell({children, scene = "home", chapterList = chapters, style}: {children: React.ReactNode; scene?: "home" | "work" | "page"; chapterList?: string[]; style?: React.CSSProperties}) {
  const root = useRef<HTMLDivElement>(null), canvas = useRef<HTMLCanvasElement>(null), header = useRef<HTMLElement>(null);
  useEffect(() => {
    const host = root.current!, surface = canvas.current!, nav = header.current!;
    gsap.registerPlugin(ScrollTrigger);
    const reduced = matchMedia("(prefers-reduced-motion: reduce)"), fine = matchMedia("(pointer:fine)");
    let live = true, stage: LabStage | null = null, unmount: (() => void) | undefined;
    const tick = (s: number) => lenis?.raf(s * 1000);
    host.classList.toggle("is-motion", !reduced.matches);
    if (!reduced.matches && fine.matches) {
      lenis = new Lenis({autoRaf: false, syncTouch: false});
      lenis.on("scroll", ScrollTrigger.update); gsap.ticker.lagSmoothing(0); gsap.ticker.add(tick);
    }
    const invalidate = () => stage?.invalidate();
    window.addEventListener("stage:invalidate", invalidate);

    void document.fonts.ready.then(async () => {
      if (!live) return;
      unmount = ({home: mountHome, work: mountWork, page: mountPage})[scene](host, () => stage); host.dataset.ready = "";
      ScrollTrigger.refresh();
      // Only load three.js where something draws on it (about, resume and 404 have no GPU frames).
      if (!reduced.matches && host.querySelector("[data-gpu]")) {
        const {createStage} = await import("@/components/lab/stage");
        if (!live) return;
        stage = createStage(surface); surface.hidden = !stage; stage?.bind(host);
      }
    });

    // Nav tucks after 120px of downward scroll; the chapter index rolls to the section in view.
    const sections = Array.from(host.querySelectorAll<HTMLElement>("[data-chapter]"));
    const counter = nav.querySelector<HTMLElement>(".home-counter i");
    let last = scrollY, active = -1, raf = 0;
    const onScroll = () => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => {
      const y = scrollY;
      if (Math.abs(y - last) > 3) { nav.classList.toggle("tucked", y > last && y > 120 && !nav.matches(":focus-within")); last = y; }
      let i = 0; sections.forEach(s => { if (s.getBoundingClientRect().top < innerHeight * 0.5) i = Number(s.dataset.chapter); });
      if (i !== active && counter) { active = i; gsap.to(counter, {yPercent: -100 * i / chapterList.length, duration: reduced.matches ? 0 : 0.45, ease: "expo.out", overwrite: true}); }
    }); };
    window.addEventListener("scroll", onScroll, {passive: true}); onScroll();

    // Verb pill follows the pointer (lerp 0.15) only over things that need a verb.
    const pill = host.querySelector<HTMLElement>(".cursor-label")!;
    let x = 0, y = 0, tx = 0, ty = 0;
    const chase = () => { x += (tx - x) * 0.15; y += (ty - y) * 0.15; gsap.set(pill, {x, y}); if (Math.abs(tx - x) + Math.abs(ty - y) < 0.3) gsap.ticker.remove(chase); };
    const pointer = (e: PointerEvent) => {
      const verb = (e.target as Element).closest<HTMLElement>("[data-verb]")?.dataset.verb;
      if (!verb || e.pointerType !== "mouse" || reduced.matches) { pill.hidden = true; gsap.ticker.remove(chase); return; }
      tx = e.clientX + 16; ty = e.clientY + 12; if (pill.hidden) { x = tx; y = ty; }
      pill.textContent = verb; pill.hidden = false; gsap.ticker.add(chase);
    };
    host.addEventListener("pointermove", pointer);

    if (process.env.NODE_ENV === "development") window.__qa = {seek: (v: number) => { if (lenis) lenis.scrollTo(v, {immediate: true}); else window.scrollTo(0, v); }, stats: () => ({draws: 0, lost: false, ...stage?.stats(), webgl: !!stage?.available(), scrolling: lenis ? "lenis" : "native"})};
    return () => {
      live = false; unmount?.(); stage?.dispose(); stage = null;
      window.removeEventListener("stage:invalidate", invalidate); window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf);
      host.removeEventListener("pointermove", pointer); gsap.ticker.remove(chase); gsap.ticker.remove(tick); lenis?.destroy(); lenis = undefined;
      if (process.env.NODE_ENV === "development") delete window.__qa;
    };
  }, [scene, chapterList.length]);

  return <div ref={root} className={"home" + (scene === "home" ? "" : " is-" + scene)} style={style}>
    <a className="home-skip" href={scene === "home" ? "#work" : "#content"}>Skip to {scene === "home" ? "work" : "content"}</a>
    <canvas ref={canvas} aria-hidden="true" className="home-gpu" hidden/>
    <header ref={header} className="home-nav fade-in">
      <Link href="/" className="home-mark">Yadhu Krishna</Link>
      <div className="home-counter" aria-hidden="true"><i>{chapterList.map(c => <b key={c}>{c}</b>)}</i></div>
      <nav aria-label="Main">
        {[["Work", "/#work"], ["About", "/about"], ["Resume", "/resume"], ["Contact", "/#contact"]].map(([label, href]) =>
          <Link key={label} href={href} aria-label={label}><RollLabel word={label}/></Link>)}
      </nav>
    </header>
    <main id="content">{children}</main>
    <span hidden className="cursor-label" aria-hidden="true"/>
  </div>;
}
