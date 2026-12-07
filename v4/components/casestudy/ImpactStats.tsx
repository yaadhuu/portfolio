import type { Metric } from "@/lib/projects";

// Thin rule, big serif number, mono label. Idea from meganyap.me, written for this site.
export default function ImpactStats({ metrics }: { metrics: Metric[] }) {
  return (
    <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {metrics.map((m) => (
        <li key={m.label} className="border-t border-ink pt-4">
          <span className="block font-serif text-[clamp(48px,5vw,80px)] leading-none">{m.value}</span>
          <span className="mt-2 block text-[12px] uppercase leading-relaxed tracking-[0.08em] text-mute">{m.label}</span>
        </li>
      ))}
    </ul>
  );
}
