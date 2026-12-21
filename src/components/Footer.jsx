import React from 'react';
import { ArrowUp, Terminal, FileText, Palette, Search } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export default function Footer() {
  const { setTerminalOpen, setResumeOpen, setThemeStudioOpen, setCommandPaletteOpen } = usePortfolio();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <footer className="pt-10 pb-24 border-t border-textMain/10 relative bg-surface/50 no-print">
      <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start">
          <div className="text-xl font-bold tracking-wide">
            Nitheesh<span className="text-primary"> Y</span>
          </div>
          <div className="text-sm font-medium text-primary/80 mt-1 uppercase tracking-widest">
            Student Developer
          </div>
        </div>

        {/* Quick Dev Tools Links */}
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            onClick={() => setCommandPaletteOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-surfaceLight/60 border border-textMain/10 text-textMuted hover:text-primary transition-colors"
          >
            <Search size={13} /> Ctrl+K
          </button>
          <button
            onClick={() => setTerminalOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-surfaceLight/60 border border-textMain/10 text-textMuted hover:text-primary transition-colors"
          >
            <Terminal size={13} /> Terminal
          </button>
          <button
            onClick={() => setResumeOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-surfaceLight/60 border border-textMain/10 text-textMuted hover:text-primary transition-colors"
          >
            <FileText size={13} /> Resume
          </button>
          <button
            onClick={() => setThemeStudioOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-surfaceLight/60 border border-textMain/10 text-textMuted hover:text-primary transition-colors"
          >
            <Palette size={13} /> Theme Studio
          </button>
        </div>

        <div className="flex items-center gap-5 text-textMuted">
          <a
            href="https://github.com/nitheeshy24msc-sys"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-textMain transition-colors"
            aria-label="GitHub"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
          </a>
          <a
            href="https://www.linkedin.com/in/nitheesh-msc/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-textMain transition-colors"
            aria-label="LinkedIn"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
          </a>
          <a
            href="mailto:nitheeshyuvaraj0@gmail.com"
            className="hover:text-textMain transition-colors"
            aria-label="Email"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
          </a>
        </div>

        <div className="flex items-center gap-4">
          <p className="text-textDark text-sm">© 2026 Nitheesh Y. All rights reserved.</p>
          <button
            onClick={scrollToTop}
            className="p-2 bg-surfaceLight border border-textMain/10 rounded-full text-textMuted hover:text-textMain hover:bg-primary/20 hover:border-primary/50 transition-all duration-300 group focus:outline-none hover:-translate-y-1"
            aria-label="Back to top"
          >
            <ArrowUp size={16} className="group-hover:animate-bounce transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  );
}
