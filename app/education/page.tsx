'use client';

import { motion } from 'framer-motion';
import { GraduationCap, MapPin, Calendar, Award, BookOpen } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';

const educationData = [
  {
    degree: "Master of Science",
    field: "Computer Science",
    school: "University of Alabama at Birmingham",
    location: "Birmingham, AL",
    period: "2023 - 2025",
    gpa: "3.90",
    type: "current",
    coursework: [
      "Advanced Algorithms",
      "Distributed Systems",
      "Cloud Computing",
      "Database Management",
      "Software Architecture",
      "Machine Learning",
      "Web Development",
      "Computer Networks"
    ]
  },
  {
    degree: "Bachelor of Technology",
    field: "Information Technology",
    school: "St. Peter's Engineering College",
    location: "Hyderabad, Telangana, India",
    period: "2019 - 2023",
    gpa: "3.00",
    type: "completed",
    coursework: [
      "Data Structures",
      "Object-Oriented Programming",
      "Database Systems",
      "Operating Systems",
      "Computer Networks",
      "Software Engineering",
      "Web Technologies",
      "Java Programming"
    ]
  }
];

export default function EducationPage() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6 md:px-12">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader 
            number="04" 
            title="Education"
            subtitle="My academic journey and qualifications."
          />
        </motion.div>

        <div className="space-y-10 mt-12">
          {educationData.map((edu, idx) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.2, duration: 0.6 }}
            >
              <div className="relative p-8 md:p-10 bg-gradient-to-br from-white/[0.03] to-white/[0.01] border border-white/10 rounded-3xl overflow-hidden">
                {/* Background decoration */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl" />
                <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full blur-3xl" />
                
                <div className="relative">
                  <div className="flex flex-col md:flex-row md:items-start justify-between gap-6 mb-8">
                    <div className="flex items-start gap-5">
                      <div className="p-4 bg-white/10 rounded-2xl">
                        <GraduationCap size={32} className="text-white" />
                      </div>
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <h2 className="text-2xl md:text-3xl font-bold">
                            {edu.degree}
                          </h2>
                          
                        </div>
                        <p className="text-gray-400 text-lg">{edu.field}</p>
                      </div>
                    </div>

                    <div className="flex flex-col items-start md:items-end gap-2">
                      <div className="flex items-center gap-2 text-gray-400">
                        <Calendar size={18} />
                        <span>{edu.period}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-500">
                        <MapPin size={18} />
                        <span>{edu.location}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mb-6">
                    <h3 className="text-xl font-semibold mb-1">
                      {edu.school}
                    </h3>
                  </div>

                  {/* GPA and Focus Areas */}
                  <div className="flex flex-col sm:flex-row gap-6 mb-6">
                    <div className="flex-shrink-0 p-6 bg-white/5 border border-white/10 rounded-2xl">
                      <div className="flex items-center gap-3 mb-2">
                        <Award size={24} className="text-white" />
                        <span className="text-white font-semibold">CGPA</span>
                      </div>
                      <p className="text-4xl font-bold text-white">{edu.gpa}</p>
                      <p className="text-gray-500 text-sm mt-1">out of 4.0</p>
                    </div>
                    
                    <div className="flex-1 p-6 bg-white/[0.02] border border-white/10 rounded-2xl">
                      <div className="flex items-center gap-3 mb-3">
                        <BookOpen size={24} className="text-gray-400" />
                        <span className="text-gray-400 font-semibold">Relevant Coursework</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {edu.coursework.map((course) => (
                          <span 
                            key={course}
                            className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-lg text-gray-400 text-sm"
                          >
                            {course}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Academic Stats */}
        <motion.div 
          className="mt-16 grid sm:grid-cols-4 gap-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
        >
          <div className="p-6 bg-white/[0.02] border border-white/10 rounded-xl text-center">
            <p className="text-3xl font-bold text-white mb-2">MS</p>
            <p className="text-gray-500 text-sm">Master's Degree</p>
          </div>
          <div className="p-6 bg-white/[0.02] border border-white/10 rounded-xl text-center">
            <p className="text-3xl font-bold text-white mb-2">B.Tech</p>
            <p className="text-gray-500 text-sm">Bachelor's Degree</p>
          </div>
          <div className="p-6 bg-white/[0.02] border border-white/10 rounded-xl text-center">
            <p className="text-3xl font-bold text-white mb-2">3.90</p>
            <p className="text-gray-500 text-sm">Master's GPA</p>
          </div>
          <div className="p-6 bg-white/[0.02] border border-white/10 rounded-xl text-center">
            <p className="text-3xl font-bold text-white mb-2">2025</p>
            <p className="text-gray-500 text-sm">Graduation</p>
          </div>
        </motion.div>

        {/* Quote */}
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <blockquote className="text-2xl md:text-3xl font-light text-gray-400 italic">
            "Education is not the learning of facts, but the training of the mind to think."
          </blockquote>
          <p className="text-gray-600 mt-4">— Albert Einstein</p>
        </motion.div>
      </div>
    </div>
  );
}