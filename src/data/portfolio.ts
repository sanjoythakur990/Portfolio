export const personalInfo = {
  name: "Sanjoy Thakur",
  title: "Full Stack Developer",
  tagline: "Building scalable web apps with modern technologies",
  email: "thakursanjoy079@gmail.com",
  phone: "+91 8250234500",
  location: "Kolkata, India",
  github: "https://github.com/sanjoythakur990/",
  linkedin: "https://www.linkedin.com/in/sanjoy-thakur/",
  available: true,
};

export const skills = [
  {
    category: "Languages",
    icon: "Code2",
    color: "#7c3aed",
    items: ["JavaScript", "TypeScript", "Java", "Python"],
  },
  {
    category: "Frontend",
    icon: "Layout",
    color: "#2563eb",
    items: ["React JS", "Redux Toolkit", "RTK Query", "Tailwind CSS", "HTML", "CSS", "Framer Motion"],
  },
  {
    category: "Backend",
    icon: "Server",
    color: "#0891b2",
    items: ["Node.js", "Express.js", "NestJS", "FastAPI", "REST API", "Redis", "Microservices"],
  },
  {
    category: "Database",
    icon: "Database",
    color: "#059669",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Prisma", "Mongoose", "Sequelize ORM"],
  },
  {
    category: "Tools & DevOps",
    icon: "Wrench",
    color: "#d97706",
    items: ["Git", "GitHub", "Docker", "CI/CD", "VS Code", "Claude Code", "Cursor"],
  },
];

export const experiences = [
  {
    company: "KAS Global Commerce (MySellerCentral)",
    role: "Full Stack Developer",
    duration: "Jun 2025 – Present",
    type: "Full-time",
    highlights: [
      "Led the end-to-end ONDC seller app integration — one of the platform's most complex initiatives — covering client onboarding, order management, payments, returns, and cancellations.",
      "Engineered a frictionless product listing experience with manual and AI-assisted flows, auto-generating infographics, images, and product copy to cut seller listing time significantly.",
      "Mentored and managed interns throughout the integration lifecycle, coordinating tasks and conducting code reviews.",
      "Built and maintained scalable e-commerce features across a microservices architecture using NestJS, Node.js, PostgreSQL, Prisma, and React.",
    ],
    tech: ["NestJS", "Node.js", "PostgreSQL", "Prisma", "React", "Microservices"],
  },
  {
    company: "Pointo",
    role: "Full Stack Developer Intern",
    duration: "Oct 2024 – Jan 2025",
    type: "Internship",
    highlights: [
      "Built a full-stack internal tool from scratch to centralize customer data, track payments, manage follow-ups, and handle subscription plans — replacing manual workflows.",
      "Developed the complete frontend and backend independently, improving operational visibility for the team.",
    ],
    tech: ["Node.js", "Express.js", "MySQL", "Sequelize ORM", "React"],
  },
];

export const projects = [
  {
    name: "ResumeIQ",
    tagline: "AI-powered resume analyzer",
    description:
      "An AI-powered resume analyzer that scores resumes against job descriptions and provides structured ATS feedback. Integrates Claude AI for intelligent analysis covering tone, content, structure, and skills.",
    tech: ["React Router v7", "TypeScript", "Tailwind CSS", "Claude AI", "Puter.js", "Zustand", "Vite", "pdfjs-dist"],
    features: [
      "AI resume scoring against job descriptions",
      "PDF-to-image conversion",
      "Serverless auth & cloud storage via Puter.js",
      "Structured ATS feedback",
    ],
    liveUrl: "#",
    githubUrl: "#",
    color: "#7c3aed",
  },
  {
    name: "NexCart",
    tagline: "Full-stack e-commerce platform",
    description:
      "A feature-rich full-stack e-commerce platform with an admin analytics dashboard, Razorpay payment integration, and role-based access control using Firebase Google OAuth.",
    tech: ["React 18", "TypeScript", "Redux Toolkit", "RTK Query", "Node.js", "Express 5", "MongoDB", "Firebase", "Chart.js", "Razorpay"],
    features: [
      "Admin analytics dashboard with Chart.js",
      "Razorpay payment with signature verification",
      "Firebase Google OAuth & RBAC",
      "NodeCache in-memory caching",
    ],
    liveUrl: "#",
    githubUrl: "#",
    color: "#2563eb",
  },
  {
    name: "Crypto Tracker",
    tagline: "Real-time cryptocurrency tracker",
    description:
      "A real-time cryptocurrency tracking application displaying market prices, 24-hour trends, and detailed stats with smooth animations. Includes portfolio comparison and personalized watchlist.",
    tech: ["React JS", "Material-UI", "Chart.JS", "Framer Motion", "React Router", "CoinGecko API"],
    features: [
      "Real-time price tracking",
      "Crypto comparison with charts",
      "Market cap & volume analysis",
      "Personalized watchlist",
    ],
    liveUrl: "#",
    githubUrl: "#",
    color: "#0891b2",
  },
];

export const education = [
  {
    institution: "Calcutta Institute of Engineering and Management",
    location: "Kolkata",
    degree: "B.Tech in Electrical Engineering",
    duration: "Jul 2017 – Jul 2021",
    grade: "CGPA: 8.25",
  },
  {
    institution: "Barisha High School",
    location: "Kolkata",
    degree: "Senior Secondary Education (Class XII)",
    duration: "2017",
    grade: "81%",
  },
  {
    institution: "Barisha High School",
    location: "Kolkata",
    degree: "High School (Class X)",
    duration: "2015",
    grade: "84.85%",
  },
];
