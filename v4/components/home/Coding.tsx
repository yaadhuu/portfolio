import { coding } from "@/lib/site";
import SectionHead from "@/components/ui/SectionHead";

// WIREFRAME. Target (BLUEPRINT §5.03c): numbers flip in like a split-flap board on scroll-in.
export default function Coding() {
  return (
    <section id="coding" data-theme="#0d0a08 #f6f1ea #ff8a3d" className="px-[2.5vw] py-[16vh]">
      <SectionHead index="05" label="Practice" title="Practice, in public" />
      <ul className="border-t border-ink/10">
        {coding.map((c) => (
          <li key={c.platform} data-reveal className="grid items-baseline gap-4 border-b border-ink/10 py-8 md:grid-cols-12">
            <a href={c.href} target="_blank" rel="noreferrer" className="font-serif text-[clamp(32px,3vw,48px)] leading-none hover:text-accent md:col-span-4">
              {c.platform} <span className="text-[12px] uppercase tracking-[0.08em] text-mute">@{c.handle} ↗</span>
            </a>
            <div className="flex flex-wrap gap-10 md:col-span-8">
              {c.stats.length ? c.stats.map((s) => (
                <p key={s.label}><span data-count className="block font-serif text-[clamp(40px,4vw,64px)] leading-none text-accent">{s.value}</span>
                  <span className="text-[12px] uppercase tracking-[0.08em] text-mute">{s.label}</span></p>
              )) : <p className="max-w-[44ch] text-[14px] leading-relaxed text-ink/75">Every project on this page, with the code behind it.</p>}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
