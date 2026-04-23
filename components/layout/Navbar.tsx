"use client";

import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-300 px-6 py-4 flex items-center justify-between",
        scrolled
          ? "backdrop-blur-md bg-black/60 border-b border-zinc-800"
          : "bg-transparent border-transparent"
      )}
    >
      <Link href="/" className="font-mono text-accent-primary font-bold text-xl tracking-tighter">
        YK
      </Link>

      <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-text-secondary">
        <Link href="#projects" className="hover:text-text-primary transition-colors">
          Projects
        </Link>
        <Link href="#experience" className="hover:text-text-primary transition-colors">
          Experience
        </Link>
        <Link href="#stack" className="hover:text-text-primary transition-colors">
          Stack
        </Link>
        <Link href="#contact" className="hover:text-text-primary transition-colors">
          Contact
        </Link>
        
        <a
          href="/YeadhuKrishna_Resume.pdf"
          download
          className="flex items-center gap-2 px-4 py-2 rounded-full border border-border hover:border-border-hover hover:bg-bg-hover transition-colors text-text-primary ml-2"
        >
          <span>Resume</span>
          <Download size={14} />
        </a>
      </nav>
    </header>
  );
}
