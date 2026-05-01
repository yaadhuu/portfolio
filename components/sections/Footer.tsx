export default function Footer() {
  return (
    <footer className="px-6 md:px-12 lg:px-20 py-12 max-w-5xl mx-auto w-full border-t border-white/[0.06]">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <span className="font-mono text-[10px] uppercase tracking-widest text-white/30">
          © {new Date().getFullYear()} Yeadhu Krishna.
        </span>
        <div className="flex gap-6">
          <a href="https://github.com/yaadhuu" target="_blank" rel="noopener noreferrer" className="font-space text-[11px] uppercase tracking-widest text-white/40 hover:text-white transition-colors">Github</a>
          <a href="https://linkedin.com/in/yeadhukrishna" target="_blank" rel="noopener noreferrer" className="font-space text-[11px] uppercase tracking-widest text-white/40 hover:text-white transition-colors">LinkedIn</a>
          <a href="mailto:contact@yeadhu.com" className="font-space text-[11px] uppercase tracking-widest text-white/40 hover:text-white transition-colors">Email</a>
        </div>
      </div>
    </footer>
  );
}
