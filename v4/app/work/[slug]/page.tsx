import type { Metadata } from "next";
import Link from "next/link";
import { ViewTransition } from "react";
import { notFound } from "next/navigation";
import { projects, getProject, nextProject } from "@/lib/projects";
import ImpactStats from "@/components/casestudy/ImpactStats";
import NextProject from "@/components/casestudy/NextProject";
import Pipeline from "@/components/casestudy/Pipeline";
import ProjectArt from "@/components/art/ProjectArt";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProject((await params).slug);
  return p ? { title: `${p.title} — Yeadhu Krishna`, description: p.tagline } : {};
}

// Case-study template (BLUEPRINT §7). Media blocks arrive when the owner supplies screenshots.
export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug);
  if (!p) notFound();

  const meta = [
    ["Role", p.role],
    ["Team", p.team],
    ["Year", p.year],
    ["Stack", p.stack.join(", ")],
  ].filter(([, v]) => v) as [string, string][];

  return (
    <main>
      <nav className="flex justify-between px-[2.5vw] pt-5 text-[12px] uppercase tracking-[0.08em]">
        <Link href="/#work" className="inline-flex min-h-11 items-center hover:text-accent">← All work</Link>
        <span className="inline-flex min-h-11 items-center text-mute">{p.kind}</span>
      </nav>

      <header className="px-[2.5vw] pb-[8vh] pt-[14vh]">
        <ViewTransition name={`title-${p.slug}`} share="morph" default="none">
          <h1 className="font-serif text-[clamp(72px,14vw,260px)] leading-[0.85] tracking-[-0.01em]">{p.title}</h1>
        </ViewTransition>
        <p className="mt-6 font-serif text-[clamp(24px,2.6vw,40px)] italic text-mute">{p.tagline}</p>
        {p.status && <p className="mt-6 inline-flex items-center gap-2 border border-accent px-3 py-1.5 text-[12px] uppercase tracking-[0.08em] text-accent"><i className="h-1.5 w-1.5 animate-pulse rounded-full bg-accent" aria-hidden="true" />{p.status} · being built now</p>}
      </header>

      {/* Cover: the same artwork as the exhibition frame, so it morphs in. Real screenshots go below once supplied. */}
      <ViewTransition name={`cover-${p.slug}`} share="morph" default="none">
        <div className="mx-[2.5vw] aspect-[16/9]"><ProjectArt slug={p.slug} /></div>
      </ViewTransition>

      <div className="grid gap-12 px-[2.5vw] py-[12vh] md:grid-cols-12">
        <aside className="md:sticky md:top-8 md:col-span-3 md:self-start">
          <dl className="grid gap-5 text-[12px] uppercase leading-relaxed tracking-[0.08em]">
            {meta.map(([k, v]) => (
              <div key={k}><dt className="text-mute">{k}</dt><dd className="normal-case tracking-normal text-[14px]">{v}</dd></div>
            ))}
            <div className="flex gap-4">
              {p.links.live && <a href={p.links.live} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center hover:text-accent">Live ↗</a>}
              {p.links.code && <a href={p.links.code} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center hover:text-accent">Code ↗</a>}
            </div>
          </dl>
        </aside>

        <article className="grid gap-[10vh] md:col-span-8 md:col-start-5">
          <section>
            <h2 className="mb-4 text-[12px] uppercase tracking-[0.12em] text-mute">The problem</h2>
            <p className="font-serif text-[clamp(28px,3vw,44px)] leading-[1.1]">{p.problem}</p>
          </section>
          <section>
            <h2 className="mb-4 text-[12px] uppercase tracking-[0.12em] text-mute">What I built</h2>
            <ol className="grid gap-5">
              {p.built.map((b, i) => (
                <li key={i} className="grid grid-cols-[3ch_1fr] gap-4 text-[16px] leading-relaxed">
                  <span className="text-mute">{String(i + 1).padStart(2, "0")}</span>{b}
                </li>
              ))}
            </ol>
          </section>
          <section>
            <h2 className="mb-8 text-[12px] uppercase tracking-[0.12em] text-mute">How it works</h2>
            <Pipeline steps={p.pipeline} />
          </section>
          <section>
            <h2 className="mb-6 text-[12px] uppercase tracking-[0.12em] text-mute">{p.status ? "Targets and status" : "Results"}</h2>
            <ImpactStats metrics={p.results} />
            {p.honest && <p className="mt-8 max-w-[60ch] border-l-2 border-accent pl-4 text-[15px] leading-relaxed">{p.honest}</p>}
          </section>
        </article>
      </div>

      <NextProject project={nextProject(p.slug)} />
    </main>
  );
}
