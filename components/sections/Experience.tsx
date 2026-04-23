"use client";

import { motion } from "framer-motion";
import { EXPERIENCE } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience" className="py-24 px-6 md:px-12 max-w-4xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        className="mb-16"
      >
        <h2 className="text-3xl font-semibold text-text-primary">Experience</h2>
      </motion.div>

      <div className="relative border-l border-border ml-3 md:ml-0">
        {EXPERIENCE.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: index * 0.1 }}
            className="mb-12 ml-8 relative last:mb-0"
          >
            {/* Timeline Dot */}
            <div className="absolute -left-[41px] top-1.5 h-4 w-4 rounded-full bg-bg-primary border-2 border-accent-secondary" />
            
            <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-4">
              <h3 className="text-xl font-bold text-text-primary">{exp.company}</h3>
              <span className="hidden md:block text-border-hover">\u2022</span>
              <h4 className="text-lg text-text-secondary">{exp.role}</h4>
              <span className="md:ml-auto font-mono text-sm text-text-muted">{exp.period}</span>
            </div>
            
            <ul className="space-y-3">
              {exp.bullets.map((bullet, i) => (
                <li key={i} className="flex items-start text-text-secondary leading-relaxed">
                  <span className="mr-3 text-accent-secondary mt-1">\u2192</span>
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
