"use client";

import { motion, useTransform, useScroll, MotionValue } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/* ── SVG rough underline beneath KRISHNA. ────────────────────────────── */
function RoughUnderline({ visible }: { visible: boolean }) {
  return (
    <motion.svg
      viewBox="0 0 220 12"
      fill="none"
      className="absolute -bottom-2 left-0 w-full h-3 pointer-events-none"
      aria-hidden="true"
    >
      <motion.path
        d="M2 8 C30 3, 60 11, 90 6 C120 1, 150 10, 180 5 C195 3, 210 7, 218 6"
        stroke="rgba(255,255,255,0.18)"
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={visible ? { pathLength: 1 } : { pathLength: 0 }}
        transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1], delay: 0.6 }}
      />
    </motion.svg>
  );
}

/* ── Film frame counter — direct DOM mutation for 60fps ──────────────── */
function FrameCounter({ scrollProgress }: { scrollProgress: MotionValue<number> }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const unsubscribe = scrollProgress.on("change", (v) => {
      if (ref.current) {
        const frame = Math.round(v * 99);
        ref.current.textContent = String(frame).padStart(3, "0");
      }
    });
    return unsubscribe;
  }, [scrollProgress]);

  return (
    <div className="absolute bottom-8 left-8 md:left-12 flex items-center gap-2 pointer-events-none select-none">
      <span className="font-mono text-[10px] tracking-[0.15em] text-white/20">
        [ <span ref={ref}>000</span> ]
      </span>
    </div>
  );
}

/* ── Scroll CTA with directional traveling light ─────────────────────── */
function ScrollCTA() {
  return (
    <div className="flex flex-col items-center gap-4">
      {/* Track line with traveling light */}
      <div className="relative w-px h-14 bg-white/[0.06] overflow-hidden">
        <div className="absolute inset-x-0 h-3 w-px bg-white/60 scroll-line-travel" />
      </div>
      <span className="font-mono text-[9px] uppercase tracking-[0.5em] text-white/25">
        Scroll
      </span>
    </div>
  );
}

/* ── Main Overlay ────────────────────────────────────────────────────── */
export default function Overlay({
  scrollProgress,
  loaded = false,
}: {
  scrollProgress?: MotionValue<number>;
  loaded?: boolean;
}) {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setReducedMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }, []);

  // Trigger mount animation once canvas is ready
  useEffect(() => {
    if (loaded) {
      const timer = setTimeout(() => setMounted(true), 100);
      return () => clearTimeout(timer);
    }
  }, [loaded]);

  const defaultScroll = useScroll();
  const scrollYProgress = scrollProgress || defaultScroll.scrollYProgress;

  /* ── Stage 1: Name — center, focus-pull entrance, scale-fade exit ── */
  const nameOpacity = useTransform(scrollYProgress, [0, 0.12, 0.22], [1, 1, 0]);
  const nameScale = useTransform(scrollYProgress, [0, 0.22], [1, 0.96]);

  /* ── Stage 2: Discipline — left, horizontal approach ───────────── */
  const discOpacity = useTransform(
    scrollYProgress, [0.18, 0.26, 0.40, 0.46], [0, 1, 1, 0]
  );
  const discX = useTransform(
    scrollYProgress, [0.18, 0.26, 0.40, 0.46], [-28, 0, 0, -20]
  );

  /* ── Stage 3: Statement — right, counterweight horizontal ──────── */
  const stmtOpacity = useTransform(
    scrollYProgress, [0.42, 0.50, 0.64, 0.70], [0, 1, 1, 0]
  );
  const stmtX = useTransform(
    scrollYProgress, [0.42, 0.50, 0.64, 0.70], [28, 0, 0, 20]
  );

  /* ── Stage 4: Scroll CTA — bottom, vertical fade ───────────────── */
  const ctaOpacity = useTransform(
    scrollYProgress, [0.70, 0.78, 0.92, 0.97], [0, 1, 1, 0]
  );
  const ctaY = useTransform(scrollYProgress, [0.70, 0.78], [16, 0]);

  /* ── Reduced motion fallback ───────────────────────────────────── */
  if (reducedMotion) {
    return (
      <div className="pointer-events-none absolute inset-0 z-10">
        <div className="sticky top-0 h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-archivo text-white tracking-tight">
              <span className="block text-5xl md:text-7xl font-light text-white/85">
                YEADHU
              </span>
              <span className="block text-5xl md:text-7xl font-bold text-white">
                KRISHNA.
              </span>
            </h1>
            <p className="text-sm font-space text-zinc-500 mt-4">
              AI/ML & Full-Stack Engineering.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0 z-10">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* ── Ambient index: top-left editorial mark ─────────────── */}
        <div className="absolute top-8 left-8 md:left-12 z-20">
          <span className="font-mono text-[9px] tracking-[0.2em] text-white/20 select-none">
            YK · MMXXV
          </span>
        </div>

        {/* ── Stage 1: Name — center ─────────────────────────────── */}
        <motion.div
          style={{ opacity: nameOpacity, scale: nameScale }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <motion.div
            initial={{ filter: "blur(24px)", opacity: 0 }}
            animate={
              mounted
                ? { filter: "blur(0px)", opacity: 1 }
                : { filter: "blur(24px)", opacity: 0 }
            }
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-center"
          >
            <h1 className="font-archivo tracking-tight leading-[0.92]">
              <span
                className="block text-white/85 font-light"
                style={{ fontSize: "clamp(3.2rem, 10vw, 8rem)" }}
              >
                YEADHU
              </span>
              <span
                className="relative inline-block text-white font-bold"
                style={{ fontSize: "clamp(3.2rem, 10vw, 8rem)" }}
              >
                KRISHNA.
                <RoughUnderline visible={mounted} />
              </span>
            </h1>
          </motion.div>
        </motion.div>

        {/* ── Stage 2: Discipline — left aligned ─────────────────── */}
        <motion.div
          style={{ opacity: discOpacity, x: discX }}
          className="absolute left-8 md:left-16 top-1/2 -translate-y-1/2"
        >
          <p className="font-space text-[13px] md:text-base tracking-[0.08em] text-white/70 leading-relaxed">
            AI/ML &<br />Full-Stack Engineering.
          </p>
        </motion.div>

        {/* ── Stage 3: Statement — right aligned ─────────────────── */}
        <motion.div
          style={{ opacity: stmtOpacity, x: stmtX }}
          className="absolute right-8 md:right-16 top-1/2 -translate-y-1/2 max-w-[260px] text-right"
        >
          <p className="font-space text-[12px] md:text-sm text-white/40 leading-[1.8]">
            Building intelligent systems<br />
            from neural architectures<br />
            to scalable interfaces.
          </p>
        </motion.div>

        {/* ── Stage 4: Scroll CTA — bottom center ────────────────── */}
        <motion.div
          style={{ opacity: ctaOpacity, y: ctaY }}
          className="absolute inset-x-0 bottom-12 flex justify-center"
        >
          <ScrollCTA />
        </motion.div>

        {/* ── Film frame counter — bottom left ───────────────────── */}
        <FrameCounter scrollProgress={scrollYProgress} />
      </div>
    </div>
  );
}
