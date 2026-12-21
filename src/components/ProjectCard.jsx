import React from 'react';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';

export default function ProjectCard({ project, onClick }) {
  const IconComponent = LucideIcons[project.icon] || LucideIcons.FolderKanban;

  const fallbackDescription = project.mentor
    ? `Academic project guided by ${project.mentor}. Click to view full details.`
    : 'Click to inspect full project details, team, and metadata.';

  return (
    <motion.div
      layoutId={`project-${project.id}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4 }}
      onClick={() => onClick(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick(project);
        }
      }}
      className="glass-card p-6 cursor-pointer group flex flex-col h-full hover:border-primary/30"
    >
      <div className="flex items-start justify-between mb-6">
        <div className="p-3 bg-surfaceLight rounded-xl text-textMuted group-hover:text-primary group-hover:bg-primary/10 transition-colors duration-300">
          <IconComponent size={28} />
        </div>
        <div className="flex items-center gap-2">
          {project.event && (
            <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
              {project.event}
            </span>
          )}
          <div className="p-2 rounded-full bg-surfaceLight opacity-0 group-hover:opacity-100 transition-all duration-300">
            <LucideIcons.ArrowUpRight size={18} className="text-primary" />
          </div>
        </div>
      </div>

      <div className="relative z-10 flex-1 flex flex-col">
        <div className="text-xs font-semibold text-primary/80 uppercase tracking-wider mb-2">
          {project.category}
        </div>
        <h3 className="text-xl font-bold text-textMain mb-3 group-hover:text-primary transition-colors line-clamp-2">
          {project.title}
        </h3>
        <p className="text-textMuted text-sm mb-4 line-clamp-2">
          {project.description || fallbackDescription}
        </p>

        {project.technologies && project.technologies.length > 0 ? (
          <div className="flex flex-wrap gap-2 mt-auto">
            {project.technologies.slice(0, 3).map((tech) => (
              <span
                key={tech}
                className="text-xs font-medium px-2 py-1 bg-surface border border-textMain/10 rounded-md text-textDark"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 3 && (
              <span className="text-xs font-medium px-2 py-1 bg-surface border border-textMain/10 rounded-md text-textDark">
                +{project.technologies.length - 3}
              </span>
            )}
          </div>
        ) : project.team?.members?.length ? (
          <div className="mt-auto pt-3 border-t border-textMain/5 text-xs text-textDark flex items-center gap-1.5">
            <LucideIcons.Users size={13} className="text-primary" />
            <span>Team of {project.team.members.length + (project.team.leader ? 1 : 0)}</span>
          </div>
        ) : null}
      </div>
    </motion.div>
  );
}
