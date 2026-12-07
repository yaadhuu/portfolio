import type { Metadata } from "next";
import { pageBy } from "@/lib/nav";
import Link from "next/link";
import { PROJECTS } from "@/lib/projects";
import ProjectArt from "@/components/ProjectArt";
import Reveal from "@/components/Reveal";
import { Arrow, PageHead } from "@/components/ui";

export const metadata: Metadata = { title: "Work — Yadhu Krishna" };

export default function WorkPage() {
  return (
    <main>
      <PageHead miller={pageBy("/work").miller} title="Work" line="Things I built, with the numbers as they are." />
      <ul className="border-t border-line px-4 pb-32 md:px-10">
        {PROJECTS.map((p, i) => (
          <Reveal as="li" key={p.slug} delay={i * 40} className="border-b border-line">
            <Link
              href={`/projects/${p.slug}`}
              className="group relative grid min-h-[44px] gap-2 py-7 md:grid-cols-[1.1fr_1.4fr_auto] md:items-center md:gap-10"
            >
              <span className="text-[clamp(32px,4.5vw,64px)] font-medium leading-none tracking-[-0.035em] text-fg transition-colors duration-300 group-hover:text-accent">
                {p.title}
              </span>
              <span className="flex flex-col gap-2">
                <span className="font-serif text-xl italic text-dim">{p.line}</span>
                <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-mute">{p.stack.slice(0, 4).join(" · ")}</span>
              </span>
              <span className="hidden items-center gap-4 md:flex">
                {/* preview reveals on hover, desktop only */}
                <span className="block h-20 w-28 overflow-hidden opacity-0 transition-[opacity,transform] duration-500 ease-out [transform:scale(.92)] group-hover:opacity-100 group-hover:[transform:none]">
                  <ProjectArt kind={p.art} seed={p.slug} className="h-full w-full" />
                </span>
                <Arrow className="text-dim" />
              </span>
            </Link>
          </Reveal>
        ))}
      </ul>
    </main>
  );
}
