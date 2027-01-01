/**
 * ============================================================================
 *  AARON J GONSALVES — PORTFOLIO CONTENT
 * ============================================================================
 *  Populated directly from Aaron's resume PDF.
 *  Edit details, add new projects, links, or awards right here—changes
 *  update automatically across the entire website.
 */

window.PORTFOLIO_DATA = {
  profile: {
    brand: "AARON",
    fullName: "Aaron J Gonsalves",
    role: "Software Engineer & Full-Stack Developer",
    roleBadge: "Software Engineer · BCA",
    location: "Sirsi, Uttara Kannada, India",
    timezone: "Asia/Kolkata",
    timezoneLabel: "IST",
    email: "aarongons127@gmail.com",
    phone: "+91 7795059137",
    phoneHref: "tel:+917795059137",
    availability: "BCA Final Year · Open to software roles & projects",
    heroSummary:
      "A passionate Software Engineer with hands-on experience in designing, developing, and maintaining software solutions with a practical and problem-solving approach.",
    portraitImage: "assets/studio-portrait.jpg",
    portraitAlt: "Minimalist dark editorial developer studio desk with warm lamp lighting",
    portraitCaption: "Aaron J Gonsalves — Sirsi, Uttara Kannada · Mangalore",
    aboutHeading: "Practical software engineering built on strong fundamentals and modern AI workflows.",
    aboutParagraphs: [
      "I'm Aaron J Gonsalves, a Bachelor of Computer Applications (BCA) student at St Agnes Autonomous College, Mangalore (Jul 2023 – Present), originally from Sirsi, Uttara Kannada.",
      "I focus on building full-stack web applications and practical software solutions—from structured relational databases and REST APIs in Node.js, Python, and MySQL to clean, responsive interfaces with HTML, CSS, JavaScript, and React.",
      "Alongside core programming foundations in C, C++, and Java, I actively explore Generative AI, Agentic AI workflows, CI/CD DevOps pipelines, and visual design principles authorized by Adobe."
    ],
    principles: [
      {
        number: "01",
        title: "Practical problem-solving",
        description: "Designing software that tackles real operational friction—from bus ticketing to hospital queues."
      },
      {
        number: "02",
        title: "Structured full-stack thinking",
        description: "Connecting clean database schemas, REST APIs, and intuitive dashboards into reliable systems."
      },
      {
        number: "03",
        title: "Design meets AI workflows",
        description: "Combining Adobe-certified visual design fundamentals with modern Gen AI and agentic development."
      }
    ],
    stats: [
      { value: "2", label: "Full-stack & AI projects" },
      { value: "3", label: "AI, DevOps & Adobe certs" },
      { value: "3", label: "Awards & academic honors" }
    ],
    socials: [
      { label: "Email", url: "mailto:aarongons127@gmail.com" },
      { label: "Phone", url: "tel:+917795059137" },
      { label: "GitHub", url: "https://github.com/" },
      { label: "LinkedIn", url: "https://www.linkedin.com/in/aaron-gonsalves-8921b830a" }
    ]
  },

  filters: ["All", "Full-Stack", "AI / ML", "Hackathon", "Academic"],

  projects: [
    {
      id: "wander-wheels",
      index: "01",
      title: "Wander Wheels",
      subtitle: "Web-based bus ticket booking system with operator & admin dashboards",
      year: "Mar 2026",
      client: "BCA Final Year Project",
      role: "Full-Stack Developer",
      categories: ["Full-Stack", "Academic"],
      image: "assets/project-wander-wheels.svg",
      imageAlt: "Dark editorial visualization of bus seat selection grid and sweeping golden transit routes",
      summary:
        "A complete web-based bus ticket booking platform designed to streamline route discovery, seat selection, digital ticketing, and fleet operations for passengers, operators, and administrators.",
      challenge:
        "Coordinating real-time seat availability, multiple user roles (passengers, bus operators, and admins), and accurate booking records inside one maintainable system.",
      solution:
        "Developed using HTML, CSS, JavaScript, Node.js, and MySQL with a structured relational schema covering users, buses, routes, and bookings—paired with instant e-ticket generation and dedicated admin/operator management dashboards.",
      metrics: [
        { value: "3", label: "Dedicated role views (User, Operator, Admin)" },
        { value: "4+", label: "Core booking workflows" },
        { value: "MySQL", label: "Structured relational schema" }
      ],
      stack: ["HTML", "CSS", "JavaScript", "Node.js", "MySQL"],
      liveUrl: "",
      repoUrl: ""
    },
    {
      id: "opd-queue-management",
      index: "02",
      title: "OPD Queue Management System",
      subtitle: "Smart hospital queue platform with AI-based waiting time prediction",
      year: "Mar 2026",
      client: "Hackathon Project",
      role: "Full-Stack & AI Developer",
      categories: ["Full-Stack", "AI / ML", "Hackathon"],
      image: "assets/project-pulsegrid.jpg",
      imageAlt: "Dark illuminated isometric telemetry grid with champagne-gold optical pulse nodes",
      summary:
        "A Smart Outpatient Department (OPD) Queue Management System built to reduce congestion and improve hospital efficiency through digital appointment booking, token-based queues, and AI-powered wait-time estimates.",
      challenge:
        "Unpredictable outpatient queues create long waiting times and administrative bottlenecks when doctors, tokens, and appointments aren't coordinated dynamically.",
      solution:
        "Engineered a full-stack web application using React, Node.js, Python, and MySQL—exposing clean REST APIs for patient and doctor management, a live token-based queue workflow, an admin dashboard, and AI-based waiting time prediction.",
      metrics: [
        { value: "AI", label: "Waiting time prediction model" },
        { value: "REST", label: "Patient & doctor API layer" },
        { value: "Token", label: "Live queue & admin console" }
      ],
      stack: ["React", "Node.js", "Python", "MySQL", "REST APIs"],
      liveUrl: "",
      repoUrl: ""
    }
  ],

  services: [
    {
      number: "01",
      title: "Full-Stack Web Development",
      tagline: "Responsive frontends backed by structured servers",
      description:
        "Building practical, end-to-end web applications using HTML, CSS, JavaScript, React, Node.js, and Python—complete with clean dashboards, authentication flows, and role-based interfaces.",
      deliverables: ["HTML / CSS / JS", "React Frontends", "Node.js Backends", "Admin Dashboards"]
    },
    {
      number: "02",
      title: "Database Management & REST APIs",
      tagline: "Clean relational modeling and dependable data layers",
      description:
        "Designing structured MySQL database schemas and RESTful APIs to handle users, records, bookings, queues, and operational workflows accurately.",
      deliverables: ["MySQL Schemas", "REST API Design", "CRUD & Data Integrity", "Python Integration"]
    },
    {
      number: "03",
      title: "AI-Assisted & Agentic Development",
      tagline: "Modern Gen AI concepts applied to software builds",
      description:
        "Leveraging Generative AI, prompt engineering, and agentic AI foundations to accelerate development, integrate predictive features, and automate problem-solving workflows.",
      deliverables: ["Gen AI Foundations", "Agentic AI Concepts", "Prompt Engineering", "AI Feature Integration"]
    },
    {
      number: "04",
      title: "DevOps Fundamentals & Visual Design",
      tagline: "Version-controlled shipping with thoughtful presentation",
      description:
        "Applying Git/GitHub collaboration, CI/CD pipeline basics, and Adobe-certified visual design principles—typography, color theory, and clean layout hierarchy—to every project.",
      deliverables: ["Git & GitHub", "CI/CD Pipelines", "Typography & Color", "Layout Design"]
    }
  ],

  education: [
    {
      period: "Jul 2023 — Present",
      degree: "Bachelor of Computer Applications (BCA)",
      institution: "St Agnes Autonomous College, Mangalore",
      highlights: [
        "Developed skills in web development technologies including HTML, CSS, JavaScript, and foundational frameworks.",
        "Built a strong foundation in programming languages including C, C++, and Java for structured, efficient software development.",
        "Awarded Certificate of Merit in the IV Semester."
      ]
    }
  ],

  courses: [
    {
      date: "Nov 2025",
      title: "Graphic Design Certification",
      provider: "Authorized by Adobe · via Coursera",
      points: [
        "Gained knowledge of visual design principles, typography, color theory, and layout design.",
        "Developed skills in creating digital graphics and visual content for web and media."
      ]
    },
    {
      date: "Jun 2025",
      title: "Student Development Program on DEVOPS DECODE: Hands-on Fundamentals",
      provider: "DevOps & CI/CD Workshop",
      points: [
        "Participated in hands-on labs focusing on continuous integration and continuous deployment (CI/CD) pipelines.",
        "Gained practical experience with version control systems such as Git and GitHub."
      ]
    },
    {
      date: "May 2025",
      title: "Student Development Program on GEN AI and AGENTIC AI",
      provider: "Generative & Agentic AI Program",
      points: [
        "Studied foundational concepts of Generative AI, including architecture and applications.",
        "Explored agentic AI principles to design autonomous agent behaviors."
      ]
    }
  ],

  awards: [
    {
      date: "Mar 2026",
      title: "AI Prompt Competition",
      detail: "Recognized in the AI prompt engineering competition."
    },
    {
      date: "IV Semester",
      title: "Certificate of Merit",
      detail: "Awarded for academic excellence during BCA IV Semester at St Agnes Autonomous College."
    },
    {
      date: "Aug 2024",
      title: "Innomodel",
      detail: "Model-making competition recognition."
    }
  ],

  techStack: [
    {
      category: "Technical Skills",
      items: ["Full-Stack Web Development", "Code Development using AI", "Database Management", "REST APIs"]
    },
    {
      category: "Languages & Frameworks",
      items: ["HTML", "CSS", "JavaScript", "React", "Node.js", "Python", "C", "C++", "Java", "MySQL"]
    },
    {
      category: "Tools & Design",
      items: ["Git", "GitHub", "CI/CD Pipelines", "Gen AI / Agentic AI", "Adobe Graphic Design", "Typography & Color Theory"]
    },
    {
      category: "Professional Skills",
      items: ["Communication", "Problem-solving", "Adaptability", "Teamwork", "Time Management"]
    }
  ]
};
