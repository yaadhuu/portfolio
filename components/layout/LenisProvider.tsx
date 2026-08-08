"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export default function LenisProvider({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const lenis = new Lenis({
      duration: reduce ? 0 : 1.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !reduce,
      // Each wheel notch and each swipe travels less distance, so the
      // hero unfolds at a readable pace instead of racing past.
      wheelMultiplier: 0.65,
      touchMultiplier: 0.9,
      syncTouch: false,
      autoRaf: true,
    });

    // Expose lenis globally so other systems can query it if needed
    (window as any).__lenis = lenis;

    return () => {
      delete (window as any).__lenis;
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
