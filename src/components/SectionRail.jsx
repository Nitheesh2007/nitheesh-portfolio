import React, { useState, useEffect } from 'react';
import { Terminal, Search, FileText, Palette } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

const SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'mini-projects', label: 'Mini Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
];

export default function SectionRail() {
  const {
    scrollToSection,
    setCommandPaletteOpen,
    setTerminalOpen,
    setResumeOpen,
    setThemeStudioOpen,
  } = usePortfolio();
  const [active, setActive] = useState('home');

  useEffect(() => {
    const onScroll = () => {
      const pos = window.scrollY + 140;
      for (let i = SECTIONS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTIONS[i].id);
        if (el && el.offsetTop <= pos) {
          setActive(SECTIONS[i].id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Desktop Vertical Section Progress Dots */}
      <div className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-2.5 no-print">
        {SECTIONS.map((sec) => {
          const isCurrent = active === sec.id;
          return (
            <button
              key={sec.id}
              onClick={() => scrollToSection(sec.id)}
              className="group flex items-center gap-2.5 py-0.5 focus:outline-none"
              aria-label={`Jump to ${sec.label}`}
            >
              <span
                className={`text-[11px] font-medium px-2 py-0.5 rounded-md bg-surface/90 border border-textMain/10 backdrop-blur-md transition-all duration-200 ${
                  isCurrent
                    ? 'opacity-100 text-primary translate-x-0'
                    : 'opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 text-textMuted'
                }`}
              >
                {sec.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isCurrent
                    ? 'w-3 h-3 bg-primary shadow-[0_0_10px_rgb(var(--color-primary)/0.6)]'
                    : 'w-2 h-2 bg-textMuted/40 group-hover:bg-primary/70'
                }`}
              />
            </button>
          );
        })}
      </div>

      {/* Floating Developer Power Dock */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 flex items-center gap-1.5 px-2.5 py-2 rounded-2xl bg-surface/85 backdrop-blur-xl border border-textMain/10 shadow-xl no-print">
        <button
          onClick={() => setCommandPaletteOpen(true)}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-medium text-textMuted hover:text-textMain hover:bg-surfaceLight transition-colors"
          title="Command Palette (Ctrl+K)"
        >
          <Search size={14} className="text-primary" />
          <span className="hidden sm:inline">Search</span>
          <kbd className="hidden md:inline px-1.5 py-0.5 text-[10px] font-mono bg-surfaceLight border border-textMain/10 rounded">
            Ctrl+K
          </kbd>
        </button>

        <div className="w-px h-4 bg-textMain/10" />

        <button
          onClick={() => setTerminalOpen(true)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-textMuted hover:text-textMain hover:bg-surfaceLight transition-colors"
          title="Interactive Terminal (`)"
        >
          <Terminal size={14} className="text-secondary" />
          <span className="hidden sm:inline">Terminal</span>
        </button>

        <button
          onClick={() => setResumeOpen(true)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-textMuted hover:text-textMain hover:bg-surfaceLight transition-colors"
          title="View / Print Resume"
        >
          <FileText size={14} className="text-accent" />
          <span className="hidden sm:inline">Resume</span>
        </button>

        <button
          onClick={() => setThemeStudioOpen(true)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium text-textMuted hover:text-textMain hover:bg-surfaceLight transition-colors"
          title="Appearance Studio"
        >
          <Palette size={14} className="text-tertiary" />
          <span className="hidden sm:inline">Theme</span>
        </button>
      </div>
    </>
  );
}
