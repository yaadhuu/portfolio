import Link from "next/link";
import { featured } from "@/lib/projects";
import ProjectArt from "@/components/ProjectArt";
import Parallax from "@/components/Parallax";
import Reveal from "@/components/Reveal";
import { Arrow, ExtLink } from "@/components/ui";

export default function Featured() {
  return (
    <div aria-label="Selected work" role="region">
      {featured.map((p, i) => {
        const right = i % 2 === 1;
        return (
          <section key={p.slug} aria-labelledby={`f-${p.slug}`} className="relative flex min-h-[115svh] items-end overflow-hidden">
            <Parallax className="absolute inset-0">
              <ProjectArt kind={p.art} seed={p.slug} className="h-full w-full" />
            </Parallax>
            {/* darken only under the text, so the art stays visible on the far side */}
            <div
              aria-hidden
              className={`absolute inset-0 from-bg/90 via-bg/40 to-transparent ${right ? "md:bg-gradient-to-l" : "md:bg-gradient-to-r"} bg-gradient-to-t`}
            />
            <div aria-hidden className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-bg to-transparent" />
            <div aria-hidden className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-bg to-transparent" />

            <div className={`relative w-full px-4 pb-[12svh] md:px-10 ${right ? "md:text-right" : ""}`}>
              <div className={`max-w-3xl ${right ? "md:ml-auto" : ""}`}>
                {p.honor && (
                  <Reveal as="p" className="mb-6 font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
                    {p.honor}
                  </Reveal>
                )}
                <Reveal as="h2" delay={60}>
                  <span id={`f-${p.slug}`} className="block text-[clamp(56px,11vw,168px)] font-black leading-[0.86] tracking-[-0.045em] text-fg">
                    {p.title}
                  </span>
                </Reveal>
                <Reveal as="p" delay={140} className="mt-4 font-serif text-[clamp(26px,3vw,44px)] italic leading-[1.05] text-accent">
                  {p.line}
                </Reveal>
                <Reveal as="p" delay={220} className={`mt-6 max-w-xl text-lg leading-relaxed text-dim ${right ? "md:ml-auto" : ""}`}>
                  {p.summary}
                </Reveal>
                <Reveal delay={300} className={`mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 ${right ? "md:justify-end" : ""}`}>
                  <Link href={`/projects/${p.slug}`} className="group inline-flex min-h-[44px] items-center gap-3 text-fg">
                    <span className="border-b border-accent pb-0.5">Case study</span>
                    <Arrow />
                  </Link>
                  {p.links.map((l) => (
                    <ExtLink key={l.href} href={l.href}>
                      {l.label}
                    </ExtLink>
                  ))}
                </Reveal>
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
