"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function BlurText({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, filter: "blur(10px)", y: 10 }}
      whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
      className={cn(className)}
    >
      {text}
    </motion.div>
  );
}
