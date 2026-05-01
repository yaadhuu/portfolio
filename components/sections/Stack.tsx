"use client";

import { motion } from "framer-motion";
import { SKILLS } from "@/lib/data";

export default function Stack() {
  const allSkills = [...SKILLS.frontend, ...SKILLS.backend, ...SKILLS.languages, ...SKILLS.ai];

  return (
    <section id="stack" className="py-24 px-6 md:px-12 lg:px-20 max-w-5xl mx-auto w-full">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="mb-16"
      >
        <span className="font-space text-[11px] uppercase tracking-[0.3em] text-white/30 mb-4 block">
          Arsenal
        </span>
        <h2 className="font-syne text-[clamp(2.5rem,6vw,5rem)] font-extrabold text-white tracking-[-0.03em] leading-[0.85]">
          Stack.
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-3xl"
      >
        <p className="font-space text-base md:text-lg leading-loose text-white/40">
          {allSkills.map((skill, index) => (
            <span key={skill}>
              <span className="text-white hover:text-white/80 transition-colors cursor-default">{skill}</span>
              {index !== allSkills.length - 1 && <span className="mx-3 text-white/20">•</span>}
            </span>
          ))}
        </p>
      </motion.div>
    </section>
  );
}
