import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  House,
  UserRound,
  Code2,
  GraduationCap,
  FolderKanban,
  Layers3,
  Trophy,
  Mail,
  Menu,
  X,
  Search,
  Terminal,
  FileText,
  Palette,
  Sun,
  Moon,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

const navItems = [
  { name: 'Home', id: 'home', icon: House },
  { name: 'About', id: 'about', icon: UserRound },
  { name: 'Skills', id: 'skills', icon: Code2 },
  { name: 'Education', id: 'education', icon: GraduationCap },
  { name: 'Projects', id: 'projects', icon: FolderKanban },
  { name: 'Mini Projects', id: 'mini-projects', icon: Layers3 },
  { name: 'Achievements', id: 'achievements', icon: Trophy },
  { name: 'Contact', id: 'contact', icon: Mail },
];

export default function Navbar() {
  const {
    themeMode,
    toggleThemeMode,
    setCommandPaletteOpen,
    setTerminalOpen,
    setResumeOpen,
    setThemeStudioOpen,
    scrollToSection,
  } = usePortfolio();

  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = navItems.map((item) => document.getElementById(item.id));
      const scrollPosition = window.scrollY + 120;

      for (let i = sections.length - 1; i >= 0; i--) {
        const section = sections[i];
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(section.id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id) => {
    setMobileMenuOpen(false);
    scrollToSection(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 no-print ${
          scrolled
            ? 'py-3.5 bg-surface/85 backdrop-blur-md border-b border-textMain/10 shadow-lg shadow-black/10'
            : 'py-5 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between gap-4">
          <button
            type="button"
            className="text-xl font-bold tracking-wide cursor-pointer hover:text-primary transition-colors text-left"
            onClick={() => handleNavClick('home')}
          >
            Nitheesh<span className="text-primary"> Y</span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.name}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative px-3.5 py-2 text-sm font-medium rounded-full transition-colors group ${
                    isActive ? 'text-primary' : 'text-textMuted hover:text-textMain hover:bg-surface/50'
                  }`}
                >
                  <span className="relative z-10 flex items-center gap-1.5">
                    <item.icon
                      size={15}
                      className={`${isActive ? 'opacity-100' : 'opacity-0 -ml-5'} group-hover:opacity-100 group-hover:ml-0 transition-all duration-300`}
                    />
                    {item.name}
                  </span>
                  {isActive && (
                    <motion.div
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-primary/10 rounded-full"
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Desktop Utility Controls */}
          <div className="hidden lg:flex items-center gap-1.5">
            <button
              onClick={() => setCommandPaletteOpen(true)}
              className="p-2 rounded-full text-textMuted hover:text-textMain hover:bg-surface/60 transition-all"
              aria-label="Open Command Palette"
              title="Command Palette (Ctrl+K)"
            >
              <Search size={18} />
            </button>
            <button
              onClick={() => setTerminalOpen(true)}
              className="p-2 rounded-full text-textMuted hover:text-textMain hover:bg-surface/60 transition-all"
              aria-label="Open Terminal"
              title="Interactive Terminal (`)"
            >
              <Terminal size={18} />
            </button>
            <button
              onClick={() => setResumeOpen(true)}
              className="p-2 rounded-full text-textMuted hover:text-textMain hover:bg-surface/60 transition-all"
              aria-label="View Resume"
              title="Resume / CV"
            >
              <FileText size={18} />
            </button>
            <button
              onClick={() => setThemeStudioOpen(true)}
              className="p-2 rounded-full text-textMuted hover:text-textMain hover:bg-surface/60 transition-all"
              aria-label="Appearance Studio"
              title="Appearance Studio"
            >
              <Palette size={18} />
            </button>
            <button
              onClick={toggleThemeMode}
              className="p-2 rounded-full text-textMuted hover:text-textMain hover:bg-surface/60 transition-all"
              aria-label="Toggle Theme"
              title={`Switch to ${themeMode === 'dark' ? 'Light' : 'Dark'} mode`}
            >
              {themeMode === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="lg:hidden flex items-center gap-1.5 z-50">
            <button
              onClick={() => setCommandPaletteOpen(true)}
              className="p-2 text-textMuted hover:text-textMain"
              aria-label="Search"
            >
              <Search size={19} />
            </button>
            <button
              onClick={toggleThemeMode}
              className="p-2 text-textMuted hover:text-textMain"
              aria-label="Toggle Theme"
            >
              {themeMode === 'dark' ? <Sun size={19} /> : <Moon size={19} />}
            </button>
            <button
              className="p-2 text-textMuted hover:text-textMain focus:outline-none"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-30 bg-surface/95 backdrop-blur-xl lg:hidden pt-24 px-6 flex flex-col gap-3 overflow-y-auto pb-24 no-print"
          >
            {navItems.map((item, i) => {
              const isActive = activeSection === item.id;
              return (
                <motion.button
                  key={item.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                  onClick={() => handleNavClick(item.id)}
                  className={`flex items-center gap-4 w-full p-3.5 rounded-xl text-left transition-colors ${
                    isActive
                      ? 'bg-primary/20 text-primary border border-primary/20'
                      : 'bg-surfaceLight/30 text-textMuted hover:bg-surfaceLight hover:text-textMain'
                  }`}
                >
                  <item.icon size={20} className={isActive ? 'text-primary' : 'text-textDark'} />
                  <span className="font-medium text-base">{item.name}</span>
                </motion.button>
              );
            })}

            <div className="grid grid-cols-3 gap-2 pt-3 border-t border-textMain/10 mt-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setTerminalOpen(true);
                }}
                className="flex flex-col items-center gap-1 p-3 rounded-xl bg-surfaceLight/40 text-xs font-medium text-textMain"
              >
                <Terminal size={18} className="text-primary" /> Terminal
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setResumeOpen(true);
                }}
                className="flex flex-col items-center gap-1 p-3 rounded-xl bg-surfaceLight/40 text-xs font-medium text-textMain"
              >
                <FileText size={18} className="text-secondary" /> Resume
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setThemeStudioOpen(true);
                }}
                className="flex flex-col items-center gap-1 p-3 rounded-xl bg-surfaceLight/40 text-xs font-medium text-textMain"
              >
                <Palette size={18} className="text-accent" /> Themes
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
