import Link from "next/link";
import type { Project } from "@/lib/projects";

export default function NextProject({ project }: { project: Project }) {
  return (
    <Link href={`/work/${project.slug}`} className="group block border-t border-ink/15 px-[2.5vw] py-[12vh]">
      <span className="text-[12px] uppercase tracking-[0.12em] text-mute">Next piece</span>
      <span className="mt-4 block font-serif text-[clamp(56px,10vw,180px)] leading-[0.9] transition-[font-style] group-hover:italic">
        {project.title} →
      </span>
    </Link>
  );
}
