"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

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

export default function About() {
  return (
    <section id="about" className="py-24 px-6 md:px-12 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-8 items-center">
        
        {/* Left Identity */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <div className="font-mono text-sm text-text-secondary tracking-widest uppercase">
            VIT Amaravati \u00B7 CSE \u00B7 3rd Year
          </div>
          <h2 className="text-3xl font-semibold text-text-primary">
            CGPA: 8.57 <span className="text-text-muted">/ 10.0</span>
          </h2>
          <p className="text-lg text-text-secondary leading-relaxed max-w-md">
            I&apos;m a Computer Science student at VIT Amaravati building at the intersection of AI and full-stack engineering. From custom LLM memory buffers to ML inference pipelines, I care about systems that actually work in production.
          </p>
        </motion.div>

        {/* Right Stats */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="grid grid-cols-2 gap-4"
        >
          {[
            { value: 2, label: "Internships" },
            { value: 4, label: "Projects shipped" },
            { value: 3, label: "Certs" },
            { value: "AWS", label: "Cloud Certified", isText: true },
          ].map((stat, i) => (
            <div key={i} className="p-6 rounded-2xl border border-border bg-bg-card flex flex-col items-center justify-center text-center space-y-2 hover:border-border-hover transition-colors">
              <div className="text-4xl font-bold font-mono text-text-primary">
                {stat.isText ? stat.value : <Counter from={0} to={stat.value as number} />}
              </div>
              <div className="text-sm font-medium text-text-muted">{stat.label}</div>
            </div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
