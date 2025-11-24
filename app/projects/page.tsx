'use client';

import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';
import SectionHeader from '@/components/SectionHeader';

const projects = [
  {
    id: "chatpdf",
    title: "ChatPDF",
    subtitle: "AI Document Intelligence",
    description: "Full-stack AI application that lets you upload PDFs and chat with them using natural language. Features intelligent context extraction with vector search, subscription tiers, and seamless file management.",
    longDescription: "Built a comprehensive document intelligence platform that transforms how users interact with PDF documents. The application leverages OpenAI's GPT-4o-mini for generating responses, Langchain for document processing and chunking, and Pinecone for vector similarity search to provide accurate, context-aware answers.",
    tech: ["Next.js", "TypeScript", "OpenAI", "Langchain", "Pinecone", "AWS S3", "Stripe", "Clerk", "Neon DB", "Drizzle ORM"],
    features: [
      "PDF Upload & Processing",
      "AI-Powered Q&A",
      "Vector Similarity Search",
      "Stripe Payment Integration",
      "Dark Mode Support",
      "Free & Pro Subscription Tiers"
    ],
    color: "#ffffff",
    liveUrl: "https://chat-pdf-umber-rho.vercel.app/",
    githubUrl: "https://github.com/siddannth/chatpdf",
    thumbnail: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop"
  },
  {
    id: "cinemate",
    title: "Cinemate",
    subtitle: "Movie Explorer",
    description: "Responsive movie browsing application with dynamic routing, real-time search, and persistent dark mode. Built with custom hooks for clean, reusable code architecture.",
    longDescription: "A fully responsive movie browsing app consuming data from the TMDB API. Features dynamic routing for Now Playing, Popular, Top Rated, and Upcoming pages. Implements custom hooks (useFetch, useTitle) for API requests and reusable Card components.",
    tech: ["React", "React Router", "Tailwind CSS", "TMDB API", "JavaScript", "Custom Hooks"],
    features: [
      "Dynamic Routing",
      "Real-time Search",
      "Dark Mode Toggle",
      "Responsive Design",
      "Custom Hooks",
      "Error Handling"
    ],
    color: "#d0d0d0",
    liveUrl: "https://cinemate-puce.vercel.app/",
    githubUrl: "https://github.com/siddannth/cinemate",
    thumbnail: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&h=600&fit=crop"
  },
  {
    id: "codebook",
    title: "CodeBook",
    subtitle: "Digital Commerce Platform",
    description: "Full-featured eCommerce application for digital products with secure JWT authentication, cart management via Context API, and complete checkout workflow.",
    longDescription: "Developed a comprehensive eCommerce web app for browsing and purchasing digital products. Features user authentication with JWT tokens stored securely, real-time cart state management using React Context and useReducer, and protected routes for authenticated users.",
    tech: ["React", "React Router", "Context API", "Tailwind CSS", "REST API", "JWT Auth"],
    features: [
      "User Authentication",
      "Cart Management",
      "Secure Checkout",
      "Protected Routes",
      "Toast Notifications",
      "Order History"
    ],
    color: "#a0a0a0",
    liveUrl: "https://code-book-alpha.vercel.app/",
    githubUrl: "https://github.com/siddannth/codebook",
    thumbnail: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop"
  },
  {
    id: "sharekaro",
    title: "ShareKaro",
    subtitle: "Recipe Sharing Platform",
    description: "Community-driven recipe sharing app with image uploads, dynamic pages, and SQLite persistence. Built with Next.js App Router for optimal performance.",
    longDescription: "A recipe sharing platform where users can browse meals, view details, and add their own recipes with images. Features SQLite database for storing meals, image upload and storage, and XSS protection for security.",
    tech: ["Next.js", "App Router", "SQLite", "better-sqlite3", "slugify", "XSS Protection"],
    features: [
      "Browse Meals",
      "Dynamic Pages",
      "Image Upload",
      "Input Validation",
      "XSS Protection",
      "SQLite Database"
    ],
    color: "#e0e0e0",
    liveUrl: "https://sharekaro-theta.vercel.app/",
    githubUrl: "https://github.com/siddannth/sharekaro",
    thumbnail: "https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=800&h=600&fit=crop"
  },
  {
    id: "taskmanager",
    title: "Task Manager API",
    subtitle: "Backend Architecture",
    description: "Robust REST API with comprehensive authentication, task ownership, and filtered retrieval. Implements security best practices with data sanitization.",
    longDescription: "Built a full-featured task management backend with user authentication and task CRUD operations. Features secure registration/login with bcrypt password hashing, JWT-based authentication, and route-level security via authentication middleware.",
    tech: ["Node.js", "Express", "MongoDB", "Mongoose", "JWT", "bcrypt"],
    features: [
      "CRUD Operations",
      "JWT Authentication",
      "Password Hashing",
      "Data Sanitization",
      "Route Protection",
      "Filtered Retrieval"
    ],
    color: "#ffffff",
    liveUrl: null,
    githubUrl: "https://github.com/siddannth/Nodetaskmanagerapp",
    thumbnail: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&h=600&fit=crop"
  }
];

export default function ProjectsPage() {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <SectionHeader 
            number="02" 
            title="Projects"
            subtitle="A collection of projects I've built, from AI-powered applications to full-stack platforms."
          />
        </motion.div>

        <div className="space-y-16 mt-12">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              id={project.id}
              className="project-card group"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
            >
              <div className={`flex flex-col ${idx % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-8 p-8 md:p-10 bg-white/[0.02] border border-white/10 rounded-2xl`}>
                
                {/* Thumbnail */}
                <div className="lg:w-2/5 flex-shrink-0">
                  <div className="relative aspect-video rounded-xl overflow-hidden border border-white/10">
                    <img
                      src={project.thumbnail}
                      alt={`${project.title} preview`}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                    
                    {/* Overlay with links on hover */}
                    <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-3 bg-white text-black rounded-full hover:scale-110 transition-transform"
                        >
                          <ExternalLink size={20} />
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="p-3 bg-white/10 text-white border border-white/30 rounded-full hover:scale-110 transition-transform"
                        >
                          <Github size={20} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {/* Project Info */}
                <div className="flex-1">
                  <div className="flex items-start gap-4 mb-4">
                    <span 
                      className="text-5xl md:text-6xl font-bold opacity-20 leading-none"
                      style={{ color: project.color }}
                    >
                      0{idx + 1}
                    </span>
                    <div>
                      <h2 className="text-2xl md:text-3xl font-bold group-hover:text-white transition-colors">
                        {project.title}
                      </h2>
                      <p className="text-gray-500 uppercase tracking-wider text-sm mt-1">
                        {project.subtitle}
                      </p>
                    </div>
                  </div>

                  <p className="text-gray-400 leading-relaxed mb-5 text-sm md:text-base">
                    {project.longDescription}
                  </p>

                  {/* Features */}
                  <div className="mb-5">
                    <div className="flex flex-wrap gap-2">
                      {project.features.slice(0, 4).map((feature) => (
                        <span 
                          key={feature}
                          className="px-3 py-1 text-xs border border-white/20 rounded-full text-gray-300"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Tech Stack */}
                  <div className="mb-6">
                    <div className="flex flex-wrap gap-2">
                      {project.tech.slice(0, 6).map((tech) => (
                        <span 
                          key={tech}
                          className="px-2 py-1 text-xs bg-white/5 rounded text-gray-500"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.tech.length > 6 && (
                        <span className="px-2 py-1 text-xs text-gray-600">
                          +{project.tech.length - 6} more
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Links */}
                  <div className="flex gap-3">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-black font-semibold rounded hover:bg-gray-200 transition-colors text-sm"
                      >
                        <ExternalLink size={16} />
                        Live Demo
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-5 py-2.5 border border-white/20 rounded hover:border-white hover:text-white transition-colors text-sm"
                      >
                        <Github size={16} />
                        View Code
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
