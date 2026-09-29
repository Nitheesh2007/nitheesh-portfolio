import React from 'react';
import { motion } from 'framer-motion';
import { Code2, GraduationCap, Building2, MapPin } from 'lucide-react';

export default function About() {
  const cards = [
    { title: 'Student Developer', icon: Code2 },
    { title: 'M.Sc. Software Systems', icon: GraduationCap },
    { title: 'Kongu Engineering College', icon: Building2 },
    { title: 'Erode, Tamil Nadu', icon: MapPin }
  ];

  return (
    <section id="about" className="py-24 relative px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-2">About <span className="text-primary">Me</span></h2>
          <div className="w-20 h-1 bg-primary rounded-full"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6 text-textMuted text-lg leading-relaxed relative"
          >
            <p className="relative z-10">
              I am Nitheesh Y, a Student Developer currently pursuing M.Sc. Software Systems at Kongu Engineering College. I am passionate about software development, modern technologies, and building practical digital solutions.
            </p>
            <p className="relative z-10">
              I enjoy learning new technologies, developing projects, participating in technical activities, and turning ideas into useful applications. I continuously work on improving my programming and problem-solving skills while exploring areas such as web development, artificial intelligence, application development, and database technologies.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-4">
            {cards.map((card, index) => (
              <motion.div
                key={card.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
                className="glass-card p-6 flex flex-col items-start gap-4 group"
              >
                <div className="p-3 bg-surfaceLight rounded-xl text-textMuted group-hover:text-primary transition-colors duration-300">
                  <card.icon size={24} />
                </div>
                <h3 className="font-semibold text-textMain relative z-10">{card.title}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
