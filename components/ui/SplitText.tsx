"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function SplitText({ text, className }: { text: string; className?: string }) {
  const characters = text.split("");

  return (
    <span className={cn("inline-block", className)}>
      {characters.map((char, index) => (
        <motion.span
          key={index}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5, delay: index * 0.05, ease: "easeOut" }}
          className="inline-block"
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  );
}
