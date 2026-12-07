import { coding } from "@/lib/site";
import SectionHead from "@/components/ui/SectionHead";
import LeetCodeField from "@/components/home/LeetCodeField";
import ToolIcon from "@/components/ui/ToolIcon";
import { siLeetcode, siGithub } from "simple-icons";

const lc = coding.find((c) => c.platform === "LeetCode")!;
const gh = coding.find((c) => c.platform === "GitHub")!;
const Mark = ({ path }: { path: string }) => <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d={path} /></svg>;

// Practice: LeetCode as a field of 227 dots to push around and sort, then GitHub.
export default function Coding() {
  return (
    <section id="coding" data-theme="#0d0a08 #f6f1ea #ff8a3d" className="px-[2.5vw] py-[16vh]">
      <SectionHead index="05" label="Practice" title="Problem solving, every week" />
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <a href={lc.href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 font-serif text-[clamp(32px,3vw,48px)] leading-none hover:text-accent">
            <Mark path={siLeetcode.path} />LeetCode
          </a>
          <p className="mt-3 text-[12px] uppercase tracking-[0.08em] text-mute">@{lc.handle} ↗</p>
          <dl className="mt-8 grid grid-cols-2 gap-6">
            {lc.stats.map((s) => (
              <div key={s.label}><dd data-count className="font-serif text-[clamp(40px,4vw,64px)] leading-none text-accent">{s.value}</dd>
                <dt className="text-[12px] uppercase tracking-[0.08em] text-mute">{s.label}</dt></div>
            ))}
          </dl>
          <p className="mt-8 max-w-[40ch] text-[15px] leading-relaxed text-ink/70">One dot per solved problem. Move through them, click to send a ripple, or sort them by difficulty.</p>
        </div>
        <div className="lg:col-span-8"><LeetCodeField /></div>
      </div>

      <a href={gh.href} target="_blank" rel="noreferrer" className="group mt-[10vh] flex flex-wrap items-center justify-between gap-6 border-y border-ink/10 py-8">
        <span className="inline-flex items-center gap-3 font-serif text-[clamp(32px,3vw,48px)] leading-none group-hover:text-accent"><Mark path={siGithub.path} />GitHub</span>
        <span className="flex flex-wrap items-center gap-3 text-[13px] text-ink/70">
          {["Python", "PyTorch", "FastAPI", "TypeScript", "Docker"].map((t) => <span key={t} className="inline-flex items-center gap-2"><ToolIcon name={t} />{t}</span>)}
        </span>
        <span className="text-[12px] uppercase tracking-[0.08em] transition-transform duration-500 group-hover:translate-x-2">@{gh.handle} · Every project, with its code ↗</span>
      </a>
    </section>
  );
}
