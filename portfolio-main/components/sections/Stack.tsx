"use client";

import { motion } from "framer-motion";
import { SKILLS } from "@/lib/data";
import SplitText from "@/components/ui/SplitText";

const categories = [
  { label: "AI / ML", key: "ai" as const },
  { label: "Frontend", key: "frontend" as const },
  { label: "Backend", key: "backend" as const },
  { label: "Languages", key: "languages" as const },
];

export default function Stack() {
  return (
    <section id="stack" className="py-20 px-6 md:px-12 max-w-5xl mx-auto w-full">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="mb-12"
      >
        <span className="text-xs uppercase tracking-widest text-zinc-600 font-space mb-2 block">
          Arsenal
        </span>
        <h2 className="text-3xl font-semibold font-archivo text-white tracking-tight">
          <SplitText text="Tech Stack" />
        </h2>
      </motion.div>

      <div className="flex flex-col gap-8">
        {categories.map(({ label, key }, catIdx) => (
          <motion.div
            key={key}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: catIdx * 0.07, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col md:flex-row md:items-center gap-3 md:gap-6"
          >
            <span className="text-xs uppercase tracking-widest text-zinc-600 font-space w-24 shrink-0">
              {label}
            </span>
            <div className="flex flex-wrap gap-2">
              {SKILLS[key].map((skill, i) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: catIdx * 0.05 + i * 0.03, duration: 0.3 }}
                  className="inline-flex items-center px-3 py-1.5 rounded-md text-sm font-space text-zinc-300 bg-zinc-900 border border-zinc-800 hover:border-zinc-600 hover:text-white transition-all duration-200 cursor-default"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
