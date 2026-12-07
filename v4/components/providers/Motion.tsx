"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/*
  Site-wide motion layer.
  1. Scroll themes: every <section data-theme="bg fg accent"> repaints the page as it reaches
     mid-screen. All colour utilities read --bg/--fg/--ac, so one tween recolours everything.
  2. Verb pill cursor (ported from v3): over anything with data-verb, a pill with the verb
     chases the pointer (lerp 0.15). Mouse only, never under reduced motion.
  3. Reveals: [data-reveal] rises in once; [data-count] digits roll before settling.
*/
export default function Motion() {
  const pillRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      // 1. Themes
      document.querySelectorAll<HTMLElement>("[data-theme]").forEach((s) => {
        const [bg, fg, ac] = s.dataset.theme!.split(" ");
        const paint = () => gsap.to(root, { "--bg": bg, "--fg": fg, "--ac": ac, duration: reduced ? 0 : 0.9, ease: "power2.out", overwrite: true });
        // refreshPriority -1: measure after pinned sections add their spacers. Start at 70% so the last section still fires at page end.
        ScrollTrigger.create({ trigger: s, start: "top 70%", end: "bottom 70%", refreshPriority: -1, onEnter: paint, onEnterBack: paint });
      });

      if (reduced) return;

      // 3. Reveals
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 88%", once: true,
        onEnter: (els) => gsap.fromTo(els, { yPercent: 40, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.9, ease: "expo.out", stagger: 0.08 }),
      });
      gsap.set("[data-reveal]", { opacity: 0 });

      document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
        const final = el.textContent ?? "";
        ScrollTrigger.create({
          trigger: el, start: "top 90%", once: true,
          onEnter: () => {
            let frame = 0;
            const roll = () => {
              frame++;
              el.textContent = final.replace(/\d/g, (d, i) => (frame > 6 + i * 4 ? d : String(Math.floor(Math.random() * 10))));
              if (frame < 8 + final.length * 4) requestAnimationFrame(roll); else el.textContent = final;
            };
            roll();
          },
        });
      });
    });

    // 2. Verb pill
    const pill = pillRef.current!;
    let x = 0, y = 0, tx = 0, ty = 0;
    const chase = () => {
      x += (tx - x) * 0.15; y += (ty - y) * 0.15;
      gsap.set(pill, { x, y });
      if (Math.abs(tx - x) + Math.abs(ty - y) < 0.3) gsap.ticker.remove(chase);
    };
    const move = (e: PointerEvent) => {
      const verb = (e.target as Element).closest<HTMLElement>("[data-verb]")?.dataset.verb;
      if (!verb || e.pointerType !== "mouse" || reduced) { pill.dataset.on = "false"; return; }
      tx = e.clientX + 18; ty = e.clientY + 14;
      if (pill.dataset.on !== "true") { x = tx; y = ty; }
      pill.textContent = verb; pill.dataset.on = "true";
      gsap.ticker.add(chase);
    };
    addEventListener("pointermove", move);
    document.fonts.ready.then(() => ScrollTrigger.refresh());

    return () => { ctx.revert(); removeEventListener("pointermove", move); gsap.ticker.remove(chase); };
  }, []);

  return <div ref={pillRef} className="verb-pill" data-on="false" aria-hidden="true" />;
}
