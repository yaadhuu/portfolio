"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Overlay() {
  const { scrollYProgress } = useScroll();

  // Scroll 0-15%: Name & Role (Center)
  const titleOpacity = useTransform(scrollYProgress, [0, 0.1, 0.15], [1, 1, 0]);
  const titleScale = useTransform(scrollYProgress, [0, 0.15], [1, 1.1]);
  const titleY = useTransform(scrollYProgress, [0, 0.15], [0, -30]);

  // Scroll 25-45%: Vision (Left aligned)
  const leftTextOpacity = useTransform(scrollYProgress, [0.2, 0.25, 0.4, 0.45], [0, 1, 1, 0]);
  const leftTextX = useTransform(scrollYProgress, [0.2, 0.45], [-50, 0]);

  // Scroll 55-75%: Core Philosophy (Right aligned)
  const rightTextOpacity = useTransform(scrollYProgress, [0.5, 0.55, 0.7, 0.75], [0, 1, 1, 0]);
  const rightTextX = useTransform(scrollYProgress, [0.5, 0.75], [50, 0]);

  return (
    <div className="pointer-events-none absolute inset-0 z-10">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center p-8 overflow-hidden">
        
        {/* Center Title */}
        <motion.div
          style={{ opacity: titleOpacity, scale: titleScale, y: titleY }}
          className="absolute flex flex-col items-center text-center"
        >
          <h1 className="font-syne font-extrabold text-[clamp(3rem,12vw,10rem)] tracking-[-0.04em] text-white leading-[0.8] mb-6">
            YEADHU<br />KRISHNA
          </h1>
          <div className="flex items-center gap-4">
            <div className="h-[1px] w-12 bg-white/30" />
            <span className="font-space text-white/60 text-[clamp(0.75rem,2vw,1.25rem)] uppercase tracking-[0.3em] font-medium">
              SWE & DESIGN ENGINEER
            </span>
            <div className="h-[1px] w-12 bg-white/30" />
          </div>
        </motion.div>

        {/* Left Section */}
        <motion.div
          style={{ opacity: leftTextOpacity, x: leftTextX }}
          className="absolute left-8 md:left-24 max-w-xl"
        >
          <span className="font-space text-white/40 text-xs uppercase tracking-[0.3em] mb-4 block">Vision</span>
          <h2 className="font-syne font-bold text-[clamp(2.5rem,5vw,5rem)] tracking-tight text-white leading-[0.9]">
            Architecting <br />
            <span className="text-white/40 italic">Intelligence.</span>
          </h2>
          <p className="font-space text-white/50 mt-6 text-lg max-w-sm leading-relaxed">
            Building systems at the bleeding edge of machine learning and human interface design.
          </p>
        </motion.div>

        {/* Right Section */}
        <motion.div
          style={{ opacity: rightTextOpacity, x: rightTextX }}
          className="absolute right-8 md:right-24 text-right max-w-xl"
        >
          <span className="font-space text-white/40 text-xs uppercase tracking-[0.3em] mb-4 block text-right">Process</span>
          <h2 className="font-syne font-bold text-[clamp(2.5rem,5vw,5rem)] tracking-tight text-white leading-[0.9]">
            Precision <br />
            <span className="text-white/40">Engineering.</span>
          </h2>
          <p className="font-space text-white/50 mt-6 text-lg max-w-sm ml-auto leading-relaxed">
            Where pixel-perfect aesthetics meet industrial-grade code performance.
          </p>
        </motion.div>

        {/* Corner Accents */}
        <div className="absolute top-12 left-12 font-space text-[10px] text-white/20 uppercase tracking-[0.5em] hidden md:block">
          Portfolio.2024
        </div>
        <div className="absolute bottom-12 right-12 font-space text-[10px] text-white/20 uppercase tracking-[0.5em] hidden md:block">
          Scroll to Explore
        </div>
      </div>
    </div>
  );
}
