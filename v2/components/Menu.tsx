"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { PAGES } from "@/lib/nav";

// Work, Resume, Contact always one click away; the rest fold away on small screens.
const PRIMARY = new Set(["/work", "/resume", "/contact"]);
const primary = PAGES.filter((p) => PRIMARY.has(p.href));
const secondary = PAGES.filter((p) => !PRIMARY.has(p.href));

const linkCls = "inline-flex min-h-[44px] items-center px-2 transition-colors duration-200 hover:text-fg";

export const openPalette = () => window.dispatchEvent(new Event("palette:open"));

export default function Menu() {
  const [open, setOpen] = useState(false);
  const path = usePathname();
  const cls = (href: string) =>
    `${linkCls} ${path === href || path.startsWith(href + "/") || (href === "/work" && path.startsWith("/projects")) ? "text-accent" : "text-dim"}`;

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-40">
      <nav
        aria-label="Main"
        className="pointer-events-auto flex items-center justify-between px-4 pt-2 font-mono text-[11px] uppercase tracking-[0.08em] md:px-8 md:pt-4"
      >
        <Link href="/" className={`${linkCls} -ml-2 text-fg`} aria-label="Yadhu Krishna, home">
          Yadhu Krishna
        </Link>
        <ul className="flex items-center">
          {secondary.map((l) => (
            <li key={l.href} className="hidden md:block">
              <Link href={l.href} className={cls(l.href)}>
                {l.label}
              </Link>
            </li>
          ))}
          <li aria-hidden className="mx-2 hidden h-3 w-px bg-line md:block" />
          {primary.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className={cls(l.href)}>
                {l.label}
              </Link>
            </li>
          ))}
          <li className="hidden md:block">
            <button type="button" onClick={openPalette} className={`${linkCls} ml-2 text-mute`} aria-label="Open command palette">
              <kbd className="border border-line px-1.5 py-0.5 font-mono">⌘K</kbd>
            </button>
          </li>
          <li className="md:hidden">
            <button
              type="button"
              className={`${linkCls} -mr-2 w-11 justify-center text-dim`}
              aria-expanded={open}
              aria-controls="menu-more"
              aria-label={open ? "Close more links" : "More links"}
              onClick={() => setOpen((o) => !o)}
            >
              {open ? "×" : "+"}
            </button>
          </li>
        </ul>
      </nav>
      <ul
        id="menu-more"
        className={`pointer-events-auto justify-end px-4 font-mono text-[11px] uppercase tracking-[0.08em] md:hidden ${open ? "flex" : "hidden"}`}
      >
        {secondary.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className={cls(l.href)} onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          </li>
        ))}
        <li>
          <button type="button" className={`${linkCls} text-dim`} onClick={() => (setOpen(false), openPalette())}>
            Search
          </button>
        </li>
      </ul>
    </header>
  );
}
