"use client";

import { motion } from "framer-motion";
import TiltCard from "@/components/ui/TiltCard";
import { CERTS } from "@/lib/data";

export default function Certifications() {
  return (
    <section id="certifications" className="py-24 px-6 md:px-12 max-w-6xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        className="mb-16"
      >
        <h2 className="text-3xl font-semibold text-text-primary">Credentials</h2>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {CERTS.map((cert, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ delay: index * 0.05 }}
          >
            <TiltCard className="h-full p-6 flex flex-col justify-between rounded-xl border border-border bg-bg-card hover:border-border-hover transition-colors">
              <div className="mb-8">
                <div className="w-10 h-10 rounded bg-bg-secondary flex items-center justify-center mb-4 border border-border">
                  <span className="font-mono text-accent-primary text-xs font-bold">
                    {cert.issuer.substring(0, 1)}
                  </span>
                </div>
                <h3 className="font-mono text-sm leading-relaxed text-text-primary mb-2">
                  {cert.name}
                </h3>
              </div>
              <div className="text-xs text-text-muted uppercase tracking-wider font-semibold">
                {cert.issuer}
              </div>
            </TiltCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
