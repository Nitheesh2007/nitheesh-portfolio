import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { PortfolioProvider, usePortfolio } from './context/PortfolioContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Education from './components/Education';
import Projects from './components/Projects';
import MiniProjects from './components/MiniProjects';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ProjectModal from './components/ProjectModal';
import CommandPalette from './components/CommandPalette';
import TerminalModal from './components/TerminalModal';
import ResumeModal from './components/ResumeModal';
import ThemeStudioModal from './components/ThemeStudioModal';
import SectionRail from './components/SectionRail';
import ToastContainer from './components/ToastContainer';

function PortfolioShell() {
  const { selectedProject, setSelectedProject, customCursor } = usePortfolio();
  const [loading, setLoading] = useState(true);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scroll = windowHeight > 0 ? `${(totalScroll / windowHeight) * 100}` : '0';
      setScrollProgress(scroll);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 900);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="h-screen w-screen bg-background flex flex-col items-center justify-center relative overflow-hidden">
        <motion.div
          className="relative w-32 h-32 flex items-center justify-center mb-6"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4 }}
        >
          <motion.svg
            viewBox="0 0 100 100"
            className="absolute inset-0 w-full h-full text-primary"
            animate={{ rotate: 360 }}
            transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          >
            <circle
              cx="50"
              cy="50"
              r="46"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeDasharray="20 10 5 10"
              className="opacity-50"
            />
            <circle
              cx="50"
              cy="50"
              r="38"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              strokeDasharray="5 5"
              className="opacity-30"
            />
          </motion.svg>

          <motion.svg
            viewBox="0 0 100 100"
            className="absolute inset-0 w-full h-full text-secondary"
            animate={{ rotate: -360, scale: [0.9, 1.1, 0.9] }}
            transition={{
              rotate: { duration: 12, repeat: Infinity, ease: 'linear' },
              scale: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
            }}
          >
            <polygon
              points="50,15 80,32 80,68 50,85 20,68 20,32"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              className="opacity-40"
            />
          </motion.svg>

          <div className="relative z-10 text-4xl font-extrabold tracking-tighter text-transparent bg-clip-text bg-gradient-to-br from-textMain to-textMuted">
            N<span className="text-primary drop-shadow-[0_0_10px_rgba(59,130,246,0.5)]">Y</span>
          </div>
        </motion.div>

        <div className="text-textMain text-xl tracking-[0.3em] font-medium uppercase">
          Nitheesh Y
        </div>
        <button
          onClick={() => setLoading(false)}
          className="mt-6 text-xs text-textDark hover:text-primary transition-colors"
        >
          Click to enter
        </button>
      </div>
    );
  }

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="relative bg-background min-h-screen text-textMain selection:bg-primary/30 font-sans">
      {/* Scroll Progress Bar */}
      <div
        className="fixed top-0 left-0 h-1 bg-primary z-50 transition-all duration-75 ease-out no-print"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Animated Background */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none no-print">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-primary/5 blur-[120px] animate-blob" />
        <div
          className="absolute top-[40%] right-[-10%] w-[30%] h-[30%] rounded-full bg-secondary/5 blur-[100px] animate-blob"
          style={{ animationDelay: '2s' }}
        />
        <div
          className="absolute bottom-[-10%] left-[20%] w-[50%] h-[50%] rounded-full bg-accent/5 blur-[150px] animate-blob"
          style={{ animationDelay: '4s' }}
        />
      </div>

      <div className="relative z-10 flex flex-col">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Education />
          <Projects />
          <MiniProjects />
          <Achievements />
          <Contact />
        </main>
        <Footer />
      </div>

      {/* Scroll to Top Button */}
      <AnimatePresence>
        {parseFloat(scrollProgress) > 5 && (
          <motion.button
            initial={{ opacity: 0, y: 50, scale: 0.5 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.5 }}
            whileHover={{ scale: 1.1, y: -5 }}
            whileTap={{ scale: 0.9 }}
            onClick={scrollToTop}
            aria-label="Scroll to top"
            className="fixed bottom-20 md:bottom-8 right-6 md:right-8 z-50 p-3 lg:p-3.5 bg-gradient-to-tr from-primary via-accent to-secondary text-[#ffffff] rounded-full shadow-lg border border-white/20 flex items-center justify-center group overflow-hidden no-print"
          >
            <div className="absolute inset-0 bg-white/20 translate-y-[-100%] group-hover:translate-y-[100%] transition-transform duration-700 ease-in-out" />
            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowUp size={20} className="relative z-10 group-hover:text-yellow-300 transition-colors duration-300" />
            </motion.div>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Shared Modals & Power Tools */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectModal
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
      <CommandPalette />
      <TerminalModal />
      <ResumeModal />
      <ThemeStudioModal />
      <SectionRail />
      <ToastContainer />

      {/* Custom Cursor for desktop */}
      {customCursor && (
        <div
          className="hidden lg:block fixed w-8 h-8 rounded-full border border-primary/50 pointer-events-none z-[100] transform -translate-x-1/2 -translate-y-1/2 transition-transform duration-100 ease-out no-print"
          id="custom-cursor"
        >
          <div className="absolute inset-0 m-auto w-2 h-2 bg-primary rounded-full" />
        </div>
      )}
    </div>
  );
}

function App() {
  return (
    <PortfolioProvider>
      <PortfolioShell />
    </PortfolioProvider>
  );
}

export default App;
