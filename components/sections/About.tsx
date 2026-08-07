"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import SplitText from "@/components/ui/SplitText";

function Counter({ from, to, duration = 2 }: { from: number; to: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(from);

  useEffect(() => {
    if (inView) {
      let startTimestamp: number;
      const step = (timestamp: number) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
        setCount(Math.floor(progress * (to - from) + from));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [inView, from, to, duration]);

  return <span ref={ref}>{count}</span>;
}

const stats = [
  { value: 2, label: "Internships" },
  { value: 4, label: "Projects Shipped" },
  { value: 6, label: "Certifications" },
  { value: 8.57, label: "CGPA / 10", isDecimal: true },
];

export default function About() {
  return (
    <section id="about" className="py-20 px-6 md:px-12 max-w-5xl mx-auto w-full">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="mb-12"
      >
        <span className="text-xs uppercase tracking-widest text-zinc-600 font-space mb-2 block">
          About
        </span>
        <h2 className="text-3xl font-semibold font-archivo text-white tracking-tight">
          <SplitText text="Who I Am" />
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-12 md:gap-8">
        {/* Left: narrative */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="md:col-span-3"
        >
          <div className="space-y-4 text-sm md:text-base font-space text-zinc-400 leading-relaxed">
            <p>
              Computer Science student at <span className="text-white">VIT Amaravati</span>, 
              building at the intersection of AI and full-stack engineering.
            </p>
            <p>
              From custom LLM memory buffers to ML inference pipelines, I care about systems 
              that actually work in production — not just demos that look good in a notebook.
            </p>
            <p>
              When I'm not coding, I'm curating visual inspiration on Cosmos
              or exploring the space between technology and aesthetics.
            </p>
          </div>
        </motion.div>

        {/* Right: stats grid */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="md:col-span-2 grid grid-cols-2 gap-3"
        >
          {stats.map((stat, i) => (
            <div
              key={i}
              className="p-4 rounded-lg bg-zinc-900 border border-zinc-800 flex flex-col items-center justify-center text-center hover:border-zinc-700 transition-colors"
            >
              <div className="text-2xl font-bold font-mono text-white mb-1">
                {stat.isDecimal ? stat.value : <Counter from={0} to={stat.value} />}
              </div>
              <div className="text-xs font-space text-zinc-500">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
