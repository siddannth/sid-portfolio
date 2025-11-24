'use client';

import Link from 'next/link';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { motion } from 'framer-motion';
import { personalInfo, projects, skills } from '@/lib/data';

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-6 md:px-12 pt-20">
        <div className="max-w-7xl mx-auto w-full flex flex-col lg:flex-row items-center justify-between gap-16">
          <motion.div 
            className="max-w-2xl text-center lg:text-left"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.p 
              className="text-white text-sm font-semibold tracking-[0.3em] uppercase mb-6"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              {personalInfo.title}
            </motion.p>
            
            <motion.h1 
              className="text-5xl md:text-7xl lg:text-8xl font-bold leading-none mb-8"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              <span className="block">Siddhanth</span>
              <span className="block text-gray-400">
                Erramaraju
              </span>
            </motion.h1>
            
            <motion.p 
              className="text-gray-400 text-lg md:text-xl leading-relaxed mb-10 max-w-xl mx-auto lg:mx-0"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              Building scalable web applications with the MERN stack.
              <br />Currently crafting solutions at <span className="text-white">JP Morgan Chase</span>.
            </motion.p>

            <motion.div 
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
            >
              <Link 
                href="/projects"
                className="btn-primary inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-black font-semibold tracking-wider uppercase rounded"
              >
                View Projects
                <ArrowRight size={18} />
              </Link>
              <Link 
                href="/contact"
                className="btn-secondary inline-flex items-center justify-center px-8 py-4 border border-white/20 text-white font-semibold tracking-wider uppercase rounded hover:border-white"
              >
                Get in Touch
              </Link>
            </motion.div>
          </motion.div>

          {/* Profile Image */}
          <motion.div 
  className="relative hidden lg:block"
  initial={{ opacity: 0, scale: 0.9 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ delay: 0.5, duration: 0.8 }}
>
  <div className="relative w-80 h-[450px] xl:w-[380px] xl:h-[500px]">
    {/* Image container */}
    <div className="w-full h-full rounded-2xl overflow-hidden border-2 border-white/10 grayscale hover:grayscale-0 transition-all duration-500">
      <img
        src="/images/profile.jpg"
        alt="Siddhanth Erramaraju"
        className="w-full h-full object-cover object-center"
      />
    </div>
    
    {/* Decorative border */}
    <div className="absolute -inset-4 border border-white/10 rounded-3xl -z-10" />
    
    {/* Corner accents */}
    <div className="absolute -top-2 -left-2 w-8 h-8 border-t-2 border-l-2 border-white/30 rounded-tl-lg" />
    <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-2 border-r-2 border-white/30 rounded-br-lg" />
    
    {/* Subtle glow */}
    <div className="absolute inset-0 bg-white/5 rounded-2xl blur-2xl -z-20" />
  </div>
</motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-600"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <ChevronDown size={20} className="animate-bounce" />
        </motion.div>
      </section>

      {/* Featured Projects Preview */}
      <section className="py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-end mb-16">
            <div>
              <span className="text-white text-sm font-semibold tracking-widest">FEATURED</span>
              <h2 className="text-4xl md:text-5xl font-bold mt-3">Recent Projects</h2>
            </div>
            <Link 
              href="/projects"
              className="hidden md:flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
            >
              View All
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.slice(0, 3).map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <Link href={`/projects#${project.id}`}>
                  <div className="project-card group p-8 bg-white/[0.02] border border-white/10 rounded-xl h-full">
                    <div className="flex items-start justify-between mb-6">
                      <span 
                        className="text-5xl font-bold opacity-20"
                        style={{ color: project.color }}
                      >
                        0{idx + 1}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold mb-2 group-hover:text-white transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gray-500 text-sm uppercase tracking-wider mb-4">
                      {project.subtitle}
                    </p>
                    <p className="text-gray-400 text-sm leading-relaxed mb-6">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tech.slice(0, 4).map((tech) => (
                        <span 
                          key={tech}
                          className="text-xs px-3 py-1 bg-white/5 rounded text-gray-500"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          <Link 
            href="/projects"
            className="md:hidden flex items-center justify-center gap-2 text-gray-400 hover:text-white transition-colors mt-8"
          >
            View All Projects
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* Skills Preview */}
      <section className="py-32 px-6 md:px-12 bg-white/[0.01]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-white text-sm font-semibold tracking-widest">EXPERTISE</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-3">Skills & Technologies</h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {skills.map((skillGroup, idx) => (
              <motion.div
                key={skillGroup.category}
                className="p-6 bg-white/[0.02] border border-white/5 rounded-xl"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <h3 className="text-white text-xs font-semibold tracking-widest uppercase mb-4">
                  {skillGroup.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skillGroup.items.map((skill) => (
                    <span key={skill} className="text-gray-400 text-sm">
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6 md:px-12">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-white text-sm font-semibold tracking-widest">GET IN TOUCH</span>
            <h2 className="text-4xl md:text-6xl font-bold mt-4 mb-6">
              Let's Work Together
            </h2>
            <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
              I'm always interested in hearing about new opportunities and exciting projects.
            </p>
            <Link 
              href="/contact"
              className="btn-primary inline-flex items-center gap-2 px-10 py-5 bg-white text-black font-bold tracking-wider uppercase rounded"
            >
              Say Hello
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}