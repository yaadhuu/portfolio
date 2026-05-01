"use client";

import { motion } from "framer-motion";

export default function Overlay() {
  return (
    <div className="relative z-10 flex min-h-screen items-center justify-center px-6 pt-20">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col items-start max-w-2xl w-full"
      >
        <div className="flex items-center gap-4 mb-8">
          <div className="h-[1px] w-12 bg-white/30" />
          <span className="font-space text-white/60 text-xs uppercase tracking-[0.3em] font-medium">
            SWE & Design Engineer
          </span>
        </div>

        <h1 className="font-syne font-extrabold text-[clamp(2.5rem,10vw,7rem)] tracking-tight text-white leading-[0.9] mb-6">
          Architecting <br />
          <span className="text-white/40 italic">Intelligence.</span>
        </h1>

        <p className="font-space text-sm text-white/50 leading-relaxed max-w-lg mb-10">
          Building systems at the bleeding edge of machine learning and human interface design. 
          Where pixel-perfect aesthetics meet industrial-grade code performance.
        </p>

        <a 
          href="#projects"
          className="group relative inline-flex items-center gap-4 overflow-hidden rounded-full border border-white/10 bg-white/[0.02] px-8 py-4 transition-all duration-300 hover:border-white/30 hover:bg-white/[0.05]"
        >
          <span className="font-space text-xs font-semibold uppercase tracking-widest text-white">
            View Work
          </span>
          <div className="relative flex h-5 w-5 items-center justify-center overflow-hidden rounded-full bg-white/10 transition-transform duration-300 group-hover:bg-white/20">
            <svg className="w-3 h-3 text-white transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </div>
        </a>
      </motion.div>
    </div>
  );
}

