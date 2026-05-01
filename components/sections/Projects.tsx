"use client";

import { useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { PROJECTS } from "@/lib/data";
import { ArrowUpRight, Github, ChevronLeft, ChevronRight } from "lucide-react";

/* ─────────── Accent color per card for visual variety ─────────── */
const ACCENTS = [
  { border: "rgba(147, 130, 255, 0.15)", glow: "rgba(147, 130, 255, 0.06)", tag: "text-violet-400" },
  { border: "rgba(99, 220, 190, 0.15)",  glow: "rgba(99, 220, 190, 0.06)",  tag: "text-emerald-400" },
  { border: "rgba(255, 170, 100, 0.15)", glow: "rgba(255, 170, 100, 0.06)", tag: "text-orange-300" },
  { border: "rgba(120, 180, 255, 0.15)", glow: "rgba(120, 180, 255, 0.06)", tag: "text-sky-400" },
];

/* ─────────── Individual Project Card ─────────── */
function ProjectCard({
  project,
  index,
}: {
  project: (typeof PROJECTS)[number];
  index: number;
}) {
  const accent = ACCENTS[index % ACCENTS.length];
  const [hovered, setHovered] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: index * 0.08, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="relative group flex-shrink-0 w-[85vw] md:w-[42vw] lg:w-[36vw] xl:w-[30vw] snap-center"
    >
      <div
        className="relative h-full rounded-2xl border overflow-hidden transition-all duration-500"
        style={{
          borderColor: hovered ? accent.border : "rgba(255,255,255,0.05)",
          background: `linear-gradient(135deg, rgba(20,20,22,0.9) 0%, rgba(12,12,14,0.95) 100%)`,
        }}
      >
        {/* Spotlight Glow */}
        <div
          className="pointer-events-none absolute -inset-px transition-opacity duration-500"
          style={{
            opacity: hovered ? 1 : 0,
            background: `radial-gradient(650px circle at ${mousePos.x}px ${mousePos.y}px, ${accent.glow}, transparent 50%)`,
          }}
        />

        <div className="relative z-10 p-8 md:p-10 flex flex-col h-full min-h-[480px]">
          {/* Header: Index + Tags */}
          <div className="flex items-start justify-between mb-10">
            <span className="font-mono text-[11px] text-white/20 tracking-widest">
              {String(index + 1).padStart(2, "0")} / {String(PROJECTS.length).padStart(2, "0")}
            </span>
            <div className="flex gap-2 flex-wrap justify-end max-w-[70%]">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className={`font-mono text-[10px] uppercase tracking-[0.15em] ${accent.tag} border border-white/[0.06] bg-white/[0.02] px-2.5 py-1 rounded-full`}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Body */}
          <div className="flex-1 flex flex-col justify-end">
            <p className="font-space text-[11px] uppercase tracking-[0.25em] text-white/30 mb-3">
              {project.subtitle}
            </p>
            <h3 className="font-syne text-4xl md:text-5xl font-bold text-white tracking-tight leading-[0.95] mb-5">
              {project.title}
            </h3>
            <p className="font-space text-white/40 text-[15px] leading-relaxed mb-8 max-w-md">
              {project.description}
            </p>

            {/* Footer: Tech Stack + Links */}
            <div className="pt-6 border-t border-white/[0.06]">
              <div className="flex items-center justify-between">
                <div className="flex gap-3 flex-wrap max-w-[65%]">
                  {project.stack.map((tech) => (
                    <span key={tech} className="font-space text-[13px] text-white/50 font-medium">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-white/30 transition-all duration-300"
                    >
                      <Github size={16} />
                    </a>
                  )}
                  {project.demo && project.demo !== "#" && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-white/30 hover:bg-white/5 transition-all duration-300"
                    >
                      <ArrowUpRight size={16} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ─────────── Bento Card for Mobile ─────────── */
function BentoCard({
  project,
  index,
  size,
}: {
  project: (typeof PROJECTS)[number];
  index: number;
  size: "large" | "small";
}) {
  const accent = ACCENTS[index % ACCENTS.length];

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: index * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={size === "large" ? "col-span-2" : "col-span-1"}
    >
      <div
        className="relative h-full rounded-2xl border overflow-hidden group"
        style={{
          borderColor: "rgba(255,255,255,0.05)",
          background: `linear-gradient(145deg, rgba(20,20,22,0.9), rgba(12,12,14,0.95))`,
        }}
      >
        <div className={`relative z-10 flex flex-col h-full ${size === "large" ? "p-7 min-h-[320px]" : "p-6 min-h-[260px]"}`}>
          {/* Tags */}
          <div className="flex gap-1.5 flex-wrap mb-6">
            {project.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className={`font-mono text-[9px] uppercase tracking-[0.12em] ${accent.tag} border border-white/[0.06] bg-white/[0.02] px-2 py-0.5 rounded-full`}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Content */}
          <div className="flex-1 flex flex-col justify-end">
            <h3
              className={`font-syne font-bold text-white tracking-tight leading-[0.95] mb-2 ${
                size === "large" ? "text-3xl" : "text-2xl"
              }`}
            >
              {project.title}
            </h3>
            <p className="font-space text-white/35 text-[13px] leading-relaxed mb-5 line-clamp-3">
              {project.description}
            </p>

            {/* Links */}
            <div className="flex gap-2">
              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white/40"
                >
                  <Github size={13} />
                </a>
              )}
              {project.demo && project.demo !== "#" && (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-white/40"
                >
                  <ArrowUpRight size={13} />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Gradient overlay on hover */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: `radial-gradient(circle at 50% 100%, ${accent.glow}, transparent 60%)`,
          }}
        />
      </div>
    </motion.div>
  );
}

/* ─────────── Main Projects Section ─────────── */
export default function Projects() {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 20);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 20);
  };

  const scrollBy = (direction: "left" | "right") => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const cardWidth = el.clientWidth * 0.38;
    el.scrollBy({ left: direction === "left" ? -cardWidth : cardWidth, behavior: "smooth" });
  };

  return (
    <section id="projects" className="py-32 overflow-hidden">
      {/* Section Header */}
      <div className="px-6 md:px-12 lg:px-20 max-w-[90rem] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-16 flex items-end justify-between"
        >
          <div>
            <span className="font-space text-[11px] uppercase tracking-[0.3em] text-white/30 mb-4 block">
              Featured Work
            </span>
            <h2 className="font-syne text-[clamp(3rem,8vw,7rem)] font-extrabold text-white tracking-[-0.03em] leading-[0.85]">
              Selected<br />
              <span className="text-white/15">Projects.</span>
            </h2>
          </div>

          {/* Desktop Navigation Arrows */}
          <div className="hidden md:flex gap-3 mb-4">
            <button
              onClick={() => scrollBy("left")}
              disabled={!canScrollLeft}
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-white/30 transition-all duration-300 disabled:opacity-20 disabled:cursor-not-allowed"
              aria-label="Scroll left"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={() => scrollBy("right")}
              disabled={!canScrollRight}
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/40 hover:text-white hover:border-white/30 transition-all duration-300 disabled:opacity-20 disabled:cursor-not-allowed"
              aria-label="Scroll right"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </motion.div>

        <div className="h-[1px] w-full bg-white/[0.06] mb-16" />
      </div>

      {/* ──── Desktop: Horizontal Scroll-Snap Carousel ──── */}
      <div className="hidden md:block">
        <div
          ref={scrollContainerRef}
          onScroll={checkScroll}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory no-scrollbar px-6 md:px-12 lg:px-20 pb-4"
          style={{ scrollPaddingLeft: "clamp(1.5rem, 5vw, 5rem)" }}
        >
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
          {/* Trailing spacer for last card to snap correctly */}
          <div className="flex-shrink-0 w-6 md:w-12 lg:w-20" aria-hidden />
        </div>

        {/* Scroll Progress Indicator */}
        <div className="px-6 md:px-12 lg:px-20 max-w-[90rem] mx-auto mt-10">
          <div className="h-[1px] w-full bg-white/[0.06] relative">
            <ScrollProgress containerRef={scrollContainerRef} />
          </div>
        </div>
      </div>

      {/* ──── Mobile: Bento Grid ──── */}
      <div className="md:hidden px-4">
        <div className="grid grid-cols-2 gap-3">
          {PROJECTS.map((project, index) => (
            <BentoCard
              key={project.id}
              project={project}
              index={index}
              size={index === 0 || index === 3 ? "large" : "small"}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────── Scroll Progress Bar ─────────── */
function ScrollProgress({ containerRef }: { containerRef: React.RefObject<HTMLDivElement | null> }) {
  const { scrollXProgress } = useScroll({ container: containerRef });
  const width = useTransform(scrollXProgress, [0, 1], ["0%", "100%"]);

  return (
    <motion.div
      className="absolute top-0 left-0 h-full bg-white/30"
      style={{ width }}
    />
  );
}
