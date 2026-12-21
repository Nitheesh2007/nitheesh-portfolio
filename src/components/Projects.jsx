import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { projects } from '../data/projects';
import ProjectCard from './ProjectCard';
import { Search, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export default function Projects() {
  const { setSelectedProject } = usePortfolio();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTech, setSelectedTech] = useState('All');

  const techOptions = useMemo(() => {
    const set = new Set(['All']);
    projects.forEach((p) => {
      p.technologies?.forEach((t) => set.add(t));
    });
    return Array.from(set);
  }, []);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return projects.filter((p) => {
      const matchesTech = selectedTech === 'All' || p.technologies?.includes(selectedTech);
      const matchesQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q) ||
        p.technologies?.some((t) => t.toLowerCase().includes(q)) ||
        p.event?.toLowerCase().includes(q);
      return matchesTech && matchesQuery;
    });
  }, [searchQuery, selectedTech]);

  return (
    <section id="projects" className="py-16 md:py-24 relative px-4 sm:px-6 bg-surface/30 overflow-x-clip">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h2 className="text-3xl md:text-4xl font-bold">
                Featured <span className="text-primary">Projects</span>
              </h2>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary/10 text-primary border border-primary/20">
                {filteredProjects.length}
              </span>
            </div>
            <div className="w-20 h-1 bg-primary rounded-full" />
          </div>

          <div className="relative w-full md:w-72">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-textDark" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search featured projects..."
              className="w-full pl-10 pr-8 py-2.5 rounded-xl bg-surface border border-textMain/10 text-sm text-textMain placeholder:text-textDark focus:outline-none focus:border-primary"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-textDark hover:text-textMain"
                aria-label="Clear project search"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </motion.div>

        {/* Tech Tag Filter Chips */}
        <div className="flex flex-wrap gap-2 mb-8">
          {techOptions.map((tech) => {
            const active = selectedTech === tech;
            return (
              <button
                key={tech}
                onClick={() => setSelectedTech(tech)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                  active
                    ? 'bg-primary text-[#ffffff] border-primary'
                    : 'bg-surface/60 text-textMuted border-textMain/10 hover:text-textMain hover:border-textMain/20'
                }`}
              >
                {tech}
              </button>
            );
          })}
        </div>

        {filteredProjects.length === 0 ? (
          <div className="glass-card p-10 text-center text-textMuted text-sm">
            No featured projects match your current filter.
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-8">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onClick={setSelectedProject}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
