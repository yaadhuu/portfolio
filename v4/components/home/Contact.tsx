import { person, links } from "@/lib/site";
import Touch from "@/components/ui/Touch";

// Footer: availability, the email, then the touch from the Creation of Adam writing "Engineering is Art."
export default function Contact() {
  return (
    <footer id="contact" data-theme="#ffffff #111111 #002fa7" className="overflow-x-clip px-[2.5vw] pb-8 pt-[16vh]">
      <hr className="border-ink/15" />
      <p className="mt-[10vh] text-[12px] uppercase tracking-[0.12em] text-mute">Contact</p>
      <p data-reveal className="mt-6 max-w-[20ch] font-serif text-[clamp(36px,4.4vw,72px)] leading-[0.95]">
        I’m looking for a full-time role in <span className="italic text-accent">machine learning or software engineering</span> starting in 2027.
      </p>
      <a href={`mailto:${person.email}`} data-verb="Say hi" className="mt-8 inline-flex min-h-11 items-center text-[14px] hover:text-accent">{person.email} →</a>

      <Touch />

      <div className="mt-[6vh] flex flex-wrap items-center justify-between gap-6 text-[12px] uppercase tracking-[0.08em]">
        <ul className="flex flex-wrap gap-1">
          {links.map((l) => (
            <li key={l.label}><a href={l.href} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center px-2 hover:text-accent">{l.label} ↗</a></li>
          ))}
        </ul>
        <span className="text-mute">{person.display} · {person.location} · © 2026</span>
      </div>
    </footer>
  );
}
