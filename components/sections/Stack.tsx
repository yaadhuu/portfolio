"use client";

import { motion } from "framer-motion";
import TechTag from "@/components/ui/TechTag";
import { SKILLS } from "@/lib/data";

const categories = [
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend & Cloud" },
  { id: "languages", label: "Languages" },
  { id: "ai", label: "AI / ML" },
];

export default function Stack() {
  return (
    <section id="stack" className="py-24 px-6 md:px-12 max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        className="mb-16"
      >
        <h2 className="font-mono text-xl text-accent-secondary">&lt; Tech Stack /&gt;</h2>
      </motion.div>

      <div className="space-y-12">
        {categories.map((category, catIndex) => (
          <div key={category.id} className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-8 border-b border-border pb-12 last:border-0">
            <h3 className="text-text-muted font-medium">{category.label}</h3>
            <div className="md:col-span-3 flex flex-wrap gap-3">
              {SKILLS[category.id as keyof typeof SKILLS].map((skill, index) => (
                <motion.div
                  key={skill}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ delay: catIndex * 0.1 + index * 0.04 }}
                >
                  <TechTag name={skill} />
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
