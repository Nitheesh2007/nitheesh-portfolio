import React from 'react';
import { motion } from 'framer-motion';
import { education } from '../data/education';
import * as LucideIcons from 'lucide-react';

export default function Education() {
  return (
    <section id="education" className="py-16 md:py-24 relative px-4 sm:px-6 overflow-x-clip">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2">Education <span className="text-primary">Journey</span></h2>
          <div className="w-20 h-1 bg-primary rounded-full mx-auto"></div>
        </motion.div>

        <div className="relative border-l border-white/10 ml-3 sm:ml-4 md:ml-8 space-y-10 md:space-y-12">
          {education.map((edu, index) => {
            const IconComponent = LucideIcons[edu.icon];
            
            return (
              <motion.div
                key={edu.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                className="relative pl-6 sm:pl-8 md:pl-12"
              >
                {/* Timeline Dot */}
                <div className="absolute -left-3 md:-left-4 top-1.5 w-6 h-6 md:w-8 md:h-8 rounded-full bg-surface border-2 border-primary flex items-center justify-center">
                  <div className="w-2 h-2 rounded-full bg-primary"></div>
                </div>

                {/* Content Card */}
                <div className="glass-card p-6 md:p-8 group">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        {IconComponent && <IconComponent size={24} className="text-primary" />}
                        <h3 className="text-xl font-bold text-textMain">{edu.degree}</h3>
                      </div>
                      <h4 className="text-lg font-medium text-textMuted mb-1">{edu.institution}</h4>
                      <p className="text-textDark text-sm flex items-center gap-2">
                        <LucideIcons.MapPin size={14} />
                        {edu.location}
                      </p>
                    </div>
                    
                    <div className="inline-block self-start px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-semibold border border-primary/20 whitespace-nowrap">
                      {edu.period}
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
