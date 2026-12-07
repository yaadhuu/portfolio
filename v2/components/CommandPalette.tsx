"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { PAGES } from "@/lib/nav";
import { PROJECTS } from "@/lib/projects";
import { LINKS } from "@/lib/content";
import { lenis } from "@/components/SmoothScroll";

type Item = { label: string; group: string; href: string; ext?: boolean; hint?: string };

const ITEMS: Item[] = [
  { label: "Home", group: "Pages", href: "/" },
  ...PAGES.map((p) => ({ label: p.label, group: "Pages", href: p.href, hint: p.miller })),
  ...PROJECTS.map((p) => ({ label: p.title, group: "Projects", href: `/projects/${p.slug}`, hint: p.line })),
  { label: "GitHub", group: "Elsewhere", href: LINKS.github, ext: true },
  { label: "LeetCode", group: "Elsewhere", href: LINKS.leetcode, ext: true },
  ...PROJECTS.flatMap((p) =>
    p.links.filter((l) => l.label === "Live").map((l) => ({ label: `${p.title} live`, group: "Elsewhere", href: l.href, ext: true })),
  ),
];

export default function CommandPalette() {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const [q, setQ] = useState("");
  const [active, setActive] = useState(0);

  const results = useMemo(() => {
    const s = q.trim().toLowerCase();
    return s ? ITEMS.filter((i) => `${i.label} ${i.hint ?? ""} ${i.group}`.toLowerCase().includes(s)) : ITEMS;
  }, [q]);

  useEffect(() => {
    const d = dialog.current!;
    const open = () => {
      if (d.open) return;
      setQ("");
      setActive(0);
      d.showModal();
      lenis?.stop();
      input.current?.focus();
    };
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (d.open) d.close();
        else open();
      }
    };
    const onClose = () => lenis?.start();
    window.addEventListener("keydown", onKey);
    window.addEventListener("palette:open", open);
    d.addEventListener("close", onClose);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("palette:open", open);
      d.removeEventListener("close", onClose);
    };
  }, []);

  function go(item: Item | undefined) {
    if (!item) return;
    dialog.current!.close();
    if (item.ext) window.open(item.href, "_blank", "noreferrer");
    else router.push(item.href);
  }

  function onInputKey(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      const n = results.length || 1;
      setActive((a) => (a + (e.key === "ArrowDown" ? 1 : -1) + n) % n);
    } else if (e.key === "Enter") {
      e.preventDefault();
      go(results[active]);
    }
  }

  let lastGroup = "";
  return (
    <dialog
      ref={dialog}
      aria-label="Jump to"
      className="m-0 mx-auto mt-[14vh] w-[min(92vw,560px)] border border-line bg-bg-2 p-0 text-fg backdrop:bg-bg/70 backdrop:backdrop-blur-[2px]"
      onClick={(e) => e.target === dialog.current && dialog.current.close()}
    >
      <input
        ref={input}
        value={q}
        onChange={(e) => {
          setQ(e.target.value);
          setActive(0);
        }}
        onKeyDown={onInputKey}
        placeholder="Jump to…"
        aria-label="Search pages and projects"
        role="combobox"
        aria-expanded="true"
        aria-controls="palette-list"
        aria-activedescendant={results[active] ? `pi-${active}` : undefined}
        className="w-full border-b border-line bg-transparent px-5 py-4 text-lg text-fg outline-none placeholder:text-mute"
      />
      <ul id="palette-list" role="listbox" className="max-h-[50vh] overflow-y-auto py-2" data-lenis-prevent>
        {results.length === 0 && <li className="px-5 py-4 text-dim">Nothing here. Try “lab”.</li>}
        {results.map((item, i) => {
          const header = item.group !== lastGroup ? (lastGroup = item.group) : null;
          return (
            <li key={item.href + item.label} role="presentation">
              {header && <p className="px-5 pb-1 pt-3 font-mono text-[10px] uppercase tracking-[0.14em] text-mute">{header}</p>}
              <div
                id={`pi-${i}`}
                role="option"
                aria-selected={i === active}
                onMouseMove={() => setActive(i)}
                onClick={() => go(item)}
                className={`flex min-h-[44px] cursor-pointer items-center justify-between gap-4 px-5 py-2.5 ${i === active ? "bg-bg text-accent" : "text-fg"}`}
              >
                <span>{item.label}</span>
                <span className="truncate text-right font-mono text-[11px] text-mute">{item.ext ? "↗" : item.hint}</span>
              </div>
            </li>
          );
        })}
      </ul>
    </dialog>
  );
}
