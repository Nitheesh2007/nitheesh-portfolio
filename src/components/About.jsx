import React from 'react';
import { motion } from 'framer-motion';
import { Code2, GraduationCap, Building2, MapPin, Copy, Compass, Layers, Trophy, Cpu } from 'lucide-react';
import { projects, miniProjects } from '../data/projects';
import { achievements } from '../data/achievements';
import { allSkills } from '../data/skills';
import { usePortfolio } from '../context/PortfolioContext';

export default function About() {
  const { copyToClipboard, scrollToSection } = usePortfolio();

  const cards = [
    { title: 'Student Developer', subtitle: 'Passionate Software Builder', icon: Code2 },
    { title: 'M.Sc. Software Systems', subtitle: '2024 – 2029 Integrated Program', icon: GraduationCap },
    { title: 'Kongu Engineering College', subtitle: 'Perundurai, Erode', icon: Building2 },
    { title: 'Erode, Tamil Nadu', subtitle: 'India (IST)', icon: MapPin },
  ];

  const stats = [
    {
      label: 'Projects Built',
      value: `${projects.length + miniProjects.length}`,
      detail: `${projects.length} Main • ${miniProjects.length} Mini`,
      icon: Layers,
      action: () => scrollToSection('projects'),
    },
    {
      label: 'Achievements',
      value: `${achievements.length}`,
      detail: '2 Prizes • 1 World Record',
      icon: Trophy,
      action: () => scrollToSection('achievements'),
    },
    {
      label: 'Skills & Tech',
      value: `${allSkills.length}`,
      detail: 'Languages, Web & AI',
      icon: Cpu,
      action: () => scrollToSection('skills'),
    },
    {
      label: 'Current Track',
      value: 'M.Sc.',
      detail: 'Software Systems',
      icon: GraduationCap,
      action: () => scrollToSection('education'),
    },
  ];

  const focusAreas = [
    'Web Development',
    'Artificial Intelligence',
    'Application Development',
    'Database Technologies',
    'Problem Solving',
  ];

  return (
    <section id="about" className="py-16 md:py-24 relative px-4 sm:px-6 overflow-x-clip">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
        >
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-2">
              About <span className="text-primary">Me</span>
            </h2>
            <div className="w-20 h-1 bg-primary rounded-full" />
          </div>

          <button
            onClick={() =>
              copyToClipboard(
                'Nitheesh Y — Student Developer pursuing M.Sc. Software Systems at Kongu Engineering College, Erode. Email: nitheeshyuvaraj0@gmail.com',
                'Short bio copied to clipboard!'
              )
            }
            className="inline-flex items-center gap-2 self-start sm:self-auto px-3.5 py-2 rounded-xl text-xs font-medium bg-surfaceLight/70 border border-textMain/10 text-textMuted hover:text-primary hover:border-primary/30 transition-colors"
          >
            <Copy size={14} /> Copy Quick Bio
          </button>
        </motion.div>

        {/* Computed Snapshot Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
          {stats.map((stat, idx) => (
            <motion.button
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              onClick={stat.action}
              className="glass-card p-5 text-left group hover:border-primary/30 transition-all"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-textDark uppercase tracking-wider">{stat.label}</span>
                <stat.icon size={16} className="text-primary group-hover:scale-110 transition-transform" />
              </div>
              <div className="text-2xl md:text-3xl font-extrabold text-textMain group-hover:text-primary transition-colors">
                {stat.value}
              </div>
              <div className="text-xs text-textMuted mt-1">{stat.detail}</div>
            </motion.button>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="space-y-6 text-textMuted text-base sm:text-lg leading-relaxed relative min-w-0"
          >
            <p className="relative z-10">
              I am Nitheesh Y, a Student Developer currently pursuing M.Sc. Software Systems at Kongu Engineering College. I am passionate about software development, modern technologies, and building practical digital solutions.
            </p>
            <p className="relative z-10">
              I enjoy learning new technologies, developing projects, participating in technical activities, and turning ideas into useful applications. I continuously work on improving my programming and problem-solving skills while exploring areas such as web development, artificial intelligence, application development, and database technologies.
            </p>

            {/* Focus Areas */}
            <div className="pt-2">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-textDark mb-3">
                <Compass size={14} className="text-primary" /> Areas of Interest
              </div>
              <div className="flex flex-wrap gap-2">
                {focusAreas.map((area) => (
                  <span
                    key={area}
                    className="px-3 py-1.5 rounded-full text-xs font-medium bg-primary/10 border border-primary/20 text-primary"
                  >
                    {area}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-4">
            {cards.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.4, delay: 0.2 + index * 0.08 }}
                className="glass-card p-6 flex flex-col items-start gap-3 group hover:border-primary/25"
              >
                <div className="p-3 bg-surfaceLight rounded-xl text-textMuted group-hover:text-primary group-hover:bg-primary/10 transition-colors duration-300">
                  <card.icon size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-textMain relative z-10">{card.title}</h3>
                  <p className="text-xs text-textDark mt-1">{card.subtitle}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
