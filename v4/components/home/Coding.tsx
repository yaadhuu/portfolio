import { coding } from "@/lib/site";

const lc = coding.find((c) => c.platform === "LeetCode")!;
const gh = coding.find((c) => c.platform === "GitHub")!;

// Practice: the LeetCode numbers and two profile links. Nothing more.
export default function Coding() {
  return (
    <section id="coding" data-theme="#ece8e1 #1a1612 #c2410c" className="px-[2.5vw] pb-[14vh]">
      <div className="grid gap-8 border-t border-ink/15 pt-10 lg:grid-cols-12">
        <p className="text-[12px] uppercase tracking-[0.12em] text-mute lg:col-span-3">Practice</p>
        <div className="lg:col-span-9">
          <dl className="flex flex-wrap gap-x-12 gap-y-6">
            {lc.stats.map((s) => (
              <div key={s.label} className="flex flex-col-reverse">
                <dt className="mt-1 text-[12px] uppercase tracking-[0.08em] text-mute">{s.label}</dt>
                <dd className="font-serif text-[clamp(40px,4vw,64px)] leading-none">{s.value}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-8 flex flex-wrap gap-x-8 text-[12px] uppercase tracking-[0.08em]">
            <a href={lc.href} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center underline decoration-ink/20 underline-offset-4 hover:text-accent hover:decoration-accent">LeetCode @{lc.handle} ↗</a>
            <a href={gh.href} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center underline decoration-ink/20 underline-offset-4 hover:text-accent hover:decoration-accent">GitHub @{gh.handle} ↗</a>
          </p>
        </div>
      </div>
    </section>
  );
}
