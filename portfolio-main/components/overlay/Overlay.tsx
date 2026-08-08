"use client";

import { useTransform, useScroll, MotionValue, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/* ── SVG rough underline beneath KRISHNA. ────────────────────────────── */
function RoughUnderline({ progress }: { progress: MotionValue<number> }) {
  // Reveal between progress 0.25 and 0.35 (during Scene 02)
  const pathLength = useTransform(progress, [0.25, 0.35], [0, 1]);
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
        style={{ pathLength }}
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
        // Map 0-1 to 0-143 frames
        const frame = Math.round(v * 143);
        ref.current.textContent = String(frame).padStart(3, "0");
      }
    });
    return unsubscribe;
  }, [scrollProgress]);

  return (
    <div className="absolute bottom-8 left-8 md:left-12 flex items-center gap-2 pointer-events-none select-none z-20">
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

  useEffect(() => {
    setReducedMotion(
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }, []);

  const defaultScroll = useScroll();
  const progress = scrollProgress || defaultScroll.scrollYProgress;

  /* ────────────────────────────────────────────────────────────────────
   * 4-SCENE CHOREOGRAPHY
   * 
   * SCENE 01: Arrival (0.00 → 0.20)
   * - Portrait establishes. Minimal text.
   * 
   * SCENE 02: Identity (0.20 → 0.50)
   * - Name fades in and slightly scales down.
   * 
   * SCENE 03: Craft (0.50 → 0.85)
   * - Name fades out.
   * - Discipline and Statement slide in from sides.
   * 
   * SCENE 04: Resolution (0.85 → 1.00)
   * - Craft text fades out.
   * - Vignette intensifies.
   * - Scroll CTA appears, leading into next section.
   * ──────────────────────────────────────────────────────────────────── */

  // Scene 01 / 02: Name Typography
  // Fades in during 0.10->0.20, holds until 0.45, fades out 0.45->0.55
  const nameOpacity = useTransform(progress, [0.10, 0.20, 0.45, 0.55], [0, 1, 1, 0]);
  const nameScale = useTransform(progress, [0.10, 0.45], [1.05, 0.95]);
  const nameBlur = useTransform(progress, [0.10, 0.20, 0.45, 0.55], [12, 0, 0, 12]);

  // Scene 03: Discipline (Left)
  // Fades in 0.50->0.58, holds until 0.80, fades out 0.80->0.90
  const discOpacity = useTransform(progress, [0.50, 0.58, 0.80, 0.90], [0, 1, 1, 0]);
  const discX = useTransform(progress, [0.50, 0.58, 0.80, 0.90], [-40, 0, 0, -20]);

  // Scene 03: Statement (Right)
  // Fades in 0.52->0.60, holds until 0.82, fades out 0.82->0.92
  const stmtOpacity = useTransform(progress, [0.52, 0.60, 0.82, 0.92], [0, 1, 1, 0]);
  const stmtX = useTransform(progress, [0.52, 0.60, 0.82, 0.92], [40, 0, 0, 20]);

  // Scene 04: Scroll CTA
  // Fades in 0.85->0.92
  const ctaOpacity = useTransform(progress, [0.85, 0.92], [0, 1]);

  // Vignette mapping
  // 0.0-0.5: soft vignette. 0.5-0.9: darkens to obscure canvas as we prepare for transition.
  const vignetteOpacity = useTransform(progress, [0, 0.5, 0.9], [0.3, 0.4, 0.85]);

  /* ── Reduced motion fallback ───────────────────────────────────────── */
  if (reducedMotion) {
    return (
      <div className="pointer-events-none absolute inset-0 z-10 bg-[#0a0a0a]/50">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <h1 className="font-archivo text-white tracking-[-0.04em]">
              <span className="block text-5xl md:text-7xl font-light text-white/85">
                YEADHU
              </span>
              <span className="block text-5xl md:text-7xl font-bold text-white">
                KRISHNA.
              </span>
            </h1>
            <p className="text-base font-space text-zinc-500 mt-6 tracking-wide">
              AI/ML & Full-Stack Engineering.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0 z-10">
      {/* ── Dynamic Vignette ─────────────────────────────────────── */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse at center, transparent 30%, rgba(0,0,0,1) 100%)",
          opacity: vignetteOpacity,
          willChange: "opacity"
        }}
      />

      {/* ── Ambient index: top-left editorial mark ─────────────── */}
      <div className="absolute top-8 left-8 md:left-12 z-20">
        <span className="font-mono text-[9px] tracking-[0.2em] text-white/20 select-none">
          YK · MMXXV
        </span>
      </div>

      {/* ── Scene 02: Name — center ──────────────────────────────── */}
      <motion.div
        style={{
          opacity: nameOpacity,
          scale: nameScale,
          filter: useTransform(nameBlur, (v) => `blur(${v}px)`),
          willChange: "transform, opacity, filter",
        }}
        className="absolute inset-0 flex items-center justify-center z-10"
      >
        <div className="text-center select-none">
          <h1 className="font-archivo tracking-[-0.04em] leading-[0.88]">
            <span
              className="block text-white/90 font-extralight"
              style={{ fontSize: "clamp(3.5rem, 12vw, 10rem)" }}
            >
              YEADHU
            </span>
            <span
              className="relative inline-block text-white font-black"
              style={{ fontSize: "clamp(3.5rem, 12vw, 10rem)" }}
            >
              KRISHNA.
              <RoughUnderline progress={progress} />
            </span>
          </h1>
        </div>
      </motion.div>

      {/* ── Scene 03: Discipline — left aligned ──────────────────── */}
      <motion.div
        style={{
          opacity: discOpacity,
          x: discX,
          willChange: "transform, opacity",
        }}
        className="absolute left-8 md:left-20 lg:left-28 top-1/2 -translate-y-1/2 z-20"
      >
        <p className="font-archivo text-2xl md:text-3xl lg:text-5xl font-light tracking-[-0.03em] text-white/85 leading-[1.1]">
          AI/ML &<br />Full-Stack<br />Engineering.
        </p>
      </motion.div>

      {/* ── Scene 03: Statement — right aligned ──────────────────── */}
      <motion.div
        style={{
          opacity: stmtOpacity,
          x: stmtX,
          willChange: "transform, opacity",
        }}
        className="absolute right-8 md:right-20 lg:right-28 top-1/2 -translate-y-1/2 max-w-[200px] md:max-w-[280px] text-right z-20"
      >
        <p className="font-space text-xs md:text-sm lg:text-base text-white/50 leading-[2] tracking-wide">
          Building intelligent systems<br />
          from neural architectures<br />
          to scalable interfaces.
        </p>
      </motion.div>

      {/* ── Scene 04: Scroll CTA — bottom center ─────────────────── */}
      <motion.div
        style={{
          opacity: ctaOpacity,
          willChange: "opacity",
        }}
        className="absolute inset-x-0 bottom-12 flex justify-center z-20"
      >
        <ScrollCTA />
      </motion.div>

      {/* ── Film frame counter — bottom left ─────────────────────── */}
      <FrameCounter scrollProgress={progress} />
    </div>
  );
}
