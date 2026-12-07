import type {Metadata} from "next";
import {ViewTransition} from "react";
import Link from "next/link";
import {notFound} from "next/navigation";
import {mediaSlot} from "@/lib/lab-media";
import {Photo} from "@/components/lab/photo";
import {HomeShell} from "@/components/home/shell";
import {Counter} from "@/components/home/counter";
import {projects, bySlug} from "@/lib/work";
import "@/components/proof/design.css";
import "../../home.css";
import "../work.css";

// Every page is prerendered from generateStaticParams and the whole page depends on the slug,
// so navigation waits for the page rather than streaming a shell (the motion mounts once on full content).
export const instant = false;

export function generateStaticParams() {
  return projects.map(p => ({slug: p.slug}));
}

export async function generateMetadata({params}: {params: Promise<{slug: string}>}): Promise<Metadata> {
  const p = bySlug((await params).slug);
  return p ? {title: `${p.title} · Yadhu Krishna`, description: p.line} : {};
}

export default async function WorkPage({params}: {params: Promise<{slug: string}>}) {
  const p = bySlug((await params).slug);
  if (!p) notFound();
  const i = projects.indexOf(p), next = projects[(i + 1) % projects.length];
  const num = String(i + 1).padStart(2, "0");
  const cover = mediaSlot(`${p.slug}/cover.jpg`), shot = mediaSlot(`${p.slug}/shot-01.png`);
  const chapterList = [`${num} / ${p.title}`, "Details", "Next"];
  return <HomeShell scene="work" chapterList={chapterList} style={{"--ink-c": p.ink, "--ink-t": p.inkText, "--line": p.ink === "#121212" ? "#eeece6" : p.ink} as React.CSSProperties}>
    <article className="wp" aria-labelledby="wp-title">
      <header className="wp-head" data-chapter="0">
        <Link href="/#work" className="wp-back">← All work</Link>
        <small className="wp-index">{num} / 06 · Case study</small>
        <ViewTransition name={`title-${p.slug}`} share="morph" default="none"><h1 id="wp-title" className="wp-title">{p.title}</h1></ViewTransition>
        <p className="wp-line">{p.line}</p>
      </header>
      <ViewTransition name={`cover-${p.slug}`} share="morph" default="none"><figure className="wp-figure">
        <div className="wp-cover gpu" data-gpu="frame" data-colour="1" data-pixel="1"><Photo asset={cover} priority alt={`${p.title}: ${p.label}, temporary image`}/></div>
        <figcaption><small>{p.label}{cover.temporary ? " · temporary image" : ""}</small></figcaption>
      </figure></ViewTransition>
      <div className="wp-body" data-chapter="1">
        <aside className="wp-aside">
          <dl>
            <div><dt>Team</dt><dd>{p.team}</dd></div>
            <div><dt>Stack</dt><dd><ul className="wp-stack">{p.stack.map(s => <li key={s}>{s}</li>)}</ul></dd></div>
            {p.links.length > 0 && <div><dt>Links</dt><dd><ul>{p.links.map(([l, h]) => <li key={h}><a href={h} target="_blank" rel="noopener noreferrer">{l} ↗</a></li>)}</ul></dd></div>}
            <div><dt>Limits</dt><dd><ul>{p.limits.map(l => <li key={l}>{l}</li>)}</ul></dd></div>
            {p.todo && <div className="wp-todo"><dt>TODO(owner)</dt><dd><ul>{p.todo.map(t => <li key={t}>{t}</li>)}</ul></dd></div>}
          </dl>
        </aside>
        <div className="wp-main">
          {p.stats.length > 0
            ? <footer className="ch-facts is-counted"><dl>{p.stats.map(([v, l]) => <div key={l}><dt><Counter value={v}/></dt><dd>{l}</dd></div>)}</dl></footer>
            : p.statNote && <p className="wp-statnote">{p.statNote}</p>}
          {p.sections.slice(0, 1).map(([h, ps]) => <section key={h} className="wp-section"><h2>{h}</h2>{ps.map(t => <p key={t}>{t}</p>)}</section>)}
          <figure className="wp-shot"><div className="wp-shot-frame"><Photo asset={shot} alt={`${p.title}: second image, temporary`}/></div><figcaption><small>{p.label}{shot.temporary ? " · temporary image" : ""}</small></figcaption></figure>
          {p.sections.slice(1).map(([h, ps]) => <section key={h} className="wp-section"><h2>{h}</h2>{ps.map(t => <p key={t}>{t}</p>)}</section>)}
        </div>
      </div>
      <Link href={`/work/${next.slug}`} className="wp-next" data-chapter="2" data-verb="NEXT">
        <small>Next project</small><ViewTransition name={`title-${next.slug}`} share="morph" default="none"><span className="wp-next-title">{next.title}</span></ViewTransition><i className="next-line" aria-hidden="true"/>
      </Link>
    </article>
  </HomeShell>;
}
