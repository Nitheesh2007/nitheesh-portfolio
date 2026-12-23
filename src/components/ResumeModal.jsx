import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Printer,
  Copy,
  Mail,
  MapPin,
  Award,
  GraduationCap,
  Code2,
  FolderKanban,
  FileDown,
  ImageDown,
  Compass,
  Loader2,
  Layers3,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { education } from '../data/education';
import { projects, miniProjects } from '../data/projects';
import { achievements } from '../data/achievements';
import { allSkills } from '../data/skills';

const AREAS_OF_INTEREST = [
  'Web Development',
  'Artificial Intelligence',
  'Application Development',
  'Database Technologies',
  'Problem Solving',
];

export default function ResumeModal() {
  const { resumeOpen, setResumeOpen, copyToClipboard, addToast } = usePortfolio();
  const resumeRef = useRef(null);
  const [downloadingType, setDownloadingType] = useState(null);

  const handlePrint = () => {
    window.print();
  };

  const captureResumeCanvas = async () => {
    const element = resumeRef.current;
    if (!element) throw new Error('Resume container not ready');

    const images = Array.from(element.querySelectorAll('img'));
    await Promise.all(
      images.map((img) => {
        if (img.complete) return Promise.resolve();
        return new Promise((resolve) => {
          img.onload = resolve;
          img.onerror = resolve;
        });
      })
    );

    const { default: html2canvas } = await import('html2canvas');
    return html2canvas(element, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      backgroundColor: '#ffffff',
      logging: false,
      onclone: (clonedDoc) => {
        const clonedResume = clonedDoc.getElementById('printable-resume');
        if (clonedResume) {
          clonedResume.style.width = '900px';
          clonedResume.style.maxWidth = '900px';
          clonedResume.style.borderRadius = '0px';
          clonedResume.style.boxShadow = 'none';
          clonedResume.style.backgroundColor = '#ffffff';
        }
        const clonedHeader = clonedDoc.getElementById('resume-header-row');
        if (clonedHeader) {
          clonedHeader.style.display = 'flex';
          clonedHeader.style.flexDirection = 'row';
          clonedHeader.style.alignItems = 'center';
          clonedHeader.style.justifyContent = 'space-between';
        }
        const clonedGrid = clonedDoc.getElementById('resume-body-grid');
        if (clonedGrid) {
          clonedGrid.style.display = 'grid';
          clonedGrid.style.gridTemplateColumns = '34% 1fr';
          clonedGrid.style.gap = '20px';
        }
        const clonedMiniGrid = clonedDoc.getElementById('resume-mini-grid');
        if (clonedMiniGrid) {
          clonedMiniGrid.style.display = 'grid';
          clonedMiniGrid.style.gridTemplateColumns = '1fr 1fr';
          clonedMiniGrid.style.gap = '8px';
        }
      },
    });
  };

  const handleDownloadImage = async () => {
    if (downloadingType) return;
    setDownloadingType('image');
    try {
      const canvas = await captureResumeCanvas();
      const dataUrl = canvas.toDataURL('image/png', 1.0);
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = 'Nitheesh_Y_Resume.png';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      addToast('One-page resume downloaded as PNG image!', 'success');
    } catch {
      addToast('Failed to export resume image. Please try Print / Save PDF.', 'error');
    } finally {
      setDownloadingType(null);
    }
  };

  const handleDownloadPDF = async () => {
    if (downloadingType) return;
    setDownloadingType('pdf');
    try {
      const canvas = await captureResumeCanvas();
      const imgData = canvas.toDataURL('image/png', 1.0);
      const { jsPDF } = await import('jspdf');

      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const margin = 5;
      const availWidth = pageWidth - margin * 2;
      const availHeight = pageHeight - margin * 2;

      // Scale proportionally so the entire resume always fits cleanly on ONE A4 page
      const ratio = Math.min(availWidth / canvas.width, availHeight / canvas.height);
      const renderWidth = canvas.width * ratio;
      const renderHeight = canvas.height * ratio;
      const offsetX = (pageWidth - renderWidth) / 2;
      const offsetY = margin;

      pdf.addImage(imgData, 'PNG', offsetX, offsetY, renderWidth, renderHeight);
      pdf.save('Nitheesh_Y_Resume.pdf');
      addToast('One-page resume downloaded as PDF!', 'success');
    } catch {
      addToast('Failed to export PDF. Please try Print instead.', 'error');
    } finally {
      setDownloadingType(null);
    }
  };

  const handleCopyPlainText = () => {
    const text = [
      'NITHEESH Y — Student Developer | M.Sc. Software Systems',
      'Kongu Engineering College, Perundurai, Erode, Tamil Nadu, India',
      'Email: nitheeshyuvaraj0@gmail.com | GitHub: github.com/nitheeshy24msc-sys | LinkedIn: linkedin.com/in/nitheesh-msc',
      '',
      'PROFILE SUMMARY',
      'M.Sc. Software Systems student at Kongu Engineering College passionate about software development, problem solving, web technologies, artificial intelligence, and database systems.',
      '',
      'EDUCATION',
      ...education.map((e) => `- ${e.degree}, ${e.institution} (${e.location}) [${e.period}]`),
      '',
      'SKILLS',
      allSkills.map((s) => s.name).join(', '),
      '',
      'KEY PROJECTS',
      ...projects.map((p) => `- ${p.title}: ${p.description}`),
      '',
      'ACADEMIC MINI PROJECTS',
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
        <div className="fixed inset-0 z-[75] flex items-center justify-center p-2 sm:p-4">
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
            className="relative z-10 w-full max-w-5xl max-h-[92vh] flex flex-col bg-surface border border-textMain/10 rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Top Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-textMain/10 bg-surfaceLight/60 no-print">
              <div>
                <h2 className="text-base sm:text-lg font-bold text-textMain">
                  Executive One-Page Resume
                </h2>
                <p className="text-[11px] sm:text-xs text-textDark">
                  Single-page A4 layout • Export as PDF or PNG Image
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={handleDownloadPDF}
                  disabled={Boolean(downloadingType)}
                  className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-xl text-xs font-semibold bg-primary text-[#ffffff] hover:opacity-90 disabled:opacity-60 transition-opacity shadow-sm"
                >
                  {downloadingType === 'pdf' ? (
                    <Loader2 size={14} className="animate-spin" />
                  ) : (
                    <FileDown size={14} />
                  )}
                  <span>{downloadingType === 'pdf' ? 'Generating PDF...' : 'Download PDF'}</span>
                </button>

                <button
                  onClick={handleDownloadImage}
                  disabled={Boolean(downloadingType)}
                  className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2 rounded-xl text-xs font-semibold bg-secondary text-[#ffffff] hover:opacity-90 disabled:opacity-60 transition-opacity shadow-sm"
                >
                  {downloadingType === 'image' ? (
                    <Loader2 size={14} className="animate-spin" />
                  ) : (
                    <ImageDown size={14} />
                  )}
                  <span>{downloadingType === 'image' ? 'Exporting...' : 'Download Image'}</span>
                </button>

                <button
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-surface border border-textMain/10 text-textMain hover:border-primary/40 transition-colors"
                  title="Print resume"
                >
                  <Printer size={14} />
                  <span className="hidden sm:inline">Print</span>
                </button>

                <button
                  onClick={handleCopyPlainText}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium bg-surface border border-textMain/10 text-textMain hover:border-primary/40 transition-colors"
                  title="Copy plain text"
                >
                  <Copy size={14} />
                  <span className="hidden sm:inline">Copy</span>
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

            {/* Scrollable Preview Viewport */}
            <div className="flex-1 overflow-y-auto p-3 sm:p-6 bg-slate-200/70 dark:bg-slate-950/80 custom-scrollbar">
              {/* Executive One-Page A4 Paper Sheet */}
              <div
                id="printable-resume"
                ref={resumeRef}
                className="mx-auto w-full max-w-[900px] bg-[#ffffff] text-[#0f172a] rounded-xl shadow-2xl border border-[#cbd5e1] overflow-hidden"
              >
                {/* Premium Dark Executive Banner */}
                <div className="bg-gradient-to-r from-[#0f172a] via-[#172554] to-[#1e3a8a] text-[#ffffff] px-5 sm:px-7 py-5">
                  <div
                    id="resume-header-row"
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-[74px] h-[74px] sm:w-[82px] sm:h-[82px] rounded-xl overflow-hidden border-2 border-[#60a5fa]/60 shadow-lg shrink-0 bg-[#1e293b]">
                        <img
                          src="/imagenitheesh.jpg"
                          alt="Nitheesh Y"
                          crossOrigin="anonymous"
                          className="w-full h-full object-cover object-center"
                        />
                      </div>
                      <div>
                        <div className="inline-block px-2 py-0.5 rounded bg-[#3b82f6]/25 border border-[#60a5fa]/40 text-[#bfdbfe] text-[9px] font-bold uppercase tracking-widest mb-1">
                          Student Developer
                        </div>
                        <h1 className="text-2xl sm:text-[26px] font-extrabold tracking-tight text-[#ffffff] leading-none">
                          NITHEESH Y
                        </h1>
                        <p className="text-xs sm:text-[13px] font-medium text-[#93c5fd] mt-1">
                          M.Sc. Software Systems &bull; Kongu Engineering College
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-1 text-[10.5px] text-[#e2e8f0] shrink-0 sm:text-right">
                      <div className="flex items-center sm:justify-end gap-1.5">
                        <MapPin size={11} className="text-[#60a5fa] shrink-0" />
                        <span>Erode, Tamil Nadu, India</span>
                      </div>
                      <div className="flex items-center sm:justify-end gap-1.5">
                        <Mail size={11} className="text-[#60a5fa] shrink-0" />
                        <span>nitheeshyuvaraj0@gmail.com</span>
                      </div>
                      <div className="flex items-center sm:justify-end gap-1.5">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="11"
                          height="11"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="text-[#60a5fa] shrink-0"
                        >
                          <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                          <path d="M9 18c-4.51 2-5-2-7-2" />
                        </svg>
                        <span>github.com/nitheeshy24msc-sys</span>
                      </div>
                      <div className="flex items-center sm:justify-end gap-1.5">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="11"
                          height="11"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="text-[#60a5fa] shrink-0"
                        >
                          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                          <rect width="4" height="12" x="2" y="9" />
                          <circle cx="4" cy="4" r="2" />
                        </svg>
                        <span>linkedin.com/in/nitheesh-msc</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Gradient Accent Divider */}
                <div className="h-1 w-full bg-gradient-to-r from-[#3b82f6] via-[#06b6d4] to-[#8b5cf6]" />

                <div className="p-5 sm:p-6 space-y-4">
                  {/* Profile Summary */}
                  <div className="bg-[#f8fafc] border border-[#e2e8f0] border-l-4 border-l-[#2563eb] px-3.5 py-2.5 rounded-r-lg">
                    <p className="text-[11px] leading-[1.45] text-[#334155]">
                      <span className="font-bold text-[#0f172a]">Profile: </span>
                      M.Sc. Software Systems student at Kongu Engineering College passionate about software development, problem solving, and building practical digital solutions across web technologies, artificial intelligence, application development, and database technologies.
                    </p>
                  </div>

                  {/* Compact Two-Column Body */}
                  <div id="resume-body-grid" className="grid md:grid-cols-12 gap-5">
                    {/* Left Sidebar */}
                    <div className="md:col-span-4 bg-[#f8fafc] border border-[#e2e8f0] rounded-xl p-3.5 space-y-4">
                      {/* Education */}
                      <div>
                        <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#1e3a8a] flex items-center gap-1.5 pb-1 mb-2 border-b border-[#cbd5e1]">
                          <GraduationCap size={13} className="text-[#2563eb]" /> Education
                        </h3>
                        <div className="space-y-2">
                          {education.map((edu) => (
                            <div key={edu.id} className="pb-1.5 border-b border-[#e2e8f0] last:border-none last:pb-0">
                              <div className="font-bold text-[#0f172a] text-[11px] leading-tight">
                                {edu.degree}
                              </div>
                              <div className="text-[10px] font-medium text-[#334155] leading-snug mt-0.5">
                                {edu.institution}
                              </div>
                              <div className="text-[9.5px] text-[#64748b] flex items-center justify-between gap-1 mt-0.5">
                                <span>{edu.location}</span>
                                <span className="font-semibold text-[#1d4ed8] shrink-0">
                                  {edu.period}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Skills */}
                      <div>
                        <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#1e3a8a] flex items-center gap-1.5 pb-1 mb-2 border-b border-[#cbd5e1]">
                          <Code2 size={13} className="text-[#2563eb]" /> Core Skills
                        </h3>
                        <div className="flex flex-wrap gap-1">
                          {allSkills.map((s) => (
                            <span
                              key={s.name}
                              className="px-2 py-0.5 rounded text-[10px] font-semibold bg-[#eff6ff] border border-[#bfdbfe] text-[#1e3a8a]"
                            >
                              {s.name}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Focus Areas */}
                      <div>
                        <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#1e3a8a] flex items-center gap-1.5 pb-1 mb-2 border-b border-[#cbd5e1]">
                          <Compass size={13} className="text-[#2563eb]" /> Focus Areas
                        </h3>
                        <ul className="space-y-1 text-[10px] text-[#334155]">
                          {AREAS_OF_INTEREST.map((area) => (
                            <li key={area} className="flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-[#2563eb] shrink-0" />
                              <span>{area}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Achievements */}
                      <div>
                        <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#1e3a8a] flex items-center gap-1.5 pb-1 mb-2 border-b border-[#cbd5e1]">
                          <Award size={13} className="text-[#2563eb]" /> Achievements
                        </h3>
                        <div className="space-y-2">
                          {achievements.map((a) => (
                            <div
                              key={a.id}
                              className="p-2 rounded-lg bg-[#ffffff] border border-[#e2e8f0]"
                            >
                              <div className="font-bold text-[#0f172a] text-[10.5px] leading-tight">
                                {a.title}
                              </div>
                              <div className="text-[9.5px] font-semibold text-[#1d4ed8] mt-0.5">
                                {a.event}
                              </div>
                              {a.competition && (
                                <div className="text-[9px] text-[#475569] leading-tight mt-0.5">
                                  {a.competition}
                                </div>
                              )}
                              {a.organization && (
                                <div className="text-[9px] text-[#64748b] leading-tight mt-0.5">
                                  {a.organization}
                                </div>
                              )}
                              {a.teamMembers && (
                                <div className="text-[9px] text-[#475569] leading-tight mt-0.5">
                                  <span className="font-semibold">Team:</span> {a.teamMembers.join(', ')}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Right Main Content */}
                    <div className="md:col-span-8 space-y-4">
                      {/* Featured Projects */}
                      <div>
                        <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#1e3a8a] flex items-center gap-1.5 pb-1 mb-2.5 border-b border-[#cbd5e1]">
                          <FolderKanban size={13} className="text-[#2563eb]" /> Featured Projects
                        </h3>
                        <div className="space-y-2.5">
                          {projects.map((p) => (
                            <div
                              key={p.id}
                              className="pb-2 border-b border-[#f1f5f9] last:border-none last:pb-0"
                            >
                              <div className="flex flex-wrap items-baseline justify-between gap-2">
                                <h4 className="font-bold text-[#0f172a] text-[12px] leading-tight">
                                  {p.title}
                                </h4>
                                <span className="text-[9.5px] font-semibold uppercase tracking-wide text-[#1d4ed8]">
                                  {p.event ? `${p.event}${p.organization ? ` • ${p.organization}` : ''}` : p.category}
                                </span>
                              </div>
                              <p className="text-[10.5px] text-[#475569] leading-[1.38] mt-0.5">
                                {p.description}
                              </p>
                              <div className="flex flex-wrap items-center gap-1 mt-1">
                                {p.technologies?.map((tech) => (
                                  <span
                                    key={tech}
                                    className="px-1.5 py-0.5 rounded text-[9px] font-medium bg-[#f1f5f9] text-[#334155] border border-[#e2e8f0]"
                                  >
                                    {tech}
                                  </span>
                                ))}
                                {p.team && (
                                  <span className="text-[9.5px] text-[#64748b] ml-0.5">
                                    &bull; Team:{' '}
                                    {p.team.leader ? `${p.team.leader} (Lead), ` : ''}
                                    {p.team.members?.join(', ')}
                                  </span>
                                )}
                                {p.mentor && (
                                  <span className="text-[9.5px] text-[#64748b] ml-0.5">
                                    &bull; Mentor: {p.mentor}
                                  </span>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Academic Mini Projects (Compact 2x2 Grid) */}
                      <div>
                        <h3 className="text-[11px] font-bold uppercase tracking-wider text-[#1e3a8a] flex items-center gap-1.5 pb-1 mb-2 border-b border-[#cbd5e1]">
                          <Layers3 size={13} className="text-[#2563eb]" /> Academic Mini Projects
                        </h3>
                        <div id="resume-mini-grid" className="grid sm:grid-cols-2 gap-2">
                          {miniProjects.map((mp) => (
                            <div
                              key={mp.id}
                              className="p-2.5 rounded-lg bg-[#f8fafc] border border-[#e2e8f0] flex flex-col justify-between"
                            >
                              <div>
                                <div className="text-[9px] font-semibold uppercase tracking-wider text-[#2563eb]">
                                  {mp.category}
                                </div>
                                <div className="font-bold text-[#0f172a] text-[10.5px] leading-snug mt-0.5">
                                  {mp.title}
                                </div>
                                {mp.description && (
                                  <p className="text-[9.5px] text-[#475569] leading-[1.35] mt-1">
                                    {mp.description}
                                  </p>
                                )}
                              </div>
                              <div className="mt-1.5 pt-1 border-t border-[#e2e8f0] space-y-0.5 text-[9px] text-[#64748b]">
                                {mp.mentor && <div>Mentor: {mp.mentor}</div>}
                                {mp.team?.members?.length > 0 && (
                                  <div>Team: {mp.team.members.join(', ')}</div>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
