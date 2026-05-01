"use client";

import { motion } from "framer-motion";
import { EXPERIENCE } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 md:px-12 lg:px-20 max-w-5xl mx-auto w-full">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="mb-16"
      >
        <span className="font-space text-[11px] uppercase tracking-[0.3em] text-white/30 mb-4 block">
          Career
        </span>
        <h2 className="font-syne text-[clamp(2.5rem,6vw,5rem)] font-extrabold text-white tracking-[-0.03em] leading-[0.85]">
          Experience.
        </h2>
      </motion.div>

      <div className="flex flex-col border-t border-white/[0.06]">
        {EXPERIENCE.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ delay: index * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="group flex flex-col md:flex-row md:items-center justify-between py-8 border-b border-white/[0.06] transition-colors hover:bg-white/[0.02]"
          >
            <div className="flex flex-col gap-1 md:px-4">
              <h3 className="font-syne text-2xl font-bold text-white tracking-tight">{exp.company}</h3>
              <h4 className="font-space text-sm text-white/50">{exp.role}</h4>
            </div>
            <div className="mt-4 md:mt-0 md:px-4">
              <span className="font-mono text-[11px] uppercase tracking-widest text-white/30">{exp.period}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
