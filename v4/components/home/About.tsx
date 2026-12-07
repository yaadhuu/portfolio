import { person, experience, interests, music } from "@/lib/site";
import SectionHead from "@/components/ui/SectionHead";

// Experience: who I am in two lines, then roles on a timeline rail.
export default function About() {
  return (
    <section id="about" data-theme="#ffffff #111111 #002fa7" className="px-[2.5vw] py-[16vh]">
      <SectionHead index="06" label="Experience" title="Where I have worked" />
      <div className="grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="font-serif text-[clamp(24px,2vw,30px)] leading-snug">{person.bio}</p>
          <p className="mt-6 text-[12px] uppercase leading-relaxed tracking-[0.08em] text-mute">{person.education}</p>

          <h3 className="mt-12 text-[12px] uppercase tracking-[0.12em] text-mute">Focus</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {interests.map((i) => <li key={i} className="border border-ink/10 px-3 py-1.5 text-[13px]">{i}</li>)}
          </ul>

          <h3 className="mt-12 text-[12px] uppercase tracking-[0.12em] text-mute">Off the clock</h3>
          <p className="mt-4 flex gap-4 text-[15px] leading-relaxed text-ink/80">
            <svg viewBox="0 0 24 24" width="28" height="28" className="mt-1 shrink-0 text-accent" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
              <path d="M14.5 3.5l6 6M17.5 6.5l-6.8 6.8M9 11.5c-2-.6-4.2.2-5 2.3-.9 2.4.4 5 2.6 5.9 2.3.9 4.8-.2 5.6-2.6.6-1.8 0-3.7-1.5-4.8" /><circle cx="8.2" cy="15.6" r="1.2" />
            </svg>
            {music}
          </p>
        </div>

        <ol className="timeline relative lg:col-span-7 lg:col-start-6">
          {experience.map((e) => (
            <li key={e.org} data-reveal className="relative grid gap-2 pb-12 pl-8 md:grid-cols-[10rem_1fr] md:gap-8">
              <i className="absolute left-0 top-2 h-2.5 w-2.5 -translate-x-[4.5px] rounded-full border border-accent bg-paper" aria-hidden="true" />
              <span className="text-[12px] uppercase tracking-[0.08em] text-mute">{e.when}</span>
              <div>
                <p className="font-serif text-[clamp(24px,2vw,30px)] leading-tight">{e.role}</p>
                <p className="mt-1 text-[12px] uppercase tracking-[0.08em] text-accent">{e.org} · {e.where}</p>
                {e.what && <p className="mt-3 max-w-[62ch] text-[15px] leading-relaxed text-ink/75">{e.what}</p>}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
