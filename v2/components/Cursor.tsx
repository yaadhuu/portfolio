"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { prefersReducedMotion } from "@/lib/device";

/**
 * A dot that sits exactly on the pointer and a ring that trails it.
 * Over links the ring opens up; over text inputs the native caret returns.
 * Fine pointers only; touch and reduced-motion keep the system cursor.
 */
export default function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches || prefersReducedMotion()) return;
    const root = document.documentElement;
    root.classList.add("has-cursor");
    const d = dot.current!;
    const r = ring.current!;
    const pos = { x: -100, y: -100 };
    const rp = { x: -100, y: -100 };
    let shown = false;
    let hover = false;

    const onMove = (e: PointerEvent) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      if (!shown) {
        shown = true;
        rp.x = pos.x;
        rp.y = pos.y;
        d.style.opacity = r.style.opacity = "1";
      }
      const t = e.target as Element | null;
      const field = t?.closest("input[type=text], input:not([type]), textarea, [contenteditable]");
      root.classList.toggle("has-cursor", !field);
      const h = !!t?.closest("a, button, [role=option], input[type=range], label");
      if (h !== hover) {
        hover = h;
        if (h) r.dataset.hover = "";
        else delete r.dataset.hover;
      }
    };
    const onLeave = () => {
      shown = false;
      d.style.opacity = r.style.opacity = "0";
    };
    const onDown = () => r.animate([{ scale: 1 }, { scale: 0.8 }, { scale: 1 }], { duration: 260, easing: "ease-out" });

    const tick = (_t: number, dt: number) => {
      const k = 1 - Math.exp(-(dt / 1000) * 18);
      rp.x += (pos.x - rp.x) * k;
      rp.y += (pos.y - rp.y) * k;
      d.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      r.style.transform = `translate3d(${rp.x}px, ${rp.y}px, 0)`;
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown);
    root.addEventListener("pointerleave", onLeave);
    gsap.ticker.add(tick);
    return () => {
      root.classList.remove("has-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      root.removeEventListener("pointerleave", onLeave);
      gsap.ticker.remove(tick);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed left-0 top-0 z-[70] mix-blend-difference">
      <div ref={dot} className="absolute -ml-[3px] -mt-[3px] h-1.5 w-1.5 rounded-full bg-fg opacity-0" />
      <div ref={ring} className="cursor-ring absolute opacity-0">
        <span className="block h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-fg/60 transition-[width,height,border-color,background-color] duration-300 ease-out" />
      </div>
    </div>
  );
}
