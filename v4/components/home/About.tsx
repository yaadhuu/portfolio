import { person, experience, certifications } from "@/lib/site";
import SectionHead from "@/components/ui/SectionHead";

// WIREFRAME. Target (BLUEPRINT §5.06): portrait, short first-person bio, scroll-drawn timeline.
export default function About() {
  return (
    <section id="about" data-theme="#ffffff #111111 #002fa7" className="px-[2.5vw] py-[16vh]">
      <SectionHead index="04" label="Experience" title="So far" />
      <div className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-3">
          {/* Portrait slot: add an <img> here once the photo is supplied; no grey placeholder in the meantime. */}
          <p className="font-serif text-[22px] leading-snug">{person.bio}</p>
          <p className="mt-4 text-[12px] uppercase leading-relaxed tracking-[0.08em] text-mute">{person.education}</p>
        </div>
        <div className="md:col-span-9">
          <ol className="border-t border-ink/10">
            {experience.map((e) => (
              <li key={e.org} data-reveal className="grid gap-2 border-b border-ink/10 py-6 md:grid-cols-9">
                <span className="text-[12px] uppercase tracking-[0.08em] text-mute md:col-span-2">{e.when}</span>
                <div className="md:col-span-7">
                  <p className="font-serif text-[28px] leading-tight">{e.role} <span className="italic text-mute">at {e.org}</span></p>
                  {e.what && <p className="mt-2 max-w-[60ch] text-[14px] leading-relaxed text-ink/80">{e.what}</p>}
                </div>
              </li>
            ))}
          </ol>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-[12px] uppercase tracking-[0.08em] text-mute">
            {certifications.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
