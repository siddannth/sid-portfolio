'use client';

import { motion } from 'framer-motion';
import { MapPin, Calendar, Building2 } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import { experience } from '@/lib/data';

export default function ExperiencePage() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6 md:px-12">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader 
            number="03" 
            title="Experience"
            subtitle="My professional journey building web applications and enterprise solutions."
          />
        </motion.div>

        <div className="mt-12 relative">
          {/* Timeline line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-gold via-gold/50 to-transparent hidden md:block" />

          <div className="space-y-12">
            {experience.map((exp, idx) => (
              <motion.div
                key={exp.company}
                className="relative pl-0 md:pl-16"
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.2, duration: 0.6 }}
              >
                {/* Timeline dot */}
                <div className="absolute left-4 top-2 w-5 h-5 rounded-full bg-gold border-4 border-dark hidden md:block" />

                <div className="p-8 bg-white/[0.02] border border-white/10 rounded-2xl hover:border-gold/30 transition-colors">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-6">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <Building2 size={20} className="text-gold" />
                        <h2 className="text-2xl md:text-3xl font-bold">{exp.company}</h2>
                      </div>
                      <p className="text-gold text-lg">{exp.role}</p>
                    </div>
                    
                    <div className="flex flex-col gap-1 text-right">
                      <div className="flex items-center gap-2 text-gray-400">
                        <Calendar size={16} />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-500">
                        <MapPin size={16} />
                        <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>

                  {exp.type === 'current' && (
                    <span className="inline-block px-3 py-1 bg-gold/20 text-gold text-xs font-semibold rounded-full mb-4">
                      CURRENT POSITION
                    </span>
                  )}

                  <ul className="space-y-3">
                    {exp.highlights.map((highlight, i) => (
                      <li key={i} className="flex gap-3 text-gray-400">
                        <span className="text-gold mt-1.5">→</span>
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Skills used section */}
        <motion.div 
          className="mt-20 p-8 bg-white/[0.02] border border-white/10 rounded-2xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <h3 className="text-xl font-bold mb-6">Technologies I Work With</h3>
          <div className="flex flex-wrap gap-3">
            {[
              'React.js', 'Next.js', 'Node.js', 'Express.js', 'MongoDB', 
              'PostgreSQL', 'TypeScript', 'JavaScript', 'AWS', 'Docker', 
              'Kubernetes', 'Jenkins', 'GitHub Actions', 'REST APIs', 
              'Spring Boot', 'Tailwind CSS'
            ].map((tech) => (
              <span 
                key={tech}
                className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-gray-400 hover:border-gold hover:text-gold transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
