"use client";

import { motion } from "framer-motion";
import { CERTS } from "@/lib/data";
import SplitText from "@/components/ui/SplitText";

// Duplicate array for seamless loop
const certs1 = [...CERTS, ...CERTS];
const certs2 = [...CERTS.slice().reverse(), ...CERTS.slice().reverse()];

export default function Certifications() {
  return (
    <section id="certifications" className="py-20 max-w-5xl mx-auto w-full overflow-hidden">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="mb-10 px-6 md:px-12"
      >
        <span className="text-xs uppercase tracking-widest text-zinc-600 font-space mb-2 block">
          Accreditation
        </span>
        <h2 className="text-3xl font-semibold font-archivo text-white tracking-tight">
          <SplitText text="Certifications" />
        </h2>
      </motion.div>

      {/* Row 1 — scrolls left */}
      <div className="relative w-full overflow-hidden py-2">
        <div className="flex gap-4 w-max animate-marquee-left">
          {certs1.map((cert, i) => (
            <CertPill key={i} cert={cert} />
          ))}
        </div>
        {/* Edge fade */}
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#0a0a0a] to-transparent pointer-events-none z-10" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#0a0a0a] to-transparent pointer-events-none z-10" />
      </div>

      {/* Row 2 — scrolls right */}
      <div className="relative w-full overflow-hidden py-2 mt-2">
        <div className="flex gap-4 w-max animate-marquee-right">
          {certs2.map((cert, i) => (
            <CertPill key={i} cert={cert} />
          ))}
        </div>
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#0a0a0a] to-transparent pointer-events-none z-10" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#0a0a0a] to-transparent pointer-events-none z-10" />
      </div>
    </section>
  );
}

function CertPill({ cert }: { cert: typeof CERTS[number] }) {
  return (
    <div className="flex items-center gap-3 px-4 py-2.5 rounded-lg bg-zinc-900 border border-zinc-800 shrink-0">
      <span className="w-1.5 h-1.5 rounded-full bg-blue-500/60 shrink-0" />
      <span className="text-sm font-space text-zinc-300 whitespace-nowrap">{cert.name}</span>
      <span className="text-xs font-mono text-zinc-600 whitespace-nowrap hidden md:block">· {cert.issuer}</span>
      <span className="text-xs font-mono text-zinc-700 whitespace-nowrap">· {cert.date}</span>
    </div>
  );
}
