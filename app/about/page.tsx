'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import { personalInfo, skills } from '@/lib/data';

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader 
            number="01" 
            title="About Me"
            subtitle="Full Stack Developer passionate about building scalable, user-focused web applications."
          />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 mt-12">
          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
              <p>
                I'm a <span className="text-gold font-semibold">Full Stack Developer</span> with 
                over 2 years of experience specializing in the MERN stack. I build scalable, 
                user-focused web applications that solve real problems.
              </p>
              <p>
                Currently at <span className="text-gold font-semibold">JP Morgan Chase</span>, 
                I develop enterprise-grade applications using modern JavaScript ecosystems. 
                I work with React, Node.js, and cloud technologies to deliver high-performance 
                solutions.
              </p>
              <p>
                Previously at <span className="text-gold font-semibold">Hexaware Technologies</span>, 
                I collaborated on web applications, created RESTful APIs, and migrated legacy 
                systems to modern architectures—reducing maintenance costs by 20%.
              </p>
              <p>
                I hold a <span className="text-gold font-semibold">Master's degree in Computer Science</span> from 
                the University of Alabama at Birmingham with a 3.90 GPA, where I deepened my 
                expertise in software engineering and cloud computing.
              </p>
            </div>

            <div className="mt-10 flex gap-4">
              <Link 
                href="/projects"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gold text-dark font-semibold rounded hover:bg-gold-light transition-colors"
              >
                View Projects
                <ArrowRight size={18} />
              </Link>
              <Link 
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3 border border-white/20 rounded hover:border-gold hover:text-gold transition-colors"
              >
                Contact Me
              </Link>
            </div>
          </motion.div>

          {/* Skills */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold mb-8">Skills & Technologies</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              {skills.map((skillGroup, idx) => (
                <motion.div
                  key={skillGroup.category}
                  className="p-5 bg-white/[0.02] border border-white/5 rounded-lg"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 + idx * 0.1, duration: 0.4 }}
                >
                  <h4 className="text-gold text-xs font-semibold tracking-widest uppercase mb-3">
                    {skillGroup.category}
                  </h4>
                  <div className="space-y-1">
                    {skillGroup.items.map((skill) => (
                      <p key={skill} className="text-gray-400 text-sm">
                        {skill}
                      </p>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Quick Stats */}
        <motion.div 
          className="mt-24 grid sm:grid-cols-3 gap-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <div className="text-center p-8 bg-white/[0.02] border border-white/5 rounded-xl">
            <p className="text-5xl font-bold text-gold mb-2">2+</p>
            <p className="text-gray-500 uppercase tracking-wider text-sm">Years Experience</p>
          </div>
          <div className="text-center p-8 bg-white/[0.02] border border-white/5 rounded-xl">
            <p className="text-5xl font-bold text-gold mb-2">5+</p>
            <p className="text-gray-500 uppercase tracking-wider text-sm">Projects Completed</p>
          </div>
          <div className="text-center p-8 bg-white/[0.02] border border-white/5 rounded-xl">
            <p className="text-5xl font-bold text-gold mb-2">3.90</p>
            <p className="text-gray-500 uppercase tracking-wider text-sm">Master's GPA</p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
