import React, { useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  X,
  Users,
  UserRoundCheck,
  GraduationCap,
  CalendarDays,
  Building2,
  Code2,
  ChevronLeft,
  ChevronRight,
  Share2,
  Copy,
} from 'lucide-react';
import { projects, miniProjects } from '../data/projects';
import { usePortfolio } from '../context/PortfolioContext';

export default function ProjectModal({ project, onClose }) {
  const { setSelectedProject, copyToClipboard } = usePortfolio();

  const allProjects = useMemo(() => [...projects, ...miniProjects], []);
  const currentIndex = allProjects.findIndex((p) => p.id === project.id);

  const goPrev = () => {
    if (currentIndex === -1) return;
    const prevIdx = (currentIndex - 1 + allProjects.length) % allProjects.length;
    setSelectedProject(allProjects[prevIdx]);
  };

  const goNext = () => {
    if (currentIndex === -1) return;
    const nextIdx = (currentIndex + 1) % allProjects.length;
    setSelectedProject(allProjects[nextIdx]);
  };

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const prevHash = window.location.hash;
    window.history.replaceState(null, '', `#project=${project.id}`);

    const onKeyDown = (e) => {
      if (e.key === 'ArrowLeft') goPrev();
      else if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', onKeyDown);
      if (window.location.hash === `#project=${project.id}`) {
        window.history.replaceState(null, '', prevHash && !prevHash.startsWith('#project=') ? prevHash : window.location.pathname);
      }
    };
  }, [project.id]);

  const handleShare = () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#project=${project.id}`;
    copyToClipboard(shareUrl, 'Project link copied to clipboard!');
  };

  const handleCopySummary = () => {
    const lines = [
      `${project.title} (${project.category})`,
      project.description || '',
      project.technologies?.length ? `Tech: ${project.technologies.join(', ')}` : '',
      project.mentor ? `Mentor: ${project.mentor}` : '',
      project.event ? `Event: ${project.event}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    copyToClipboard(lines, 'Project summary copied!');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-background/80 backdrop-blur-sm"
      />

      <motion.div
        layoutId={`project-${project.id}`}
        initial={{ opacity: 0, scale: 0.92, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.92, y: 20 }}
        className="relative w-full max-w-3xl max-h-[85vh] overflow-y-auto glass-card bg-surface/95 backdrop-blur-xl border border-textMain/10 shadow-2xl z-10 custom-scrollbar"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Top Toolbar */}
        <div className="sticky top-0 flex items-center justify-between gap-2 px-6 py-4 bg-surface/90 backdrop-blur-md border-b border-textMain/10 z-20">
          <div className="flex items-center gap-1.5">
            <button
              onClick={goPrev}
              className="p-2 bg-surfaceLight border border-textMain/10 rounded-lg text-textMuted hover:text-textMain transition-colors"
              title="Previous project (←)"
              aria-label="Previous project"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={goNext}
              className="p-2 bg-surfaceLight border border-textMain/10 rounded-lg text-textMuted hover:text-textMain transition-colors"
              title="Next project (→)"
              aria-label="Next project"
            >
              <ChevronRight size={16} />
            </button>
            <span className="text-xs text-textDark ml-1 font-mono">
              {currentIndex + 1} / {allProjects.length}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopySummary}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-surfaceLight border border-textMain/10 rounded-lg text-xs font-medium text-textMuted hover:text-textMain transition-colors"
              title="Copy project summary"
            >
              <Copy size={13} /> <span className="hidden sm:inline">Summary</span>
            </button>
            <button
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-surfaceLight border border-textMain/10 rounded-lg text-xs font-medium text-textMuted hover:text-textMain transition-colors"
              title="Copy shareable link"
            >
              <Share2 size={13} /> <span className="hidden sm:inline">Share</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 bg-surfaceLight border border-textMain/10 rounded-full text-textMuted hover:text-textMain transition-colors"
              aria-label="Close modal"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="p-6 md:p-8">
          <div className="text-sm font-semibold text-primary/80 uppercase tracking-wider mb-2">
            {project.category}
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-textMain mb-6">{project.title}</h2>

          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-textMain mb-2">Description</h3>
              <p className="text-textMuted leading-relaxed">
                {project.description ||
                  (project.mentor
                    ? `Academic mini project developed under the mentorship of ${project.mentor}.`
                    : 'Software development project built as part of M.Sc. Software Systems coursework.')}
              </p>
            </div>

            {project.technologies && project.technologies.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-textMain mb-3 flex items-center gap-2">
                  <Code2 size={18} className="text-primary" /> Technologies
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 bg-primary/10 border border-primary/20 text-primary rounded-lg text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-6 pt-4 border-t border-textMain/10">
              {project.team && (
                <div>
                  <h3 className="text-lg font-semibold text-textMain mb-3 flex items-center gap-2">
                    <Users size={18} className="text-secondary" /> Team
                  </h3>
                  <div className="space-y-2">
                    {project.team.leader && (
                      <div className="flex items-center gap-2 text-sm text-textMuted">
                        <UserRoundCheck size={16} className="text-secondary/70" />
                        <span className="text-textMain font-medium">{project.team.leader}</span> (Leader)
                      </div>
                    )}
                    {project.team.members &&
                      project.team.members.map((member) => (
                        <div key={member} className="flex items-center gap-2 text-sm text-textMuted pl-6">
                          <span className="w-1.5 h-1.5 rounded-full bg-secondary/50" />
                          {member}
                        </div>
                      ))}
                  </div>
                </div>
              )}

              <div className="space-y-4">
                {project.mentor && (
                  <div>
                    <h3 className="text-sm font-semibold text-textMain mb-1 flex items-center gap-2">
                      <GraduationCap size={16} className="text-tertiary" /> Mentor
                    </h3>
                    <p className="text-sm text-textMuted pl-6">{project.mentor}</p>
                  </div>
                )}

                {project.event && (
                  <div>
                    <h3 className="text-sm font-semibold text-textMain mb-1 flex items-center gap-2">
                      <CalendarDays size={16} className="text-accent" /> Event
                    </h3>
                    <p className="text-sm text-textMuted pl-6">{project.event}</p>
                  </div>
                )}

                {project.organization && (
                  <div>
                    <h3 className="text-sm font-semibold text-textMain mb-1 flex items-center gap-2">
                      <Building2 size={16} className="text-orange-400" /> Organization
                    </h3>
                    <p className="text-sm text-textMuted pl-6">{project.organization}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
