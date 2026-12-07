import type { Metadata } from "next";
import Link from "next/link";
import { person, links, experience, certifications, skills } from "@/lib/site";
import { projects } from "@/lib/projects";
import PrintButton from "@/components/resume/PrintButton";

export const metadata: Metadata = {
  title: "Resume — Yeadhu Krishna",
  description: "Resume of Yeadhu Krishna: machine learning, LLM applications and software. Computer Science, VIT-AP, class of 2027.",
};

// Web resume from the same data as the site. No phone number, by design; email is the contact.
const featured = ["trueflood", "supportlens", "studymind-ai", "lyra", "bliss"];
const H = ({ children }: { children: React.ReactNode }) => (
  <h2 className="mb-5 border-b border-ink/15 pb-2 text-[12px] uppercase tracking-[0.12em] text-accent print:mb-2 print:pb-1">{children}</h2>
);

export default function Resume() {
  return (
    <main data-theme="#ffffff #111111 #002fa7" className="mx-auto max-w-[920px] px-6 pb-24 pt-6 print:max-w-none print:p-0 print:text-[11px]">
      <nav className="mb-14 flex items-center justify-between text-[12px] uppercase tracking-[0.08em] print:hidden">
        <Link href="/" className="inline-flex min-h-11 items-center hover:text-accent">← Portfolio</Link>
        <PrintButton />
      </nav>

      <header className="mb-12 print:mb-5">
        <h1 className="font-serif text-[clamp(48px,7vw,84px)] leading-none print:text-[34px]">{person.display}</h1>
        <p className="mt-3 font-serif text-[22px] italic text-accent print:text-[14px]">{person.statement}</p>
        <p className="mt-4 text-[13px] text-ink/70">
          {person.location} · <a href={`mailto:${person.email}`} className="hover:text-accent">{person.email}</a> · {links.filter((l) => l.label !== "Cosmos").map((l, i) => (
            <span key={l.label}>{i > 0 && " · "}<a href={l.href} className="hover:text-accent">{l.href.replace("https://", "").replace("www.", "")}</a></span>
          ))}
        </p>
      </header>

      <section className="mb-10 print:mb-4">
        <H>Education</H>
        <p className="flex flex-wrap justify-between gap-2"><span className="font-medium">VIT-AP University · B.Tech Computer Science and Engineering</span><span className="text-ink/60">2023 – 2027</span></p>
        <p className="text-ink/70">CGPA 8.45 / 10 · Amaravati, India</p>
      </section>

      <section className="mb-10 print:mb-4">
        <H>Experience</H>
        <ul className="grid gap-5 print:gap-2">
          {experience.map((e) => (
            <li key={e.org}>
              <p className="flex flex-wrap justify-between gap-2"><span className="font-medium">{e.role} · {e.org}</span><span className="text-ink/60">{e.when}</span></p>
              {e.what && <p className="mt-1 text-[14px] leading-relaxed text-ink/75 print:text-[11px]">{e.what}</p>}
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-10 print:mb-4">
        <H>Projects</H>
        <ul className="grid gap-5 print:gap-2">
          {featured.map((s) => projects.find((p) => p.slug === s)!).map((p) => (
            <li key={p.slug}>
              <p className="flex flex-wrap justify-between gap-2">
                <span className="font-medium">{p.title} · <span className="font-normal italic">{p.tagline}</span></span>
                <span className="text-ink/60">{p.status ?? p.stack.slice(0, 3).join(", ")}</span>
              </p>
              <ul className="mt-1 list-disc pl-5 text-[14px] leading-relaxed text-ink/75 print:text-[11px]">
                {p.built.slice(0, 3).map((b) => <li key={b}>{b}</li>)}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <section className="mb-10 print:mb-4">
        <H>Skills</H>
        <dl className="grid gap-2 text-[14px] print:text-[11px]">
          {skills.map((s) => <div key={s.group} className="grid gap-1 sm:grid-cols-[11rem_1fr]"><dt className="font-medium">{s.group}</dt><dd className="text-ink/75">{s.items}</dd></div>)}
        </dl>
      </section>

      <section>
        <H>Certifications</H>
        <ul className="grid gap-1 text-[14px] print:text-[11px]">
          {certifications.map((c) => <li key={c.name}><span className="font-medium">{c.name}</span> <span className="text-ink/60">· {c.issuer}</span></li>)}
        </ul>
      </section>
    </main>
  );
}
