import type { PortfolioData } from '../types/portfolio';

/**
 * =========================================================================
 * M A NISHMA — PORTFOLIO DATA CONFIGURATION
 * =========================================================================
 * This file contains all portfolio content, decoupled from UI rendering.
 * Update values here to modify projects, skills, experiences, and links.
 */

export const portfolioData: PortfolioData = {
  personal: {
    name: "M A Nishma",
    headline: "CSE · Artificial Intelligence & Data Science",
    roles: ["Developer", "AI/ML Enthusiast", "Builder"],
    location: "Mangaluru, India",
    country: "India",
    statement: "Passionate about building practical solutions using Artificial Intelligence, Machine Learning, Python, and modern web technologies. Currently gaining industry experience through internships and developing projects that solve real-world problems.",
    aboutDescription: [
      "I am a Computer Science Engineering student with a focus on Artificial Intelligence and Data Science based in Mangaluru, India, driven by the challenge of transforming complex problems into clear, functional software.",
      "My core focus centers on modern software engineering, web architectures, and AI/ML applications. I prioritize building reliable, user-centered tools that deliver tangible value rather than superficial complexity."
    ],
    quickInfo: [
      {
        label: "Based in",
        value: "Mangaluru, India",
        detail: "IST (UTC+5:30)",
        iconName: "MapPin"
      },
      {
        label: "Focus",
        value: "Software Development",
        detail: "System design & web platforms",
        iconName: "Terminal"
      },
      {
        label: "Interests",
        value: "AI / ML / Web Development",
        detail: "Intelligent user-centric tools",
        iconName: "Sparkles"
      },
      {
        label: "Currently",
        value: "Learning & Building",
        detail: "Engineering new projects",
        iconName: "Cpu"
      }
    ],
    availability: {
      status: "Open for Opportunities",
      openFor: "Software Engineering Internships & Collaborative Projects"
    }
  },

  socials: {
    github: "https://github.com/nishma73",
    linkedin: "https://www.linkedin.com/in/your-linkedin-handle", // [ADD MY LINKEDIN URL HERE]
    email: "nishma452@gmail.com"
  },

  projects: [
    {
      id: "gov-scheme-navigator",
      title: "Government Scheme Eligibility Navigator",
      tagline: "Empowering citizens with rapid, criterion-matched discovery of public welfare schemes.",
      problemStatement: "Navigating bureaucratic government portals to find applicable welfare schemes is often overwhelming, fragmented, and opaque for eligible citizens.",
      whatIBuilt: "Engineered a fast, responsive single-page web platform that dynamically filters and matches public initiatives (including Healthcare, Housing, and Social Welfare) based on structured user eligibility criteria.",
      categories: ["Web Application", "Civic Tech", "Public Welfare"],
      technologies: ["React", "TypeScript", "Vite", "Tailwind CSS"],
      githubUrl: "https://github.com/nishma73",
      liveUrl: undefined, // Add live link once deployed
      highlights: [
        "Category-driven browsing across Healthcare, Housing, and Social schemes",
        "Client-side dynamic eligibility screening for instant feedback",
        "High-contrast, accessible UI tailored for effortless discovery",
        "Type-safe component architecture built with Vite and Tailwind CSS"
      ],
      isConfirmed: true
    }
  ],

  skills: [
    {
      title: "Languages",
      description: "Core programming languages for algorithmic problem solving and system development.",
      skills: [
        { name: "C", focus: "Systems & Memory Basics" },
        { name: "Java", focus: "OOP & Data Structures" },
        { name: "JavaScript", focus: "Modern ES6+ Web" },
        { name: "TypeScript", focus: "Type Safety & Interfaces" },
        { name: "Python", focus: "Scripting & Data Modeling" }
      ]
    },
    {
      title: "Frontend",
      description: "Building responsive, accessible, and high-performance digital interfaces.",
      skills: [
        { name: "HTML", focus: "Semantic Markup & Accessibility" },
        { name: "CSS", focus: "Layouts, Flexbox & Grid" },
        { name: "React", focus: "Component Architecture & State" },
        { name: "Tailwind CSS", focus: "Utility-First Design Systems" }
      ]
    },
    {
      title: "Data & AI",
      description: "Applying computational methods, machine learning, and recommendation algorithms.",
      skills: [
        { name: "Machine Learning", focus: "Predictive Models" },
        { name: "Data Analysis", focus: "Pattern Recognition & Cleaning" },
        { name: "TF-IDF", focus: "Text Vectorization & NLP" },
        { name: "Recommendation Systems", focus: "Content-Based Filtering" }
      ]
    },
    {
      title: "Tools",
      description: "Developer tooling, version control, and modern workflow environments.",
      skills: [
        { name: "Git", focus: "Version Control & Branching" },
        { name: "GitHub", focus: "Collaboration & Repositories" },
        { name: "VS Code", focus: "Configured Dev Environment" }
      ]
    }
  ],

  experience: [
    {
      id: "edu-ajiet",
      role: "Computer Science Engineering — Artificial Intelligence & Data Science",
      organization: "A J Institute of Engineering and Technology (AJIET)",
      location: "Mangaluru, India",
      period: "Present",
      isCurrent: true,
      description: "Current undergraduate education in Computer Science Engineering (Artificial Intelligence & Data Science) at A J Institute of Engineering and Technology (AJIET), Mangaluru.",
      responsibilities: [],
      technologies: []
    }
    // Additional internship or work experience entries can be added here cleanly:
    /*
    {
      id: "exp-internship",
      role: "Software Engineering Intern",
      organization: "Company Name",
      location: "Remote / Hybrid",
      period: "Month Year - Month Year",
      description: "Summary of role and engineering accomplishments.",
      responsibilities: ["Key contribution 1", "Key contribution 2"],
      technologies: ["React", "Node.js"]
    }
    */
  ],

  achievements: [
    {
      id: "ach-1",
      title: "Technical Hackathons & Project Exhibitions",
      category: "Hackathons",
      issuer: "Engineering Faculty / Tech Symposiums",
      date: "Academic Year",
      description: "Collaborated in rapid prototype development addressing real-world user challenges through targeted software tools.",
      badge: "Hackathon Participant"
    },
    {
      id: "ach-2",
      title: "Computer Science Foundation & Algorithms",
      category: "Certifications",
      issuer: "Academic & Online Verifications",
      date: "Continuous",
      description: "Consistent problem solving and study across object-oriented programming, data structures, and algorithmic principles.",
      badge: "Engineering Core"
    },
    {
      id: "ach-3",
      title: "Web Engineering & Applied ML Development",
      category: "Competitions",
      issuer: "Technical Project Showcases",
      date: "Active",
      description: "Built practical implementations including eligibility search systems and content-based recommendation logic.",
      badge: "Project Showcase"
    }
  ],

  currentlyBuilding: [
    {
      id: "cb-1",
      title: "Intelligent Recommendation & Categorization Engines",
      status: "In Active Development",
      focusArea: "Machine Learning & Full-Stack Integration",
      description: "Exploring algorithmic approaches (TF-IDF vector space modeling and semantic matching) to power smart recommendations in lightweight web applications.",
      technologies: ["Python", "TypeScript", "React", "TF-IDF", "Machine Learning"]
    },
    {
      id: "cb-2",
      title: "Advanced Component Patterns & Design Systems",
      status: "Research & Exploration",
      focusArea: "Frontend Performance & UX Architecture",
      description: "Refining accessible, high-performance UI components with micro-interactions, smooth scrolling physics, and type-safe state machines.",
      technologies: ["TypeScript", "Tailwind CSS", "Framer Motion", "Vite"]
    }
  ]
};
