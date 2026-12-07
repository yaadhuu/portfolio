import Link from "next/link";
import { PAGES } from "@/lib/nav";
import { Arrow } from "@/components/ui";

// Doors stagger like atoms in a sheared plane: each row is indented a step further on desktop.
export default function Doors() {
  return (
    <nav aria-label="Explore" className="relative overflow-hidden px-4 py-32 md:px-10">
      <div aria-hidden className="plane-grid absolute inset-0 opacity-60" />
      <ul className="relative">
        {PAGES.map((d, i) => (
          <li key={d.href} className="border-b border-line first:border-t" style={{ "--i": i } as React.CSSProperties}>
            <Link
              href={d.href}
              className="group flex min-h-[44px] items-baseline gap-4 py-5 md:py-6 md:pl-[calc(var(--i)*4.5vw)]"
            >
              <span className="w-12 shrink-0 font-mono text-[11px] text-mute transition-colors group-hover:text-accent">{d.miller}</span>
              <span className="text-[clamp(40px,7vw,104px)] font-light leading-none tracking-[-0.04em] text-fg transition-[color,letter-spacing] duration-500 ease-out group-hover:tracking-[-0.02em] group-hover:text-accent">
                {d.label}
              </span>
              <span className="ml-auto flex items-center gap-3 text-sm text-mute opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                <span className="hidden sm:inline">{d.hint}</span>
                <Arrow />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
