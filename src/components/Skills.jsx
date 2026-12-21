import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { allSkills, skillCategories } from '../data/skills';
import { projects, miniProjects } from '../data/projects';
import * as LucideIcons from 'lucide-react';
import { Search, ArrowUpRight, Sparkles, X } from 'lucide-react';
import { usePortfolio } from '../context/PortfolioContext';

export default function Skills() {
  const { setSelectedProject } = usePortfolio();
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSkill, setSelectedSkill] = useState(null);

  const filteredSkills = useMemo(() => {
    return allSkills.filter((skill) => {
      const matchesCat = activeCategory === 'All' || skill.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        skill.name.toLowerCase().includes(q) ||
        skill.tag.toLowerCase().includes(q) ||
        skill.category.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  // Find projects that mention the selected skill
  const relatedProjects = useMemo(() => {
    if (!selectedSkill) return [];
    const nameLower = selectedSkill.name.toLowerCase();
    const all = [...projects, ...miniProjects];
    return all.filter((p) => {
      const inTech = p.technologies?.some((t) => t.toLowerCase().includes(nameLower) || nameLower.includes(t.toLowerCase()));
      const inDesc = p.description?.toLowerCase().includes(nameLower);
      const inTitle = p.title?.toLowerCase().includes(nameLower);
      if (nameLower === 'ai/ml' || nameLower === 'openai api') {
        return inTech || p.title.toLowerCase().includes('ai') || p.description?.toLowerCase().includes('ai');
      }
      return inTech || inDesc || inTitle;
    });
  }, [selectedSkill]);

  return (
    <section id="skills" className="py-16 md:py-24 relative px-4 sm:px-6 bg-surface/30 overflow-x-clip">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-2">
              My <span className="text-primary">Skills</span>
            </h2>
            <div className="w-20 h-1 bg-primary rounded-full mb-3" />
            <p className="text-textMuted text-sm">
              Click any skill to inspect its focus area and related projects.
            </p>
          </div>

          {/* Search input */}
          <div className="relative w-full md:w-64">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-textDark" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Filter skills..."
              className="w-full pl-10 pr-8 py-2.5 rounded-xl bg-surface border border-textMain/10 text-sm text-textMain placeholder:text-textDark focus:outline-none focus:border-primary"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-textDark hover:text-textMain"
                aria-label="Clear skill search"
              >
                <X size={14} />
              </button>
            )}
          </div>
        </motion.div>

        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2 mb-8">
          {skillCategories.map((cat) => {
            const isActive = activeCategory === cat;
            const count =
              cat === 'All'
                ? allSkills.length
                : allSkills.filter((s) => s.category === cat).length;

            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs md:text-sm font-medium transition-all flex items-center gap-2 border ${
                  isActive
                    ? 'bg-primary text-[#ffffff] border-primary shadow-sm'
                    : 'bg-surface/60 text-textMuted border-textMain/10 hover:text-textMain hover:border-textMain/20'
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`px-1.5 py-0.5 rounded-md text-[10px] ${
                    isActive ? 'bg-[#ffffff]/20 text-[#ffffff]' : 'bg-surfaceLight text-textDark'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        {filteredSkills.length === 0 ? (
          <div className="glass-card p-10 text-center text-textMuted text-sm">
            No skills match "{searchQuery}".
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredSkills.map((skill, index) => {
              const IconComponent = LucideIcons[skill.icon] || LucideIcons.Code2;
              const isSelected = selectedSkill?.name === skill.name;

              return (
                <motion.button
                  key={skill.name}
                  type="button"
                  onClick={() => setSelectedSkill(isSelected ? null : skill)}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.3, delay: Math.min(index * 0.04, 0.3) }}
                  className={`glass-card p-5 flex items-center gap-4 group text-left transition-all ${
                    isSelected ? 'border-primary bg-primary/10 shadow-md' : 'hover:border-primary/30'
                  }`}
                >
                  <div
                    className={`p-3 rounded-xl transition-colors duration-300 shrink-0 ${
                      isSelected
                        ? 'bg-primary text-[#ffffff]'
                        : 'bg-surfaceLight text-textMuted group-hover:text-primary group-hover:bg-primary/10'
                    }`}
                  >
                    <IconComponent size={22} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold text-textMain text-sm md:text-base truncate">{skill.name}</h3>
                    <p className="text-xs text-textDark truncate">{skill.tag}</p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        )}

        {/* Selected Skill Inspector Drawer */}
        <AnimatePresence>
          {selectedSkill && (
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="mt-6 glass-panel rounded-2xl p-6 border border-primary/25"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-primary mb-1">
                    <Sparkles size={13} /> {selectedSkill.category}
                  </div>
                  <h3 className="text-xl font-bold text-textMain">
                    {selectedSkill.name} <span className="text-sm font-normal text-textMuted">— {selectedSkill.tag}</span>
                  </h3>
                </div>
                <button
                  onClick={() => setSelectedSkill(null)}
                  className="p-1.5 rounded-lg text-textMuted hover:text-textMain hover:bg-surfaceLight transition-colors"
                  aria-label="Close skill detail"
                >
                  <X size={16} />
                </button>
              </div>

              {relatedProjects.length > 0 ? (
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-textDark mb-3">
                    Applied In ({relatedProjects.length})
                  </p>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                    {relatedProjects.map((proj) => (
                      <button
                        key={proj.id}
                        onClick={() => setSelectedProject(proj)}
                        className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-surfaceLight/60 border border-textMain/10 hover:border-primary/40 text-left group transition-all"
                      >
                        <div className="min-w-0">
                          <div className="text-sm font-semibold text-textMain truncate group-hover:text-primary transition-colors">
                            {proj.title}
                          </div>
                          <div className="text-[11px] text-textDark">{proj.category}</div>
                        </div>
                        <ArrowUpRight size={15} className="text-textMuted group-hover:text-primary shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <p className="text-sm text-textMuted">
                  Core foundational skill practiced across coursework, problem solving, and technical competitions.
                </p>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
