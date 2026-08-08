"use client";

import { motion } from "framer-motion";
import SplitText from "@/components/ui/SplitText";

export default function SectionLabel({
  eyebrow,
  title,
  index,
  className = "",
}: {
  eyebrow: string;
  title: string;
  index?: string;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`mb-12 ${className}`}
    >
      <div className="mb-4 flex items-center gap-4">
        {index && (
          <span className="font-mono text-[10px] tracking-[0.2em] text-[var(--accent)]">
            {index}
          </span>
        )}
        <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-text-secondary">
          {eyebrow}
        </span>
        <span
          className="h-px flex-1"
          style={{
            background:
              "linear-gradient(to right, var(--border-hover), transparent)",
          }}
        />
      </div>

      <h2 className="font-satoshi text-3xl md:text-4xl font-semibold tracking-[-0.03em] text-text-primary">
        <SplitText text={title} />
      </h2>
    </motion.div>
  );
}
