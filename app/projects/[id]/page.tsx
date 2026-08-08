import { notFound } from "next/navigation";
import Link from "next/link";
import { PROJECTS } from "@/lib/data";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import NoiseOverlay from "@/components/ui/NoiseOverlay";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    id: project.id,
  }));
}

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const project = PROJECTS.find((p) => p.id === id);

  if (!project) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white selection:bg-blue-500/20 selection:text-white relative pb-32">
      <NoiseOverlay />
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 p-6 md:p-12 mix-blend-difference">
        <Link 
          href="/" 
          className="inline-flex items-center gap-2 font-space text-[11px] uppercase tracking-[0.2em] text-white/60 hover:text-white transition-colors group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          Back to Index
        </Link>
      </nav>

      {/* Hero Section */}
      <section className="pt-40 px-6 md:px-12 lg:px-20 max-w-5xl mx-auto w-full">
        <div className="flex flex-col gap-6 mb-16 md:mb-24">
          <div className="flex items-center gap-4 text-white/50 font-mono text-[11px] uppercase tracking-widest">
            <span>{project.year}</span>
            <div className="w-1 h-1 bg-white/30 rounded-full" />
            <span>{project.role}</span>
          </div>
          <h1 className="font-satoshi text-4xl md:text-5xl font-bold text-white tracking-tight leading-tight">
            {project.title}
          </h1>
          <p className="font-space text-white/60 text-lg md:text-xl max-w-2xl leading-relaxed">
            {project.subtitle}
          </p>
        </div>

        {/* Feature Image / Video Placeholder */}
        <div className="w-full aspect-[16/9] md:aspect-[21/9] bg-white/[0.03] border border-white/10 rounded-2xl mb-24 overflow-hidden relative group">
          <div className="absolute inset-0 bg-[linear-gradient(145deg,rgba(20,20,22,0.9),rgba(12,12,14,0.95))]" />
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="font-mono text-white/20 text-xs tracking-widest uppercase">Visual Asset Pending</span>
          </div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-24">
          {/* Main Content */}
          <div className="md:col-span-8 flex flex-col gap-12">
            <div>
              <span className="font-space text-[11px] uppercase tracking-[0.3em] text-white/30 mb-6 block">
                Overview
              </span>
              <p className="font-space text-base md:text-lg text-zinc-400 leading-relaxed">
                {project.longDescription}
              </p>
            </div>

            <div>
              <span className="font-space text-[11px] uppercase tracking-[0.3em] text-white/30 mb-6 block">
                Key Architecture
              </span>
              <ul className="flex flex-col gap-4">
                {project.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-4 font-space text-white/60">
                    <span className="text-white/30 mt-1">—</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Meta Sidebar */}
          <div className="md:col-span-4 flex flex-col gap-12">
            <div>
              <span className="font-space text-[11px] uppercase tracking-[0.3em] text-white/30 mb-4 block">
                Technology Stack
              </span>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[10px] uppercase tracking-[0.15em] text-white/70 border border-white/[0.06] bg-white/[0.02] px-3 py-1.5 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <span className="font-space text-[11px] uppercase tracking-[0.3em] text-white/30 mb-4 block">
                Links
              </span>
              <div className="flex flex-col gap-3">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 font-space text-sm text-white/60 hover:text-white transition-colors group"
                  >
                    <Github size={16} />
                    <span>Source Repository</span>
                    <ArrowUpRight size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </a>
                )}
                {project.demo && project.demo !== "#" && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 font-space text-sm text-white/60 hover:text-white transition-colors group"
                  >
                    <ArrowUpRight size={16} />
                    <span>Live Deployment</span>
                    <ArrowUpRight size={14} className="opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
