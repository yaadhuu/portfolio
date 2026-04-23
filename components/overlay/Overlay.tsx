"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Overlay() {
  const { scrollYProgress } = useScroll();

  // Scroll 0-15%: "Yeadhu Krishna. Creative Developer." (Center)
  const titleOpacity = useTransform(scrollYProgress, [0, 0.1, 0.15], [1, 1, 0]);
  const titleY = useTransform(scrollYProgress, [0, 0.15], [0, -50]);

  // Scroll 25-45%: "I build digital experiences." (Left aligned)
  const leftTextOpacity = useTransform(scrollYProgress, [0.2, 0.25, 0.4, 0.45], [0, 1, 1, 0]);
  const leftTextY = useTransform(scrollYProgress, [0.2, 0.45], [50, -50]);

  // Scroll 55-75%: "Bridging design and engineering." (Right aligned)
  const rightTextOpacity = useTransform(scrollYProgress, [0.5, 0.55, 0.7, 0.75], [0, 1, 1, 0]);
  const rightTextY = useTransform(scrollYProgress, [0.5, 0.75], [50, -50]);

  return (
    <div className="pointer-events-none absolute inset-0 z-10">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center p-8">
        
        {/* Center Title */}
        <motion.h1
          style={{ opacity: titleOpacity, y: titleY }}
          className="absolute font-sans font-extrabold text-[clamp(2.5rem,6vw,5rem)] tracking-tighter text-text-primary text-center leading-tight"
        >
          Yeadhu Krishna.<br />
          <span className="text-text-secondary font-medium text-[clamp(1.5rem,3vw,2.5rem)] tracking-tight">Creative Developer.</span>
        </motion.h1>

        {/* Left Role */}
        <motion.h2
          style={{ opacity: leftTextOpacity, y: leftTextY }}
          className="absolute left-8 md:left-24 font-sans font-semibold text-[clamp(2rem,4vw,4rem)] tracking-tighter text-text-primary max-w-lg leading-none"
        >
          I build<br />
          <span className="text-text-secondary">digital<br />experiences.</span>
        </motion.h2>

        {/* Right Tagline */}
        <motion.h2
          style={{ opacity: rightTextOpacity, y: rightTextY }}
          className="absolute right-8 md:right-24 font-sans font-semibold text-[clamp(2rem,4vw,4rem)] tracking-tighter text-text-primary max-w-md text-right leading-none"
        >
          Bridging<br />
          <span className="text-text-secondary">design and<br />engineering.</span>
        </motion.h2>
      </div>
    </div>
  );
}
