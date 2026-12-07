import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS, projectBySlug } from "@/lib/projects";
import { projectMedia } from "@/lib/media";
import ProjectArt from "@/components/ProjectArt";
import Parallax from "@/components/Parallax";
import Reveal from "@/components/Reveal";
import { Arrow, ExtLink, Eyebrow } from "@/components/ui";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => PROJECTS.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = projectBySlug((await params).slug);
  return p ? { title: `${p.title} — Yadhu Krishna`, description: p.line } : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const p = projectBySlug(slug);
  if (!p) notFound();
  const media = projectMedia(slug);
  const idx = PROJECTS.indexOf(p);
  const next = PROJECTS[(idx + 1) % PROJECTS.length];

  return (
    <main>
      <header className="relative flex min-h-[88svh] items-end overflow-hidden">
        <Parallax className="absolute inset-0">
          <ProjectArt kind={p.art} seed={p.slug} className="h-full w-full" />
        </Parallax>
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-bg via-bg/60 to-bg/30" />
        <div className="relative w-full px-4 pb-14 md:px-10">
          {p.honor && <p className="mb-6 font-mono text-[11px] uppercase tracking-[0.12em] text-accent">{p.honor}</p>}
          <h1 className="text-[clamp(64px,13vw,200px)] font-black leading-[0.84] tracking-[-0.045em] text-fg">{p.title}</h1>
          <p className="mt-5 font-serif text-[clamp(26px,3vw,44px)] italic leading-[1.05] text-accent">{p.line}</p>
          {p.links.length > 0 && (
            <div className="mt-6 flex gap-6">
              {p.links.map((l) => (
                <ExtLink key={l.href} href={l.href} className="text-fg">
                  {l.label}
                </ExtLink>
              ))}
            </div>
          )}
        </div>
      </header>

      <section className="grid gap-16 px-4 py-24 md:grid-cols-[1fr_1.4fr] md:px-10">
        <Reveal className="space-y-10">
          <div>
            <Eyebrow>Built with</Eyebrow>
            <ul className="mt-4 space-y-1 text-lg text-dim">
              {p.stack.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
          {p.note && (
            <div>
              <Eyebrow>Note</Eyebrow>
              <p className="mt-3 max-w-sm text-dim">{p.note}</p>
            </div>
          )}
        </Reveal>
        <div>
          <Reveal as="p" className="text-[clamp(22px,2.2vw,32px)] leading-snug tracking-[-0.01em] text-fg">
            {p.summary}
          </Reveal>
          <ol className="mt-12 border-t border-line">
            {p.facts.map((f, i) => (
              <Reveal as="li" key={f} delay={i * 70} className="grid grid-cols-[2.5rem_1fr] border-b border-line py-5 text-lg leading-relaxed text-dim">
                <span className="pt-1 font-mono text-[11px] text-mute">{String(i + 1).padStart(2, "0")}</span>
                <span>{f}</span>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section aria-label="Media" className="px-4 pb-24 md:px-10">
        {media.length > 0 ? (
          <div className="grid gap-4 md:grid-cols-2">
            {media.map((m, i) => (
              <Reveal key={m.src} delay={(i % 2) * 80} className={i === 0 ? "md:col-span-2" : ""}>
                <figure>
                  {m.kind === "video" ? (
                    <video src={m.src} controls playsInline preload="metadata" className="w-full bg-bg-2" aria-label={m.alt} />
                  ) : (
                    <img src={m.src} alt={m.alt} loading="lazy" decoding="async" className="w-full bg-bg-2" />
                  )}
                  <figcaption className="mt-2 font-mono text-[11px] uppercase tracking-[0.1em] text-mute">{m.alt}</figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal className="grid aspect-[16/7] place-items-center border border-dashed border-line">
            <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-mute">Screens and demo coming soon</p>
          </Reveal>
        )}
      </section>

      <Link href={`/projects/${next.slug}`} className="group block border-t border-line px-4 py-16 md:px-10">
        <Eyebrow>Next</Eyebrow>
        <span className="mt-3 flex items-center justify-between gap-6">
          <span className="text-[clamp(40px,7vw,104px)] font-light leading-none tracking-[-0.04em] text-fg transition-colors group-hover:text-accent">
            {next.title}
          </span>
          <Arrow className="h-8 w-8 text-dim" />
        </span>
      </Link>
    </main>
  );
}
