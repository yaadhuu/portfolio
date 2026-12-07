"use client";

import { useEffect, useRef, type ElementType, type ReactNode } from "react";

/**
 * "Snap into order": the element starts slightly displaced (random per element, like a
 * disordered atom) and snaps onto its lattice site with an overshoot when it enters view.
 * Styles live in globals.css (.reveal).
 */
export default function Reveal({
  as: Tag = "div",
  delay = 0,
  className = "",
  children,
}: {
  as?: ElementType;
  delay?: number;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current!;
    el.style.setProperty("--rx", `${(Math.random() - 0.5) * 22}px`);
    el.style.setProperty("--ry", `${6 + Math.random() * 16}px`);
    el.style.setProperty("--rr", `${(Math.random() - 0.5) * 1.6}deg`);
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        el.dataset.in = "";
        io.disconnect();
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ "--d": `${delay}ms` } as React.CSSProperties}>
      {children}
    </Tag>
  );
}
