import { archive } from "@/lib/site";

/*
  Further work, kept quiet: a single line of project names. Hover or focus a name and its brief
  appears above it; click opens the live build or the repository.
*/
export default function Archive() {
  return (
    <section id="projects" data-theme="#ece8e1 #1a1612 #c2410c" className="overflow-x-clip px-[2.5vw] py-[14vh]">
      <div className="grid gap-8 lg:grid-cols-12">
        <p className="text-[12px] uppercase tracking-[0.12em] text-mute lg:col-span-3">Also built</p>
        <ul className="flex flex-wrap items-baseline gap-x-3 gap-y-3 font-serif text-[clamp(24px,2.4vw,38px)] leading-tight lg:col-span-9">
          {archive.map((r, i) => (
            <li key={r.name} className="arch-link group relative">
              <a href={r.live ?? r.code} target="_blank" rel="noreferrer" aria-describedby={`arch-${i}`}
                className="inline-flex min-h-11 items-center underline decoration-ink/20 decoration-1 underline-offset-[6px] transition-colors hover:text-accent hover:decoration-accent focus-visible:text-accent">
                {r.name}
              </a>
              {i < archive.length - 1 && <span aria-hidden="true" className="ml-3 text-ink/25">/</span>}
              <span id={`arch-${i}`} role="tooltip" className="arch-tip pointer-events-none absolute bottom-full left-0 z-20 mb-2 w-[min(300px,80vw)] bg-ink p-4 font-sans text-paper">
                <span className="block text-[11px] uppercase tracking-[0.08em] text-paper/60">{r.stack} · {r.year}</span>
                <span className="mt-2 block text-[14px] leading-snug">{r.line}</span>
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
