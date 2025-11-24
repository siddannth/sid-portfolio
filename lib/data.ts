export const personalInfo = {
  name: "Siddhanth Erramaraju",
  title: "Full Stack Developer",
  email: "siddhantherramaraju@gmail.com",
  phone: "+1 (205) 862-9037",
  location: "Birmingham, AL",
  linkedin: "https://www.linkedin.com/in/sidhannth/",
  github: "https://github.com/siddannth",
  summary: "Full Stack Developer with 2+ years of experience specializing in the MERN stack. Building scalable, user-focused web applications at JP Morgan Chase."
};

export const education = [
  {
    degree: "Master of Science in Computer Science",
    school: "University of Alabama at Birmingham",
    location: "Birmingham, AL",
    period: "2023 - 2025",
    gpa: "3.90",
    highlights: [
      "Focus on Software Engineering & Cloud Computing",
      "Graduate Research in Web Technologies"
    ]
  }
];

export const skills = [
  {
    category: "Languages",
    items: ["JavaScript", "TypeScript", "Java", "Python", "SQL"]
  },
  {
    category: "Frontend",
    items: ["React.js", "Next.js", "Tailwind CSS", "HTML5/CSS3", "Bootstrap"]
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js", "Spring Boot", "REST APIs", "GraphQL"]
  },
  {
    category: "Databases",
    items: ["MongoDB", "PostgreSQL", "MySQL", "Pinecone", "Neon DB"]
  },
  {
    category: "Cloud & DevOps",
    items: ["AWS (EC2, S3, Lambda)", "Docker", "Kubernetes", "CI/CD", "Jenkins"]
  },
  {
    category: "Tools",
    items: ["Git", "GitHub Actions", "Jira", "Jest", "JUnit"]
  }
];

export const experience = [
  {
    company: "JP Morgan Chase",
    location: "USA",
    role: "Full Stack Developer",
    period: "Jan 2025 - Present",
    type: "current",
    highlights: [
      "Contributing to full-stack application development using the MERN stack to enhance system usability and performance",
      "Building REST APIs and integrating them with modern front-end applications",
      "Deploying applications with Docker and experimenting with Kubernetes for scaling",
      "Applying modern JavaScript (ES6+) and TypeScript to improve code maintainability",
      "Participating in CI/CD setup with Jenkins and GitHub Actions for automated deployments"
    ]
  },
  {
    company: "Hexaware Technologies",
    location: "India",
    role: "Full Stack Developer",
    period: "Mar 2022 - Nov 2023",
    type: "past",
    highlights: [
      "Developed web applications using React.js, Node.js, Express.js, and MongoDB",
      "Created RESTful APIs for smoother client-server communication",
      "Designed NoSQL databases in MongoDB for high-availability features",
      "Migrated legacy applications to MERN stack, reducing maintenance costs by 20%",
      "Deployed applications on AWS with Apache Tomcat"
    ]
  }
];

export const projects = [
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
    liveUrl: "https://chatpdf-demo.vercel.app",
    githubUrl: "https://github.com/siddannth/chatpdf"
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
    liveUrl: "https://cinemate-demo.vercel.app",
    githubUrl: "https://github.com/siddannth/cinemate"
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
    liveUrl: "https://codebook-vkreth.vercel.app",
    githubUrl: "https://github.com/siddannth/codebook"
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
    liveUrl: "https://sharekaro-demo.vercel.app",
    githubUrl: "https://github.com/siddannth/sharekaro"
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
    githubUrl: "https://github.com/siddannth/Nodetaskmanagerapp"
  }
];
