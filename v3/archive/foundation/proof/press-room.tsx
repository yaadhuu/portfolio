"use client";

import { createContext, useContext, useEffect, useRef } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Press } from "./press-renderer";

const PressContext = createContext<React.RefObject<Press | null> | null>(null);
export const usePress = () => useContext(PressContext);


export function PressRoom({ children }: { children: React.ReactNode }) {
  const press = useRef<Press | null>(null);
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const pointer = matchMedia("(pointer: fine)");
    let lenis: Lenis | undefined;
    let live = true;
    const tick = (seconds: number) => lenis?.raf(seconds * 1000);
    const reset = () => lenis?.reset();
    function configure() {
      gsap.ticker.remove(tick);
      lenis?.destroy();
      lenis = undefined;
      if (motion.matches) press.current?.settle();
      if (!motion.matches && pointer.matches) {
        lenis = new Lenis({autoRaf: false, syncTouch: false, stopInertiaOnNavigate: true});
        lenis.on("scroll", ScrollTrigger.update);
        gsap.ticker.lagSmoothing(0);
        gsap.ticker.add(tick);
      }
    }
    function loadPress() {
      if (motion.matches || press.current) return;
      void import("./press-renderer").then(({createPress}) => {
        if (live && !motion.matches && !press.current) press.current = createPress();
      }).catch(() => { /* DOM stills remain interactive if graphics are unavailable. */ });
    }
    const onPreference = () => { configure(); loadPress(); };
    configure();
    const idle = window.setTimeout(loadPress, 150);
    motion.addEventListener("change", onPreference);
    pointer.addEventListener("change", configure);
    window.addEventListener("popstate", reset);
    if (process.env.NODE_ENV === "development") {
      window.__qa = {
        seek: y => { if (lenis) lenis.scrollTo(y, {immediate: true}); else window.scrollTo(0, y); },
        stats: () => ({draws: 0, lost: false, ...press.current?.stats(), webgl: !!press.current && !press.current.stats().lost, scrolling: lenis ? "lenis" : "native"}),
      };
    }
    return () => {
      live = false;
      clearTimeout(idle);
      motion.removeEventListener("change", onPreference);
      pointer.removeEventListener("change", configure);
      window.removeEventListener("popstate", reset);
      gsap.ticker.remove(tick);
      lenis?.destroy();
      press.current?.dispose();
      press.current = null;
      delete window.__qa;
    };
  }, []);
  return <PressContext.Provider value={press}>{children}</PressContext.Provider>;
}

