import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FolderKanban,
  ArrowRight,
  Sparkles,
  ChevronDown,
  FileText,
  Terminal,
  Clock,
  Search,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

const ROLES = [
  'Building • Learning • Creating 🚀',
  'M.Sc. Software Systems Student',
  'Full-Stack & AI Project Builder',
  'Problem Solver & Tech Competitor',
];

export default function Hero() {
  const {
    scrollToSection,
    setResumeOpen,
    setTerminalOpen,
    setCommandPaletteOpen,
    customCursor,
  } = usePortfolio();

  const [roleIndex, setRoleIndex] = useState(0);
  const [istTime, setIstTime] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: true,
        }).format(new Date());
        setIstTime(formatted);
      } catch {
        setIstTime('');
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 30000);
    return () => clearInterval(timer);
  }, []);

  // Delegated custom cursor effect that works for dynamic elements too
  useEffect(() => {
    const cursor = document.getElementById('custom-cursor');
    if (!cursor || !customCursor) return;

    const moveCursor = (e) => {
      cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
    };

    const handleOver = (e) => {
      const target = e.target?.closest?.('a, button, input, textarea, [role="button"]');
      if (target) {
        cursor.classList.add('scale-150', 'bg-primary/20');
        cursor.firstElementChild?.classList.add('scale-0');
      } else {
        cursor.classList.remove('scale-150', 'bg-primary/20');
        cursor.firstElementChild?.classList.remove('scale-0');
      }
    };

    window.addEventListener('mousemove', moveCursor, { passive: true });
    window.addEventListener('mouseover', handleOver, { passive: true });

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleOver);
    };
  }, [customCursor]);

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-24 pb-16 px-6 max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
        {/* Text Content */}
        <div className="flex flex-col items-start z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="flex flex-wrap items-center gap-2.5 mb-6"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold tracking-wider uppercase">
              <Sparkles size={14} />
              Student Developer
            </span>
            <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-500 text-xs font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Open to Collaborations
            </span>
            {istTime && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surfaceLight/80 border border-textMain/10 text-textMuted text-xs font-medium">
                <Clock size={12} className="text-primary" />
                Erode, IN • {istTime}
              </span>
            )}
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="text-4xl md:text-6xl font-extrabold text-textMain mb-4 leading-tight tracking-tight"
          >
            Hi, I'm <br className="hidden md:block" />
            <span className="gradient-text-animated inline-block hover:scale-105 transition-transform duration-300">
              Nitheesh Y
            </span>
          </motion.h1>

          <div className="h-9 mb-5 flex items-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.h2
                key={roleIndex}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className="text-xl md:text-2xl font-medium text-textMuted"
              >
                {ROLES[roleIndex]}
              </motion.h2>
            </AnimatePresence>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-textDark max-w-lg mb-8 leading-relaxed text-lg"
          >
            I am an M.Sc. Software Systems student passionate about software development, problem solving, and building meaningful digital solutions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-wrap items-center gap-3 mt-2"
          >
            <button
              onClick={() => scrollToSection('projects')}
              className="group relative flex items-center gap-2 bg-primary hover:opacity-90 text-[#ffffff] px-6 py-3.5 rounded-xl font-medium transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5"
            >
              <FolderKanban size={18} className="relative z-10" />
              <span className="relative z-10">View My Projects</span>
            </button>

            <button
              onClick={() => setResumeOpen(true)}
              className="group flex items-center gap-2 glass-panel text-textMain px-5 py-3.5 rounded-xl font-medium transition-all duration-300 hover:bg-surfaceLight hover:-translate-y-0.5"
            >
              <FileText size={18} className="text-primary" />
              <span>Resume / CV</span>
            </button>

            <button
              onClick={() => scrollToSection('contact')}
              className="group flex items-center gap-2 glass-panel text-textMain px-5 py-3.5 rounded-xl font-medium transition-all duration-300 hover:bg-surfaceLight hover:-translate-y-0.5"
            >
              Let's Connect
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => setTerminalOpen(true)}
              className="p-3.5 bg-surfaceLight border border-textMain/10 hover:border-primary/40 text-textMain rounded-xl transition-all duration-300 hover:-translate-y-0.5 hover:text-primary"
              aria-label="Open Interactive Terminal"
              title="Open Interactive Terminal (`)"
            >
              <Terminal size={19} />
            </button>

            <a
              href="https://github.com/nitheeshy24msc-sys"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3.5 bg-surfaceLight border border-textMain/10 hover:border-primary/40 text-textMain rounded-xl transition-all duration-300 hover:-translate-y-0.5 hover:text-primary"
              aria-label="GitHub Profile"
              title="GitHub Profile"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
            </a>
          </motion.div>

          {/* Subtle Command Palette Trigger Pill */}
          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            onClick={() => setCommandPaletteOpen(true)}
            className="mt-6 inline-flex items-center gap-2 text-xs text-textDark hover:text-textMain transition-colors"
          >
            <Search size={13} className="text-primary" />
            <span>Quick jump anywhere with</span>
            <kbd className="px-1.5 py-0.5 font-mono text-[11px] bg-surfaceLight border border-textMain/10 rounded text-textMuted">
              Ctrl + K
            </kbd>
          </motion.button>
        </div>

        {/* Visual Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative h-[380px] md:h-[480px] w-full flex items-center justify-center lg:justify-end z-0 hidden sm:flex"
        >
          <div className="absolute w-72 h-72 bg-primary/10 rounded-full blur-[70px]" />

          <div className="relative w-full max-w-md h-full flex items-center justify-center">
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 220, damping: 20 }}
              className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center"
            >
              {/* Decorative Floating Code Badge */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -right-4 z-20 px-3 py-1.5 rounded-xl bg-surface/90 backdrop-blur-md border border-textMain/10 shadow-lg text-xs font-mono text-primary"
              >
                &lt;M.Sc. Software Systems /&gt;
              </motion.div>

              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="absolute -bottom-4 -left-4 z-20 px-3 py-1.5 rounded-xl bg-surface/90 backdrop-blur-md border border-textMain/10 shadow-lg text-xs font-medium text-textMain flex items-center gap-2"
              >
                <span className="w-2 h-2 rounded-full bg-secondary" />
                Kongu Engineering College
              </motion.div>

              {/* Profile Image Container */}
              <div className="relative w-full h-full rounded-2xl p-2 glass-panel border border-textMain/10 shadow-lg z-10 overflow-hidden">
                <div className="w-full h-full rounded-xl overflow-hidden bg-surfaceLight relative">
                  <img
                    src="/imagenitheesh.png"
                    alt="Nitheesh Y - Profile"
                    className="w-full h-full object-cover rounded-xl z-10 relative"
                    onError={(e) => {
                      e.target.classList.add('hidden');
                      if (e.target.nextElementSibling) {
                        e.target.nextElementSibling.classList.remove('hidden');
                        e.target.nextElementSibling.classList.add('flex');
                      }
                    }}
                  />
                  <div className="absolute inset-0 z-0 hidden items-center justify-center text-textMuted bg-surface">
                    <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-1.5 text-textDark cursor-pointer hover:text-primary transition-colors"
        onClick={() => scrollToSection('about')}
      >
        <span className="text-[11px] uppercase tracking-widest font-medium">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={18} />
        </motion.div>
      </motion.div>
    </section>
  );
}
