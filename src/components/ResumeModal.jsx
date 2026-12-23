import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Printer,
  Copy,
  FileDown,
  ImageDown,
  Loader2,
} from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';
import { education } from '../data/education';
import { projects, miniProjects } from '../data/projects';
import { achievements } from '../data/achievements';
import { allSkills } from '../data/skills';

const FOCUS_AREAS = [
  'Web Development',
  'Artificial Intelligence',
  'Application Development',
  'Database Technologies',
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
          clonedResume.style.width = '794px';
          clonedResume.style.maxWidth = '794px';
          clonedResume.style.padding = '36px 40px';
          clonedResume.style.borderRadius = '0px';
          clonedResume.style.boxShadow = 'none';
          clonedResume.style.border = 'none';
          clonedResume.style.backgroundColor = '#ffffff';
        }
        const clonedHeader = clonedDoc.getElementById('resume-header-row');
        if (clonedHeader) {
          clonedHeader.style.display = 'flex';
          clonedHeader.style.flexDirection = 'row';
          clonedHeader.style.alignItems = 'center';
          clonedHeader.style.justifyContent = 'space-between';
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
      addToast('Resume downloaded as PNG image!', 'success');
    } catch {
      addToast('Failed to export resume image. Please try Print.', 'error');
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
      const margin = 6;
      const availWidth = pageWidth - margin * 2;
      const availHeight = pageHeight - margin * 2;

      const ratio = Math.min(availWidth / canvas.width, availHeight / canvas.height);
      const renderWidth = canvas.width * ratio;
      const renderHeight = canvas.height * ratio;
      const offsetX = (pageWidth - renderWidth) / 2;

      pdf.addImage(imgData, 'PNG', offsetX, margin, renderWidth, renderHeight);
      pdf.save('Nitheesh_Y_Resume.pdf');
      addToast('One-page resume downloaded as PDF!', 'success');
    } catch {
      addToast('Failed to export PDF. Please try Print.', 'error');
    } finally {
      setDownloadingType(null);
    }
  };

  const handleCopyPlainText = () => {
    const text = [
      'NITHEESH Y',
      'M.Sc. Software Systems Student | Student Developer',
      'Erode, Tamil Nadu, India | nitheeshyuvaraj0@gmail.com | github.com/nitheeshy24msc-sys | linkedin.com/in/nitheesh-msc',
      '',
      'SUMMARY',
      'M.Sc. Software Systems student at Kongu Engineering College with hands-on experience building full-stack web and AI-driven applications. Strong foundation in programming, problem solving, and collaborative software development.',
      '',
      'EDUCATION',
      ...education.map((e) => `${e.degree} — ${e.institution}, ${e.location} (${e.period})`),
      '',
      'SKILLS',
      `Core: ${allSkills.map((s) => s.name).join(', ')}`,
      `Focus Areas: ${FOCUS_AREAS.join(', ')}`,
      '',
      'PROJECTS',
      ...projects.map(
        (p) =>
          `- ${p.title}: ${p.description}${p.technologies?.length ? ` [${p.technologies.join(', ')}]` : ''}`
      ),
      '',
      'MINI PROJECTS',
      ...miniProjects.map((mp) => `- ${mp.title}${mp.description ? `: ${mp.description}` : ''}`),
      '',
      'ACHIEVEMENTS',
      ...achievements.map((a) => `- ${a.title} (${a.event}${a.organization ? `, ${a.organization}` : ''})`),
    ].join('\n');

    copyToClipboard(text, 'Resume copied to clipboard!');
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
            className="relative z-10 w-full max-w-4xl max-h-[92vh] flex flex-col bg-surface border border-textMain/10 rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Top Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 border-b border-textMain/10 bg-surfaceLight/60 no-print">
              <div>
                <h2 className="text-base sm:text-lg font-bold text-textMain">Interview Resume (1 Page)</h2>
                <p className="text-[11px] sm:text-xs text-textDark">
                  Clean, concise A4 CV ready for interviews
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
              {/* Classic Clean One-Page Interview Resume */}
              <div
                id="printable-resume"
                ref={resumeRef}
                className="mx-auto w-full max-w-[794px] bg-[#ffffff] text-[#111827] px-6 py-7 sm:px-10 sm:py-9 rounded-lg shadow-xl border border-[#e5e7eb] space-y-4"
              >
                {/* Header */}
                <div
                  id="resume-header-row"
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-3.5 border-b-2 border-[#111827]"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-lg overflow-hidden border border-[#cbd5e1] shrink-0 bg-[#f8fafc]">
                      <img
                        src="/imagenitheesh.jpg"
                        alt="Nitheesh Y"
                        crossOrigin="anonymous"
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                    <div>
                      <h1 className="text-2xl font-extrabold tracking-tight text-[#0f172a] leading-none">
                        NITHEESH Y
                      </h1>
                      <p className="text-xs sm:text-[13px] font-semibold text-[#1e3a8a] mt-1">
                        Student Developer &bull; M.Sc. Software Systems
                      </p>
                      <p className="text-[11px] text-[#475569] mt-0.5">
                        Erode, Tamil Nadu, India
                      </p>
                    </div>
                  </div>

                  <div className="text-[11px] text-[#334155] space-y-0.5 sm:text-right shrink-0">
                    <div className="font-medium text-[#0f172a]">nitheeshyuvaraj0@gmail.com</div>
                    <div>github.com/nitheeshy24msc-sys</div>
                    <div>linkedin.com/in/nitheesh-msc</div>
                  </div>
                </div>

                {/* Professional Summary */}
                <section>
                  <h2 className="text-[11px] font-bold uppercase tracking-widest text-[#1e3a8a] border-b border-[#cbd5e1] pb-0.5 mb-1.5">
                    Summary
                  </h2>
                  <p className="text-[11px] leading-[1.45] text-[#334155]">
                    M.Sc. Software Systems student at Kongu Engineering College with hands-on experience building full-stack web and AI-driven applications. Strong foundation in programming, problem solving, and collaborative software development.
                  </p>
                </section>

                {/* Education */}
                <section>
                  <h2 className="text-[11px] font-bold uppercase tracking-widest text-[#1e3a8a] border-b border-[#cbd5e1] pb-0.5 mb-1.5">
                    Education
                  </h2>
                  <div className="space-y-1">
                    {education.map((edu) => (
                      <div
                        key={edu.id}
                        className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-0.5 text-[11px]"
                      >
                        <div>
                          <span className="font-bold text-[#0f172a]">{edu.degree}</span>
                          <span className="text-[#475569]">
                            {' '}
                            &mdash; {edu.institution}, {edu.location}
                          </span>
                        </div>
                        <span className="font-semibold text-[#334155] shrink-0 text-[10.5px]">
                          {edu.period}
                        </span>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Skills */}
                <section>
                  <h2 className="text-[11px] font-bold uppercase tracking-widest text-[#1e3a8a] border-b border-[#cbd5e1] pb-0.5 mb-1.5">
                    Skills
                  </h2>
                  <div className="space-y-1 text-[11px] text-[#334155]">
                    <div>
                      <span className="font-bold text-[#0f172a]">Core & Creative: </span>
                      <span>{allSkills.map((s) => s.name).join(' • ')}</span>
                    </div>
                    <div>
                      <span className="font-bold text-[#0f172a]">Focus Areas: </span>
                      <span>{FOCUS_AREAS.join(' • ')}</span>
                    </div>
                  </div>
                </section>

                {/* Key Projects */}
                <section>
                  <h2 className="text-[11px] font-bold uppercase tracking-widest text-[#1e3a8a] border-b border-[#cbd5e1] pb-0.5 mb-1.5">
                    Projects
                  </h2>
                  <div className="space-y-2">
                    {projects.map((p) => (
                      <div key={p.id} className="text-[11px]">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="font-bold text-[#0f172a]">
                            {p.title}
                            {p.team?.leader ? (
                              <span className="font-medium text-[#475569]">
                                {' '}
                                (Team Lead{p.event ? `, ${p.event}` : ''})
                              </span>
                            ) : p.event ? (
                              <span className="font-medium text-[#475569]"> ({p.event})</span>
                            ) : null}
                          </span>
                          {p.technologies?.length > 0 && (
                            <span className="text-[10px] font-medium text-[#1e3a8a]">
                              {p.technologies.join(', ')}
                            </span>
                          )}
                        </div>
                        <p className="text-[#334155] leading-[1.38] mt-0.5">{p.description}</p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Academic Mini Projects */}
                <section>
                  <h2 className="text-[11px] font-bold uppercase tracking-widest text-[#1e3a8a] border-b border-[#cbd5e1] pb-0.5 mb-1.5">
                    Academic Mini Projects
                  </h2>
                  <ul className="space-y-1 text-[11px] text-[#334155]">
                    {miniProjects.map((mp) => (
                      <li key={mp.id} className="leading-[1.38]">
                        <span className="font-bold text-[#0f172a]">{mp.title}</span>
                        {mp.description ? (
                          <span> &mdash; {mp.description}</span>
                        ) : (
                          <span> &mdash; {mp.category}</span>
                        )}
                      </li>
                    ))}
                  </ul>
                </section>

                {/* Achievements */}
                <section>
                  <h2 className="text-[11px] font-bold uppercase tracking-widest text-[#1e3a8a] border-b border-[#cbd5e1] pb-0.5 mb-1.5">
                    Achievements
                  </h2>
                  <ul className="space-y-1 text-[11px] text-[#334155]">
                    {achievements.map((a) => (
                      <li key={a.id} className="leading-[1.38]">
                        <span className="font-bold text-[#0f172a]">{a.title}</span>
                        <span>
                          {' '}
                          &mdash; {a.event}
                          {a.competition ? `, ${a.competition}` : ''}
                          {a.organization ? `, ${a.organization}` : ''}
                        </span>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
