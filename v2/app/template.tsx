"use client";

import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { lenis } from "@/components/SmoothScroll";

// Re-mounts on every navigation: reset Lenis to the top and play the curtain.
export default function Template({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    lenis?.scrollTo(0, { immediate: true, force: true });
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, []);
  return (
    <>
      <div aria-hidden className="page-curtain pointer-events-none fixed inset-0 z-[60] grid place-items-center bg-bg">
        <span className="block h-px w-[min(60vw,520px)] origin-left bg-accent" />
      </div>
      {children}
    </>
  );
}
