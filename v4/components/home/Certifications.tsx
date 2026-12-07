import { certifications } from "@/lib/site";
import SectionHead from "@/components/ui/SectionHead";
import ToolIcon, { hasIcon } from "@/components/ui/ToolIcon";

// Issuer mark: the brand icon where Simple Icons has it, otherwise a typeset wordmark.
function Mark({ mark }: { mark: string }) {
  if (hasIcon(mark)) return <span className="text-ink"><ToolIcon name={mark} size={30} /></span>;
  const style = mark === "aws"
    ? "font-sans text-[26px] font-bold lowercase tracking-[-0.04em]"
    : "font-sans text-[24px] font-bold tracking-[0.12em]";
  return <span className={style}>{mark}</span>;
}

// Certifications: a wall of cards; each tilts toward the cursor and lifts its accent edge.
export default function Certifications() {
  return (
    <section id="certifications" data-theme="#f6f6f3 #111111 #002fa7" className="px-[2.5vw] py-[16vh]">
      <SectionHead index="07" label="Certifications" title="Credentials" />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {certifications.map((c) => (
          <li key={c.name} data-reveal className="cert group relative flex min-h-[260px] flex-col justify-between overflow-hidden border border-ink/10 bg-paper p-6 transition-[translate,box-shadow] duration-500 hover:-translate-y-1.5 hover:shadow-[0_24px_48px_-28px_rgba(0,0,0,.35)]">
            <i className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100" aria-hidden="true" />
            <div className="flex h-10 items-center"><Mark mark={c.mark} /></div>
            <div>
              <p className="text-[11px] uppercase tracking-[0.08em] text-accent">{c.area}</p>
              <p className="mt-2 font-serif text-[24px] leading-[1.1]">{c.name}</p>
              <p className="mt-3 text-[13px] leading-snug text-mute">{c.issuer}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
