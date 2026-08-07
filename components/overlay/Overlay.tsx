"use client";

import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { useEffect, useState } from "react";

export default function Overlay({ scrollProgress }: { scrollProgress?: MotionValue<number> }) {
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    setReducedMotion(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const defaultScroll = useScroll();
  const scrollYProgress = scrollProgress || defaultScroll.scrollYProgress;

  // 0%: Name — starts center, translates up and out
  const nameOpacity = useTransform(scrollYProgress, [0, 0.12, 0.22], [1, 1, 0]);
  const nameY = useTransform(scrollYProgress, [0, 0.22], [0, -150]);

  // 25%: Title — enters from bottom, stays, exits to top
  const titleOpacity = useTransform(scrollYProgress, [0.18, 0.26, 0.38, 0.44], [0, 1, 1, 0]);
  const titleY = useTransform(scrollYProgress, [0.12, 0.26, 0.38, 0.46], [100, 0, 0, -150]);

  // 50%: Summary — enters from bottom, stays, exits to top
  const summaryOpacity = useTransform(scrollYProgress, [0.40, 0.48, 0.60, 0.66], [0, 1, 1, 0]);
  const summaryY = useTransform(scrollYProgress, [0.34, 0.48, 0.60, 0.68], [100, 0, 0, -150]);

  // 75%: Scroll to explore indicator
  const transitionOpacity = useTransform(scrollYProgress, [0.66, 0.74, 0.90, 0.96], [0, 1, 1, 0]);
  const transitionY = useTransform(scrollYProgress, [0.66, 0.74], [20, 0]);

  if (reducedMotion) {
    return (
      <div className="pointer-events-none absolute inset-0 z-10">
        <div className="sticky top-0 h-screen flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-5xl font-bold font-archivo text-white">Yeadhu Krishna.</h1>
            <p className="text-lg font-space text-zinc-400 mt-3">AI/ML & Full-Stack Engineer</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-0 z-10">
      <div className="sticky top-0 h-screen w-full overflow-hidden">

        {/* 0%: Name — centered */}
        <motion.div
          style={{ opacity: nameOpacity, y: nameY }}
          className="absolute inset-0 flex items-center justify-center"
        >
          <h1 className="text-5xl md:text-6xl font-bold font-archivo text-white tracking-tight text-center leading-tight">
            Yeadhu<br />Krishna.
          </h1>
        </motion.div>

        {/* 25%: Title — left */}
        <motion.div
          style={{ opacity: titleOpacity, y: titleY }}
          className="absolute left-8 md:left-16 top-1/2 -translate-y-1/2"
        >
          <h2 className="text-2xl md:text-3xl font-medium font-space text-white leading-snug">
            AI/ML &<br />Full-Stack Engineer
          </h2>
        </motion.div>

        {/* 50%: Summary — right */}
        <motion.div
          style={{ opacity: summaryOpacity, y: summaryY }}
          className="absolute right-8 md:right-16 top-1/2 -translate-y-1/2 max-w-xs text-right"
        >
          <p className="text-sm md:text-base font-space text-zinc-300 leading-relaxed">
            Building intelligent systems.<br />
            Neural networks to scalable web architecture.
          </p>
        </motion.div>

        {/* 75%: Transition */}
        <motion.div
          style={{ opacity: transitionOpacity, y: transitionY }}
          className="absolute inset-x-0 bottom-20 flex justify-center"
        >
          <p className="text-xs uppercase tracking-[0.25em] font-space text-zinc-500">
            Scroll to explore ↓
          </p>
        </motion.div>

      </div>
    </div>
  );
}
