import React from 'react';
import { motion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';

export default function ProjectCard({ project, onClick }) {
  const IconComponent = LucideIcons[project.icon];
  
  return (
    <motion.div
      layoutId={`project-${project.id}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.4 }}
      onClick={() => onClick(project)}
      className="glass-card p-6 cursor-pointer group flex flex-col h-full"
    >
      <div className="flex items-start justify-between mb-6">
        <div className="p-3 bg-surfaceLight rounded-xl text-textMuted group-hover:text-primary transition-colors duration-300">
          {IconComponent && <IconComponent size={28} />}
        </div>
        <div className="p-2 rounded-full bg-surfaceLight opacity-0 group-hover:opacity-100 transition-all duration-300">
          <LucideIcons.ArrowUpRight size={20} className="text-primary" />
        </div>
      </div>

      <div className="relative z-10">
        <div className="text-xs font-semibold text-primary/80 uppercase tracking-wider mb-2">
          {project.category}
        </div>
        <h3 className="text-xl font-bold text-textMain mb-3 group-hover:text-primary transition-colors line-clamp-1">{project.title}</h3>
        <p className="text-textMuted text-sm mb-4 line-clamp-2">{project.description}</p>
        
        {project.technologies && project.technologies.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-auto">
            {project.technologies.slice(0, 3).map(tech => (
              <span key={tech} className="text-xs font-medium px-2 py-1 bg-surface border border-white/10 rounded-md text-textDark">
                {tech}
              </span>
            ))}
            {project.technologies.length > 3 && (
              <span className="text-xs font-medium px-2 py-1 bg-surface border border-white/10 rounded-md text-textDark">
                +{project.technologies.length - 3}
              </span>
            )}
          </div>
        )}
      </div>
    </motion.div>
  );
}
