'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Linkedin, Github, Send } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';
import { personalInfo } from '@/lib/data';

export default function ContactPage() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader 
            number="05" 
            title="Get in Touch"
            subtitle="I'm always open to discussing new opportunities, projects, or just having a chat."
          />
        </motion.div>

        <div className="mt-12 grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <h3 className="text-2xl font-bold mb-8">Let's Connect</h3>
            
            <div className="space-y-6">
              <a 
                href={`mailto:${personalInfo.email}`}
                className="flex items-center gap-5 p-5 bg-white/[0.02] border border-white/10 rounded-xl hover:border-gold/50 transition-all group"
              >
                <div className="p-3 bg-gold/10 rounded-lg group-hover:bg-gold/20 transition-colors">
                  <Mail size={24} className="text-gold" />
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Email</p>
                  <p className="text-lg group-hover:text-gold transition-colors">
                    {personalInfo.email}
                  </p>
                </div>
              </a>

              <a 
                href={`tel:${personalInfo.phone}`}
                className="flex items-center gap-5 p-5 bg-white/[0.02] border border-white/10 rounded-xl hover:border-gold/50 transition-all group"
              >
                <div className="p-3 bg-gold/10 rounded-lg group-hover:bg-gold/20 transition-colors">
                  <Phone size={24} className="text-gold" />
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Phone</p>
                  <p className="text-lg group-hover:text-gold transition-colors">
                    {personalInfo.phone}
                  </p>
                </div>
              </a>

              <div className="flex items-center gap-5 p-5 bg-white/[0.02] border border-white/10 rounded-xl">
                <div className="p-3 bg-gold/10 rounded-lg">
                  <MapPin size={24} className="text-gold" />
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Location</p>
                  <p className="text-lg">{personalInfo.location}</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-10">
              <h4 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
                Social Links
              </h4>
              <div className="flex gap-4">
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-5 py-3 bg-white/[0.02] border border-white/10 rounded-xl hover:border-gold hover:text-gold transition-all"
                >
                  <Linkedin size={20} />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 px-5 py-3 bg-white/[0.02] border border-white/10 rounded-xl hover:border-gold hover:text-gold transition-all"
                >
                  <Github size={20} />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <div className="p-8 bg-white/[0.02] border border-white/10 rounded-2xl">
              <h3 className="text-2xl font-bold mb-6">Send a Message</h3>
              
              <form className="space-y-5">
                <div>
                  <label className="block text-sm text-gray-500 mb-2">Name</label>
                  <input
                    type="text"
                    placeholder="Your name"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-gold focus:outline-none transition-colors text-white placeholder:text-gray-600"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-500 mb-2">Email</label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-gold focus:outline-none transition-colors text-white placeholder:text-gray-600"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-500 mb-2">Subject</label>
                  <input
                    type="text"
                    placeholder="What's this about?"
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-gold focus:outline-none transition-colors text-white placeholder:text-gray-600"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-500 mb-2">Message</label>
                  <textarea
                    rows={5}
                    placeholder="Your message..."
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg focus:border-gold focus:outline-none transition-colors text-white placeholder:text-gray-600 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-gold to-gold-dark text-dark font-semibold rounded-lg hover:shadow-lg hover:shadow-gold/20 transition-all"
                >
                  <Send size={18} />
                  Send Message
                </button>
              </form>

              <p className="text-center text-gray-600 text-sm mt-6">
                Or email me directly at{' '}
                <a href={`mailto:${personalInfo.email}`} className="text-gold hover:underline">
                  {personalInfo.email}
                </a>
              </p>
            </div>
          </motion.div>
        </div>

        {/* Large CTA */}
        <motion.div 
          className="mt-24 text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <p className="text-gray-500 mb-4">Prefer a quick chat?</p>
          <a
            href={`mailto:${personalInfo.email}`}
            className="inline-block text-4xl md:text-6xl font-bold text-gold hover:text-gold-light transition-colors"
          >
            {personalInfo.email}
          </a>
        </motion.div>
      </div>
    </div>
  );
}
