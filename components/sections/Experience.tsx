"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { EXPERIENCE } from "@/lib/data";
import SplitText from "@/components/ui/SplitText";

export default function Experience() {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(0);

  return (
    <section id="experience" className="py-20 px-6 md:px-12 max-w-5xl mx-auto w-full">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="mb-12"
      >
        <span className="text-xs uppercase tracking-widest text-zinc-600 font-space mb-2 block">
          Journey
        </span>
        <h2 className="text-3xl font-semibold font-archivo text-white tracking-tight">
          <SplitText text="Experience" />
        </h2>
      </motion.div>

      <div className="flex flex-col border-t border-zinc-800/60">
        {EXPERIENCE.map((exp, index) => {
          const isExpanded = expandedIndex === index;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: index * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className={`border-b border-zinc-800/60 transition-colors duration-200 ${isExpanded ? "bg-white/[0.015]" : ""}`}
            >
              <button
                onClick={() => setExpandedIndex(isExpanded ? null : index)}
                className="w-full flex items-center justify-between py-5 px-4 text-left group"
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`w-0.5 h-8 rounded-full transition-all duration-300 ${
                      isExpanded ? "bg-blue-500" : "bg-zinc-700 group-hover:bg-zinc-500"
                    }`}
                  />
                  <div>
                    <h3 className="text-base font-medium font-archivo text-white leading-tight">
                      {exp.company}
                    </h3>
                    <p className="text-sm text-zinc-500 font-space mt-0.5">{exp.role}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-mono text-xs text-zinc-600 hidden md:block">
                    {exp.period}
                  </span>
                  <motion.div
                    animate={{ rotate: isExpanded ? 180 : 0 }}
                    transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    className="w-6 h-6 flex items-center justify-center text-zinc-600 group-hover:text-zinc-300 transition-colors"
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </motion.div>
                </div>
              </button>

              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="pb-5 pl-8 pr-4">
                      <span className="font-mono text-xs text-zinc-600 md:hidden block mb-3">
                        {exp.period}
                      </span>
                      <ul className="space-y-3">
                        {exp.bullets.map((bullet, i) => (
                          <li key={i} className="flex items-start gap-3 text-sm text-zinc-400 font-space leading-relaxed">
                            <span className="text-zinc-700 mt-[3px] shrink-0">—</span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
