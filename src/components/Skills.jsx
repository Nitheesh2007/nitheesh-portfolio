import React from 'react';
import { motion } from 'framer-motion';
import { otherSkills } from '../data/skills';
import * as LucideIcons from 'lucide-react';

export default function Skills() {
  return (
    <section id="skills" className="py-24 relative px-6 bg-surface/30">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2">My <span className="text-primary">Skills</span></h2>
          <div className="w-20 h-1 bg-primary rounded-full"></div>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {otherSkills.map((skill, index) => {
            const IconComponent = LucideIcons[skill.icon];
            
            return (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="glass-card p-6 flex items-center gap-4 group"
              >
                <div className="p-3 bg-surfaceLight rounded-xl text-textMuted group-hover:text-primary transition-colors duration-300">
                  {IconComponent && <IconComponent size={24} />}
                </div>
                <h3 className="font-semibold text-textMain">{skill.name}</h3>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
