export default function Footer() {
  return (
    <footer className="px-6 md:px-12 pt-16 pb-8 max-w-5xl mx-auto w-full border-t border-zinc-800/60">
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        <span className="font-mono text-xs text-zinc-600">
          © 2025 Yeadhu Krishna.
        </span>
        <div className="flex gap-6 flex-wrap justify-center">
          <a href="https://github.com/yaadhuu" target="_blank" rel="noopener noreferrer" className="text-xs font-space text-zinc-600 hover:text-white transition-colors">
            GitHub
          </a>
          <a href="https://linkedin.com/in/yeadhukrishna" target="_blank" rel="noopener noreferrer" className="text-xs font-space text-zinc-600 hover:text-white transition-colors">
            LinkedIn
          </a>
          <a href="https://www.cosmos.so/yaadhuu" target="_blank" rel="noopener noreferrer" className="text-xs font-space text-zinc-600 hover:text-white transition-colors">
            Cosmos
          </a>
          <a href="mailto:yeadhukrishna.p@gmail.com" className="text-xs font-space text-zinc-600 hover:text-white transition-colors">
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}
