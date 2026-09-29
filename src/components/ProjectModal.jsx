import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, Users, UserRoundCheck, GraduationCap, CalendarDays, Building2, Code2, ArrowUpRight } from 'lucide-react';

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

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
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative w-full max-w-3xl max-h-[85vh] overflow-y-auto glass-card bg-surfaceLight/95 backdrop-blur-xl border border-white/10 shadow-2xl z-10 custom-scrollbar"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 right-0 flex justify-end p-4 z-20">
          <button 
            onClick={onClose}
            className="p-2 bg-surface border border-white/10 rounded-full text-textMuted hover:text-white hover:bg-surfaceLight transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-8 pb-8 -mt-6">
          <div className="text-sm font-semibold text-primary/80 uppercase tracking-wider mb-2">
            {project.category}
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-textMain mb-6">{project.title}</h2>
          
          <div className="space-y-6">
            {project.description && (
              <div>
                <h3 className="text-lg font-semibold text-textMain mb-2">Description</h3>
                <p className="text-textMuted leading-relaxed">{project.description}</p>
              </div>
            )}

            {project.technologies && project.technologies.length > 0 && (
              <div>
                <h3 className="text-lg font-semibold text-textMain mb-3 flex items-center gap-2">
                  <Code2 size={18} className="text-primary" /> Technologies
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map(tech => (
                    <span key={tech} className="px-3 py-1.5 bg-primary/10 border border-primary/20 text-primary rounded-lg text-sm font-medium">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-6 pt-4 border-t border-white/5">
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
                    {project.team.members && project.team.members.map(member => (
                      <div key={member} className="flex items-center gap-2 text-sm text-textMuted pl-6">
                        <span className="w-1.5 h-1.5 rounded-full bg-secondary/50"></span>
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
      <style dangerouslySetInnerHTML={{__html: `
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255,255,255,0.1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255,255,255,0.2);
        }
      `}} />
    </div>
  );
}
