import type { Metadata } from "next";
import { ABOUT, ME_NOTE } from "@/lib/content";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = { title: "Me — Yadhu Krishna" };

export default function MePage() {
  return (
    <main className="grid min-h-[100svh] md:grid-cols-2">
      <div className="relative h-[70svh] overflow-hidden md:sticky md:top-0 md:h-[100svh]">
        <img src="/frames/m/f_000.webp" alt="Portrait of Yadhu Krishna" className="h-full w-full object-cover object-top" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-bg/40 md:bg-gradient-to-r md:from-transparent md:via-transparent md:to-bg" />
      </div>
      <div className="flex flex-col justify-center px-4 pb-32 pt-12 md:px-14 md:pt-40">
        <h1 className="font-serif text-[clamp(56px,8vw,120px)] italic leading-[0.9] text-fg">Yadhu</h1>
        {ME_NOTE.length > 0 ? (
          <div className="mt-10 max-w-xl space-y-5 text-xl leading-relaxed text-dim">
            {ME_NOTE.map((line, i) => (
              <Reveal as="p" key={i} delay={i * 80}>
                {line}
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="mt-10 max-w-md text-xl leading-relaxed text-dim">A longer note, in my own words, is on its way.</p>
        )}
        <dl className="mt-14 max-w-xl divide-y divide-line border-y border-line">
          {ABOUT.facts.map(([k, v], i) => (
            <Reveal key={k} delay={i * 70} className="grid grid-cols-[7.5rem_1fr] gap-4 py-4">
              <dt className="pt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-mute">{k}</dt>
              <dd className="text-dim">{v}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </main>
  );
}
