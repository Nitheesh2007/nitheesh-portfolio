import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Printer, Copy, Mail, MapPin, Award, GraduationCap, Code2, FolderKanban } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { education } from '../data/education';
import { projects, miniProjects } from '../data/projects';
import { achievements } from '../data/achievements';
import { otherSkills, projectStackSkills } from '../data/skills';

export default function ResumeModal() {
  const { resumeOpen, setResumeOpen, copyToClipboard } = usePortfolio();

  const handlePrint = () => {
    window.print();
  };

  const handleCopyPlainText = () => {
    const text = [
      'NITHEESH Y — Student Developer | M.Sc. Software Systems',
      'Location: Erode, Tamil Nadu, India',
      'Email: nitheeshyuvaraj0@gmail.com | GitHub: github.com/nitheeshy24msc-sys | LinkedIn: linkedin.com/in/nitheesh-msc',
      '',
      'EDUCATION',
      ...education.map((e) => `- ${e.degree}, ${e.institution} (${e.location}) [${e.period}]`),
      '',
      'SKILLS',
      `Core: ${otherSkills.map((s) => s.name).join(', ')}`,
      `Stack: ${projectStackSkills.map((s) => s.name).join(', ')}`,
      '',
      'PROJECTS',
      ...projects.map((p) => `- ${p.title}: ${p.description}`),
      '',
      'MINI PROJECTS',
      ...miniProjects.map((p) => `- ${p.title}${p.description ? `: ${p.description}` : ''}`),
      '',
      'ACHIEVEMENTS',
      ...achievements.map((a) => `- ${a.title} (${a.event})`),
    ].join('\n');

    copyToClipboard(text, 'Resume summary copied to clipboard!');
  };

  return (
    <AnimatePresence>
      {resumeOpen && (
        <div className="fixed inset-0 z-[75] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setResumeOpen(false)}
            className="fixed inset-0 bg-background/80 backdrop-blur-sm no-print"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative z-10 w-full max-w-4xl max-h-[88vh] flex flex-col bg-surface border border-textMain/10 rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Top Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b border-textMain/10 bg-surfaceLight/50 no-print">
              <div>
                <h2 className="text-lg font-bold text-textMain">Interactive Resume / CV</h2>
                <p className="text-xs text-textDark">Compiled directly from portfolio records</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopyPlainText}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-surface border border-textMain/10 text-textMain hover:border-primary/40 transition-colors"
                >
                  <Copy size={14} /> Copy Text
                </button>
                <button
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-primary text-[#ffffff] hover:opacity-90 transition-opacity"
                >
                  <Printer size={14} /> Print / Save PDF
                </button>
                <button
                  onClick={() => setResumeOpen(false)}
                  className="p-2 rounded-xl text-textMuted hover:text-textMain hover:bg-surface transition-colors"
                  aria-label="Close resume modal"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Printable Resume Document */}
            <div id="printable-resume" className="flex-1 overflow-y-auto p-6 md:p-10 space-y-8 custom-scrollbar">
              {/* Header */}
              <div className="border-b border-textMain/10 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <h1 className="text-3xl font-extrabold text-textMain tracking-tight">Nitheesh Y</h1>
                  <p className="text-primary font-semibold text-base mt-1">
                    Student Developer • M.Sc. Software Systems
                  </p>
                  <p className="text-textMuted text-sm mt-2 max-w-xl">
                    Passionate about software development, web technologies, artificial intelligence, and database systems, turning ideas into practical digital solutions.
                  </p>
                </div>
                <div className="space-y-1.5 text-xs text-textMuted shrink-0">
                  <div className="flex items-center gap-2">
                    <MapPin size={13} className="text-primary" /> Erode, Tamil Nadu, India
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail size={13} className="text-primary" /> nitheeshyuvaraj0@gmail.com
                  </div>
                  <div className="flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
                    github.com/nitheeshy24msc-sys
                  </div>
                  <div className="flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
                    linkedin.com/in/nitheesh-msc
                  </div>
                </div>
              </div>

              {/* Education */}
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-primary flex items-center gap-2 mb-4">
                  <GraduationCap size={16} /> Education
                </h3>
                <div className="space-y-3">
                  {education.map((edu) => (
                    <div key={edu.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 pb-2 border-b border-textMain/5 last:border-none">
                      <div>
                        <div className="font-semibold text-textMain text-sm">{edu.degree}</div>
                        <div className="text-xs text-textMuted">
                          {edu.institution} — {edu.location}
                        </div>
                      </div>
                      <span className="text-xs font-medium text-primary bg-primary/10 px-2.5 py-1 rounded-full self-start sm:self-auto">
                        {edu.period}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Skills */}
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-primary flex items-center gap-2 mb-3">
                  <Code2 size={16} /> Technical Skills
                </h3>
                <div className="grid sm:grid-cols-2 gap-4 text-xs">
                  <div className="p-3.5 rounded-xl bg-surfaceLight/50 border border-textMain/5">
                    <div className="font-semibold text-textMain mb-2">Core Languages & Foundations</div>
                    <div className="flex flex-wrap gap-1.5">
                      {otherSkills.map((s) => (
                        <span key={s.name} className="px-2 py-0.5 rounded bg-surface border border-textMain/10 text-textMuted">
                          {s.name}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-surfaceLight/50 border border-textMain/5">
                    <div className="font-semibold text-textMain mb-2">Frameworks, Cloud & AI Stack</div>
                    <div className="flex flex-wrap gap-1.5">
                      {projectStackSkills.map((s) => (
                        <span key={s.name} className="px-2 py-0.5 rounded bg-surface border border-textMain/10 text-textMuted">
                          {s.name}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Projects */}
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-primary flex items-center gap-2 mb-4">
                  <FolderKanban size={16} /> Key Projects
                </h3>
                <div className="space-y-4">
                  {projects.map((p) => (
                    <div key={p.id} className="space-y-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-semibold text-textMain text-sm">{p.title}</span>
                        {p.event && <span className="text-[11px] text-primary font-medium">{p.event}</span>}
                      </div>
                      <p className="text-xs text-textMuted leading-relaxed">{p.description}</p>
                      {p.technologies?.length > 0 && (
                        <p className="text-[11px] text-textDark">
                          <span className="font-medium text-textMuted">Tech:</span> {p.technologies.join(' • ')}
                        </p>
                      )}
                    </div>
                  ))}
                  <div className="pt-2 border-t border-textMain/5">
                    <div className="text-xs font-semibold text-textMain mb-2">Academic Mini Projects</div>
                    <ul className="list-disc list-inside space-y-1 text-xs text-textMuted">
                      {miniProjects.map((mp) => (
                        <li key={mp.id}>
                          <span className="font-medium text-textMain">{mp.title}</span>
                          {mp.mentor ? ` (Mentor: ${mp.mentor})` : ''}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Achievements */}
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-primary flex items-center gap-2 mb-3">
                  <Award size={16} /> Achievements
                </h3>
                <div className="grid sm:grid-cols-2 gap-3">
                  {achievements.map((a) => (
                    <div key={a.id} className="p-3 rounded-xl bg-surfaceLight/40 border border-textMain/10 text-xs">
                      <div className="font-semibold text-textMain">{a.title}</div>
                      <div className="text-textMuted mt-0.5">{a.event}{a.organization ? ` • ${a.organization}` : ''}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
