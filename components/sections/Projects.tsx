"use client";

import { motion } from "framer-motion";
import SpotlightCard from "@/components/ui/SpotlightCard";
import { PROJECTS } from "@/lib/data";
import { ArrowUpRight } from "lucide-react";

export default function Projects() {
  return (
    <section id="projects" className="py-32 px-6 md:px-12 max-w-[90rem] mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="mb-24"
      >
        <h2 className="text-[clamp(3rem,8vw,6rem)] font-sans font-extrabold text-white tracking-tighter leading-none mb-4">
          Selected<br />
          <span className="text-zinc-600">Works.</span>
        </h2>
        <div className="h-[1px] w-full bg-white/10 mt-12" />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {PROJECTS.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: index * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="group"
          >
            <SpotlightCard className="h-full min-h-[400px] p-10 flex flex-col backdrop-blur-xl bg-white/[0.02] border-white/[0.05] hover:border-white/20 transition-all duration-500 rounded-3xl">
              <div className="flex justify-between items-start mb-12">
                <div className="flex gap-2 flex-wrap max-w-[80%]">
                  {project.tags.map((tag) => (
                    <span key={tag} className="font-mono text-[10px] uppercase tracking-widest text-zinc-400 border border-white/10 bg-white/5 px-3 py-1.5 rounded-full backdrop-blur-md">
                      {tag}
                    </span>
                  ))}
                </div>
                {project.demo && project.demo !== "#" && (
                  <a href={project.demo} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white group-hover:bg-white group-hover:text-black transition-all duration-300">
                    <ArrowUpRight size={20} className="group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
                  </a>
                )}
              </div>
              
              <div className="mt-auto">
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-3 tracking-tight">{project.title}</h3>
                <p className="text-zinc-400 font-medium mb-6 text-sm uppercase tracking-widest">{project.subtitle}</p>
                
                <p className="text-zinc-500 leading-relaxed mb-8 text-lg max-w-xl">
                  {project.description}
                </p>
                
                <div className="flex items-center justify-between pt-6 border-t border-white/10">
                  <div className="flex gap-4 flex-wrap max-w-[70%]">
                    {project.stack.map((tech) => (
                      <span key={tech} className="font-sans text-sm text-zinc-300 font-medium">
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-zinc-400 hover:text-white transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-white after:origin-right after:scale-x-0 hover:after:scale-x-100 hover:after:origin-left after:transition-transform after:duration-300">
                      <span className="font-mono text-sm tracking-wide">GitHub</span>
                    </a>
                  )}
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
