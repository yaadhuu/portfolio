import { certifications } from "@/lib/site";

// Issuer wordmarks only where the issuer is the credential (AWS, IBM); the rest read as text.
function Mark({ mark }: { mark: string }) {
  if (mark === "aws") return <span className="font-sans text-[24px] font-bold lowercase tracking-[-0.04em]">aws</span>;
  if (mark === "IBM") return <span className="font-sans text-[22px] font-bold tracking-[0.12em]">IBM</span>;
  return null;
}

// Credentials on a cream ground: a typeset register, one row per certificate.
export default function Certifications() {
  return (
    <section id="certifications" data-theme="#f4eee2 #1a1612 #c2410c" className="px-[2.5vw] py-[16vh]">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="text-[12px] uppercase tracking-[0.12em] text-mute">Certifications</p>
          <h2 className="mt-6 font-serif text-[clamp(44px,5vw,84px)] italic leading-[0.95]">Credentials</h2>
        </div>
        <ul className="border-t border-ink/15 lg:col-span-8">
          {certifications.map((c) => (
            <li key={c.name} className="cert-row group grid grid-cols-[5rem_1fr] items-center gap-x-6 gap-y-1 border-b border-ink/15 py-6 md:grid-cols-[5rem_1fr_12rem]">
              <span className="row-span-2 flex h-10 items-center md:row-span-1"><Mark mark={c.mark} /></span>
              <span className="font-serif text-[clamp(22px,2vw,30px)] leading-tight transition-[translate] duration-500 group-hover:translate-x-1.5">{c.name}</span>
              <span className="text-[13px] leading-snug text-mute md:text-right">
                {c.issuer}
                <span className="block text-[11px] uppercase tracking-[0.08em] text-accent">{c.area}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
