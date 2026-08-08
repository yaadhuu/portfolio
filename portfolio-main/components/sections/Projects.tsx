"use client";

import { useRef, MouseEvent } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { PROJECTS } from "@/lib/data";
import { ArrowUpRight, Github } from "lucide-react";
import SplitText from "@/components/ui/SplitText";

function CardSpotlight({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    ref.current.style.setProperty("--mouse-x", `${x}%`);
    ref.current.style.setProperty("--mouse-y", `${y}%`);
  };

  return (
    <div ref={ref} className="card-spotlight" onMouseMove={handleMouseMove}>
      {children}
    </div>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: (typeof PROJECTS)[number];
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: index * 0.08, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="relative"
    >
      <CardSpotlight>
        <div className="relative h-full rounded-xl border border-zinc-800 bg-zinc-900/60 backdrop-blur p-6 transition-all duration-200 hover:border-zinc-600 hover:shadow-[0_0_30px_rgba(37,99,235,0.07)] flex flex-col justify-between min-h-[300px]">
          {/* Card Link overlay */}
          <Link href={`/projects/${project.id}`} className="absolute inset-0 z-0 rounded-xl" />

          {/* Card Contents (wrapped with pointer-events-none so click goes through to overlay Link) */}
          <div className="relative z-10 pointer-events-none flex-1 flex flex-col">
            {/* Top: index + tags */}
            <div className="flex items-start justify-between mb-5">
              <span className="font-mono text-[10px] text-zinc-700 tracking-widest">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="flex gap-1.5 flex-wrap justify-end">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-space text-zinc-500 bg-zinc-800 border border-zinc-700/50 px-2 py-0.5 rounded"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Title + subtitle */}
            <h3 className="text-lg font-semibold font-archivo text-white tracking-tight mb-1 leading-tight">
              {project.title}
            </h3>
            <p className="text-xs font-space text-zinc-500 mb-3">{project.subtitle}</p>

            {/* Description */}
            <p className="text-sm font-space text-zinc-400 leading-relaxed mb-5 line-clamp-3">
              {project.description}
            </p>

            {/* Stack */}
            <div className="flex flex-wrap gap-1.5 mb-5 mt-auto">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="text-xs font-mono text-zinc-500 bg-zinc-800/60 px-2 py-0.5 rounded"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Links Footer (relative z-10 pointer-events-auto to capture direct link clicks) */}
          <div className="relative z-10 flex items-center gap-3 pt-4 border-t border-zinc-800 pointer-events-auto">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-space text-zinc-500 hover:text-white transition-colors"
              >
                <Github size={13} />
                <span>Source</span>
              </a>
            )}
            {project.demo && project.demo !== "#" && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs font-space text-zinc-500 hover:text-white transition-colors"
              >
                <ArrowUpRight size={13} />
                <span>Live</span>
              </a>
            )}
            <span className="ml-auto flex items-center gap-1 text-xs font-space text-zinc-600 pointer-events-none">
              View details <ArrowUpRight size={11} />
            </span>
          </div>
        </div>
      </CardSpotlight>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-6 md:px-12 max-w-5xl mx-auto w-full">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="mb-12"
      >
        <span className="text-xs uppercase tracking-widest text-zinc-600 font-space mb-2 block">
          Work
        </span>
        <h2 className="text-3xl font-semibold font-archivo text-white tracking-tight">
          <SplitText text="Projects" />
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-4">
        {PROJECTS.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}
