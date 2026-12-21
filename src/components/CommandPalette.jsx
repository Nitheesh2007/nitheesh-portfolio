import React, { useState, useEffect, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  X,
  House,
  UserRound,
  Code2,
  GraduationCap,
  FolderKanban,
  Layers3,
  Trophy,
  Mail,
  Terminal,
  FileText,
  Palette,
  Sun,
  Moon,
  Copy,
  ExternalLink,
  CornerDownLeft,
  Sparkles,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { projects, miniProjects } from '../data/projects';

export default function CommandPalette() {
  const {
    commandPaletteOpen,
    setCommandPaletteOpen,
    scrollToSection,
    toggleThemeMode,
    themeMode,
    setTerminalOpen,
    setResumeOpen,
    setThemeStudioOpen,
    setSelectedProject,
    copyToClipboard,
  } = usePortfolio();

  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    if (commandPaletteOpen) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [commandPaletteOpen]);

  const items = useMemo(() => {
    const actions = [
      {
        id: 'action-terminal',
        group: 'Quick Tools',
        title: 'Open Interactive Terminal',
        subtitle: 'Run CLI commands (whoami, skills, projects, neofetch)',
        shortcut: '`',
        icon: Terminal,
        run: () => setTerminalOpen(true),
      },
      {
        id: 'action-resume',
        group: 'Quick Tools',
        title: 'View / Print Resume (CV)',
        subtitle: 'Formatted CV generated from portfolio data',
        icon: FileText,
        run: () => setResumeOpen(true),
      },
      {
        id: 'action-theme-studio',
        group: 'Quick Tools',
        title: 'Open Theme & Accent Studio',
        subtitle: 'Switch accent palette, mode, and cursor preferences',
        icon: Palette,
        run: () => setThemeStudioOpen(true),
      },
      {
        id: 'action-toggle-mode',
        group: 'Quick Tools',
        title: `Switch to ${themeMode === 'dark' ? 'Light' : 'Dark'} Mode`,
        subtitle: 'Toggle light and dark appearance',
        icon: themeMode === 'dark' ? Sun : Moon,
        run: () => toggleThemeMode(),
      },
      {
        id: 'action-copy-email',
        group: 'Quick Tools',
        title: 'Copy Email Address',
        subtitle: 'nitheeshyuvaraj0@gmail.com',
        icon: Copy,
        run: () => copyToClipboard('nitheeshyuvaraj0@gmail.com', 'Email copied to clipboard!'),
      },
      {
        id: 'action-github',
        group: 'Links',
        title: 'Open GitHub Profile',
        subtitle: 'github.com/nitheeshy24msc-sys',
        icon: ExternalLink,
        run: () => window.open('https://github.com/nitheeshy24msc-sys', '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'action-linkedin',
        group: 'Links',
        title: 'Open LinkedIn Profile',
        subtitle: 'linkedin.com/in/nitheesh-msc',
        icon: ExternalLink,
        run: () => window.open('https://www.linkedin.com/in/nitheesh-msc/', '_blank', 'noopener,noreferrer'),
      },
    ];

    const sections = [
      { id: 'nav-home', title: 'Home', sectionId: 'home', icon: House },
      { id: 'nav-about', title: 'About Me', sectionId: 'about', icon: UserRound },
      { id: 'nav-skills', title: 'Skills & Tech Stack', sectionId: 'skills', icon: Code2 },
      { id: 'nav-education', title: 'Education Journey', sectionId: 'education', icon: GraduationCap },
      { id: 'nav-projects', title: 'Featured Projects', sectionId: 'projects', icon: FolderKanban },
      { id: 'nav-mini-projects', title: 'Mini Projects', sectionId: 'mini-projects', icon: Layers3 },
      { id: 'nav-achievements', title: 'Achievements & Awards', sectionId: 'achievements', icon: Trophy },
      { id: 'nav-contact', title: 'Contact & Connect', sectionId: 'contact', icon: Mail },
    ].map((s) => ({
      ...s,
      group: 'Navigation',
      subtitle: `Jump to #${s.sectionId} section`,
      run: () => scrollToSection(s.sectionId),
    }));

    const projectItems = [...projects, ...miniProjects].map((proj) => ({
      id: `proj-${proj.id}`,
      group: 'Projects',
      title: proj.title,
      subtitle: `${proj.category}${proj.technologies?.length ? ` • ${proj.technologies.slice(0, 3).join(', ')}` : ''}`,
      icon: Sparkles,
      run: () => setSelectedProject(proj),
    }));

    return [...actions, ...sections, ...projectItems];
  }, [themeMode, toggleThemeMode, setTerminalOpen, setResumeOpen, setThemeStudioOpen, copyToClipboard, scrollToSection, setSelectedProject]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  const executeItem = (item) => {
    setCommandPaletteOpen(false);
    item.run();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0));
    } else if (e.key === 'Enter' && filtered[activeIndex]) {
      e.preventDefault();
      executeItem(filtered[activeIndex]);
    }
  };

  const grouped = useMemo(() => {
    const map = new Map();
    filtered.forEach((item, index) => {
      if (!map.has(item.group)) map.set(item.group, []);
      map.get(item.group).push({ ...item, flatIndex: index });
    });
    return Array.from(map.entries());
  }, [filtered]);

  return (
    <AnimatePresence>
      {commandPaletteOpen && (
        <div className="fixed inset-0 z-[80] flex items-start justify-center pt-[12vh] px-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCommandPaletteOpen(false)}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.18 }}
            className="relative w-full max-w-2xl bg-surface/95 backdrop-blur-2xl border border-textMain/10 rounded-2xl shadow-2xl overflow-hidden z-10"
            onKeyDown={handleKeyDown}
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-textMain/10">
              <Search size={18} className="text-primary shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command, project, section, or action..."
                className="flex-1 bg-transparent text-textMain placeholder:text-textDark focus:outline-none text-sm md:text-base"
              />
              <button
                onClick={() => setCommandPaletteOpen(false)}
                className="p-1 rounded-lg text-textMuted hover:text-textMain hover:bg-surfaceLight transition-colors"
                aria-label="Close command palette"
              >
                <X size={16} />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-[55vh] overflow-y-auto p-2 custom-scrollbar">
              {grouped.length === 0 ? (
                <div className="py-12 text-center text-textMuted text-sm">
                  No matching commands or projects found for "{query}".
                </div>
              ) : (
                grouped.map(([groupName, groupItems]) => (
                  <div key={groupName} className="mb-3 last:mb-0">
                    <div className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-textDark">
                      {groupName}
                    </div>
                    <div className="space-y-1">
                      {groupItems.map((item) => {
                        const isSelected = item.flatIndex === activeIndex;
                        const Icon = item.icon;
                        return (
                          <button
                            key={item.id}
                            onClick={() => executeItem(item)}
                            onMouseEnter={() => setActiveIndex(item.flatIndex)}
                            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors ${
                              isSelected
                                ? 'bg-primary/15 text-textMain border border-primary/30'
                                : 'text-textMuted hover:bg-surfaceLight/60 border border-transparent'
                            }`}
                          >
                            <div
                              className={`p-2 rounded-lg shrink-0 ${
                                isSelected ? 'bg-primary text-[#ffffff]' : 'bg-surfaceLight text-textMuted'
                              }`}
                            >
                              <Icon size={16} />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="text-sm font-medium text-textMain truncate">{item.title}</div>
                              <div className="text-xs text-textDark truncate">{item.subtitle}</div>
                            </div>
                            {item.shortcut && (
                              <kbd className="px-2 py-0.5 text-[11px] font-mono bg-surfaceLight border border-textMain/10 rounded text-textMuted">
                                {item.shortcut}
                              </kbd>
                            )}
                            {isSelected && <CornerDownLeft size={14} className="text-primary shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Hints */}
            <div className="px-4 py-2.5 border-t border-textMain/10 bg-surfaceLight/40 flex flex-wrap items-center justify-between gap-2 text-[11px] text-textDark">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 bg-surface border border-textMain/10 rounded font-mono">↑↓</kbd> Navigate
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 bg-surface border border-textMain/10 rounded font-mono">↵</kbd> Select
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="px-1.5 py-0.5 bg-surface border border-textMain/10 rounded font-mono">Esc</kbd> Close
                </span>
              </div>
              <span>Press Ctrl+K or / anytime</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
