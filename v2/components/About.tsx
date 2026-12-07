import { ABOUT } from "@/lib/content";
import Reveal from "@/components/Reveal";

export default function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="mx-auto grid min-h-[80svh] max-w-6xl content-center gap-12 px-4 py-32 md:grid-cols-[1fr_1.2fr] md:px-10"
    >
      <Reveal as="h2" className="font-serif text-[clamp(44px,6vw,88px)] italic leading-[0.95] text-fg">
        <span id="about-title">Yadhu Krishna</span>
      </Reveal>
      <dl className="divide-y divide-line border-y border-line">
        {ABOUT.facts.map(([k, v], i) => (
          <Reveal key={k} delay={150 + i * 90} className="grid grid-cols-[7.5rem_1fr] gap-4 py-4">
            <dt className="pt-1 font-mono text-[11px] uppercase tracking-[0.12em] text-mute">{k}</dt>
            <dd className="text-lg leading-snug text-dim">{v}</dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
