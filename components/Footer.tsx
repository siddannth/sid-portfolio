import Link from 'next/link';
import { Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/5 py-12 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <p className="text-gray-500 text-sm">
              Designed & Built by {personalInfo.name}
            </p>
            <p className="text-gray-600 text-sm mt-1">© 2025 All rights reserved</p>
          </div>

          <div className="flex gap-6">
            <a 
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-gold transition-colors"
            >
              <Github size={20} />
            </a>
            <a 
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-500 hover:text-gold transition-colors"
            >
              <Linkedin size={20} />
            </a>
            <a 
              href={`mailto:${personalInfo.email}`}
              className="text-gray-500 hover:text-gold transition-colors"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
