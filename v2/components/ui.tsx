import type { ReactNode } from "react";

export function Arrow({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden
      className={`h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1 ${className}`}
    >
      <path d="M2 8h11M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.3" />
    </svg>
  );
}

export function ExtLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`group inline-flex min-h-[44px] items-center gap-1.5 text-dim transition-colors hover:text-fg ${className}`}
    >
      {children}
      <svg viewBox="0 0 12 12" aria-hidden className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
        <path d="M3 9l6-6M4 3h5v5" fill="none" stroke="currentColor" strokeWidth="1.2" />
      </svg>
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

export function Eyebrow({ children }: { children: ReactNode }) {
  return <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-mute">{children}</p>;
}

/** Page header used on every inner page: plane grid, Miller-index label, big title. */
export function PageHead({ title, line, miller }: { title: string; line?: string; miller?: string }) {
  return (
    <header className="relative overflow-hidden px-4 pb-16 pt-36 md:px-10 md:pt-44">
      <div aria-hidden className="plane-grid absolute inset-0" />
      <div className="relative">
        {miller && <p className="mb-6 font-mono text-[11px] tracking-[0.12em] text-accent">{miller}</p>}
        <h1 className="text-[clamp(64px,13vw,200px)] font-black leading-[0.84] tracking-[-0.045em] text-fg">{title}</h1>
        {line && <p className="mt-6 max-w-2xl font-serif text-[clamp(24px,2.6vw,38px)] italic leading-[1.1] text-accent">{line}</p>}
      </div>
    </header>
  );
}
