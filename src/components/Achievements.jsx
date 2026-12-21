import React from 'react';
import { motion } from 'framer-motion';
import { achievements } from '../data/achievements';
import * as LucideIcons from 'lucide-react';
import { Sparkles, Users } from 'lucide-react';

export default function Achievements() {
  return (
    <section id="achievements" className="py-16 md:py-24 relative px-4 sm:px-6 bg-surface/30 overflow-x-clip">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="mb-12 flex flex-col items-center text-center relative"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2">
            My <span className="text-primary">Achievements</span>
          </h2>
          <div className="w-20 h-1 bg-primary rounded-full mx-auto mb-4" />
          <p className="text-textMuted text-sm max-w-xl">
            Recognition from technical competitions, paper presentations, and community milestones.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* SVG Definitions for Gradients */}
          <svg width="0" height="0" className="absolute">
            <defs>
              <linearGradient id="trophy-grad-0" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#FCD34D" />
                <stop offset="50%" stopColor="#F59E0B" />
                <stop offset="100%" stopColor="#B45309" />
              </linearGradient>
              <linearGradient id="trophy-grad-1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#93C5FD" />
                <stop offset="50%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#1D4ED8" />
              </linearGradient>
              <linearGradient id="trophy-grad-2" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#6EE7B7" />
                <stop offset="50%" stopColor="#10B981" />
                <stop offset="100%" stopColor="#047857" />
              </linearGradient>
            </defs>
          </svg>

          {achievements.map((achievement, index) => {
            const IconComponent = LucideIcons[achievement.icon] || LucideIcons.Trophy;
            const isHighlight = achievement.highlight;
            const gradId = `trophy-grad-${index % 3}`;
            const glowColors = ['rgba(245,158,11,0.4)', 'rgba(59,130,246,0.4)', 'rgba(16,185,129,0.4)'];

            return (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`glass-card p-8 flex flex-col items-center text-center group relative overflow-hidden ${
                  isHighlight ? 'border-primary/30 bg-primary/5' : ''
                }`}
              >
                <div className="absolute inset-0 bg-gradient-to-b from-textMain/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {isHighlight && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-primary/15 text-primary border border-primary/25 mb-4 relative z-10">
                    <Sparkles size={12} /> 1st Place Winner
                  </span>
                )}

                {/* Trophy/Icon Container */}
                <div className="relative mb-6 mt-1">
                  <div
                    className="absolute inset-0 rounded-full blur-xl scale-150 transition-all duration-500 group-hover:opacity-70 opacity-40"
                    style={{ backgroundColor: glowColors[index % 3].replace('0.4', '0.2') }}
                  />
                  <motion.div
                    animate={{ rotateY: 360, y: [0, -8, 0] }}
                    transition={{
                      rotateY: { duration: 5, repeat: Infinity, ease: 'linear' },
                      y: { duration: 2.5, repeat: Infinity, ease: 'easeInOut', delay: index * 0.2 },
                    }}
                    className="relative z-10 drop-shadow-xl"
                  >
                    <IconComponent
                      size={56}
                      stroke={`url(#${gradId})`}
                      strokeWidth={1.5}
                      fill={`url(#${gradId})`}
                      fillOpacity={0.2}
                      style={{ filter: `drop-shadow(0 0 12px ${glowColors[index % 3]})` }}
                      className="group-hover:scale-110 transition-transform duration-300"
                    />
                  </motion.div>
                </div>

                <h3 className="text-xl font-bold mb-2 text-textMain relative z-10">
                  {achievement.title}
                </h3>

                {achievement.event && (
                  <p className="text-primary text-sm mb-1 font-semibold relative z-10">
                    {achievement.event}
                  </p>
                )}
                {achievement.competition && (
                  <p className="text-textMuted text-xs mb-2 relative z-10">{achievement.competition}</p>
                )}
                {achievement.organization && (
                  <p className="text-textDark text-xs italic relative z-10">{achievement.organization}</p>
                )}

                {achievement.teamMembers && (
                  <div className="mt-5 pt-4 border-t border-textMain/10 w-full relative z-10">
                    <p className="text-xs text-textDark mb-1 flex items-center justify-center gap-1.5">
                      <Users size={13} className="text-primary" /> Team
                    </p>
                    <p className="text-sm font-medium text-textMain">
                      {achievement.teamMembers.join(', ')}
                    </p>
                  </div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
