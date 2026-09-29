import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { FolderKanban, ArrowRight, Code2, Terminal, GitBranch, Database, Sparkles, ChevronDown } from 'lucide-react';

export default function Hero() {
  // Cursor effect hook could be added here to control the custom cursor from App.jsx,
  // but we can simply handle it globally in App.jsx via mousemove.

  useEffect(() => {
    const cursor = document.getElementById('custom-cursor');
    const moveCursor = (e) => {
      if(cursor) {
        cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px) translate(-50%, -50%)`;
      }
    };
    
    const handleInteractiveEnter = () => {
      if(cursor) {
        cursor.classList.add('scale-150', 'bg-primary/20');
        cursor.firstElementChild.classList.add('scale-0');
      }
    };
    
    const handleInteractiveLeave = () => {
      if(cursor) {
        cursor.classList.remove('scale-150', 'bg-primary/20');
        cursor.firstElementChild.classList.remove('scale-0');
      }
    };

    window.addEventListener('mousemove', moveCursor);
    
    const interactives = document.querySelectorAll('a, button, input, textarea');
    interactives.forEach(el => {
      el.addEventListener('mouseenter', handleInteractiveEnter);
      el.addEventListener('mouseleave', handleInteractiveLeave);
    });

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      interactives.forEach(el => {
        el.removeEventListener('mouseenter', handleInteractiveEnter);
        el.removeEventListener('mouseleave', handleInteractiveLeave);
      });
    };
  }, []);

  const scrollTo = (id) => {
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 px-6 max-w-7xl mx-auto">
      <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
        {/* Text Content */}
        <div className="flex flex-col items-start z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold tracking-wider uppercase mb-6"
          >
            <Sparkles size={14} />
            Student Developer
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-4xl md:text-6xl font-extrabold text-textMain mb-4 leading-tight tracking-tight"
          >
            Hi, I'm <br className="hidden md:block" />
            <span className="gradient-text-animated text-glow inline-block hover:scale-105 transition-transform duration-300">Nitheesh Y</span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="text-xl md:text-2xl font-medium text-textMuted mb-6"
          >
            Building • Learning • Creating 🚀
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="text-textDark max-w-lg mb-10 leading-relaxed text-lg"
          >
            I am an M.Sc. Software Systems student passionate about software development, problem solving, and building meaningful digital solutions.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="flex flex-wrap items-center gap-4 mt-4"
          >
            <button 
              onClick={() => scrollTo('projects')}
              className="group relative flex items-center gap-2 bg-primary hover:bg-blue-600 text-white px-8 py-3.5 rounded-xl font-medium transition-all duration-300 shadow-sm hover:shadow-md hover:-translate-y-0.5"
            >
              <FolderKanban size={20} className="relative z-10" />
              <span className="relative z-10">View My Projects</span>
            </button>
            <button 
              onClick={() => scrollTo('contact')}
              className="group flex items-center gap-2 glass-panel text-textMain px-8 py-3.5 rounded-xl font-medium transition-all duration-300 hover:bg-surfaceLight hover:-translate-y-0.5"
            >
              Let's Connect
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <a 
              href="https://github.com/nitheeshy24msc-sys" 
              target="_blank" 
              rel="noopener noreferrer"
              className="p-3 bg-surfaceLight border border-white/10 hover:border-white/20 hover:bg-surfaceLight/80 text-textMain rounded-xl transition-all duration-300 hover:-translate-y-1 hover:text-primary"
              aria-label="GitHub Profile"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
            </a>
          </motion.div>
        </div>

        {/* Professional Visual Content */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative h-[400px] md:h-[500px] w-full flex items-center justify-center lg:justify-end z-0 hidden sm:flex"
        >
          {/* Subtle background element */}
          <div className="absolute w-72 h-72 bg-primary/5 rounded-full blur-[60px]"></div>
          
          <div className="relative w-full max-w-md h-full flex items-center justify-center">
            <motion.div 
              className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center"
            >
              {/* Profile Image Container */}
              <div className="relative w-full h-full rounded-2xl p-2 glass-panel border border-textMain/10 shadow-sm z-10 overflow-hidden">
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
                  {/* Fallback avatar icon if image is missing */}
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
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-textDark cursor-pointer hover:text-primary transition-colors"
        onClick={() => scrollTo('about')}
      >
        <span className="text-xs uppercase tracking-widest font-medium">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={20} />
        </motion.div>
      </motion.div>
    </section>
  );
}
