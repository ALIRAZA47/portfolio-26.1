export const siteMeta = {
  title: "Ali Raza Khan | AI-Focused Team Lead Software Engineer",
  description:
    "Freelance-ready portfolio of Ali Raza Khan featuring AI products, LLM integrations, custom chatbots, AI agents, and high-performance full-stack engineering.",
};

export const profile = {
  name: "Ali Raza Khan",
  title: "Team Lead Software Engineer",
  location: "Lahore, Pakistan",
  intro:
    "I build fast, reliable web products for startups and growth teams. My work spans full-stack SaaS, performance engineering, and AI-native experiences powered by LLMs.",
  tagline:
    "If you need a developer who can own product thinking, architecture, and execution, I can help you ship faster with fewer risks.",
  heroStack: [
    "React",
    "TypeScript",
    "Nest.js",
    "LLMs",
    "LangChain",
    "AI Agents",
    "Custom Chatbots",
  ],
  heroMetrics: [
    { label: "Years", value: "5+" },
    { label: "Projects", value: "15+" },
    { label: "Users Impacted", value: "1M+" },
    { label: "Reliability", value: "99.9%" },
  ],
  social: [
    { label: "GitHub", href: "https://github.com/ALIRAZA47" },
    { label: "LinkedIn", href: "https://linkedin.com/in/khanaliraza" },
    { label: "Email", href: "mailto:khan47.aliraza@gmail.com" },
  ],
};

export const about = {
  heading: "I help teams ship premium products with speed and confidence",
  paragraphs: [
    "I work at the intersection of product strategy and engineering execution. From zero-to-one builds to production upgrades, I focus on measurable outcomes, not just shipping code.",
    "My specialty is building AI-enhanced web apps with strong UX and reliable backend systems: LLM integrations, custom chatbots, AI agents, and scalable full-stack architecture.",
  ],
  highlights: [
    "Full-stack product architecture",
    "LLM integration and prompt workflows",
    "Custom chatbots and AI agents",
    "LangChain and RAG patterns",
    "Performance and reliability optimization",
    "Freelance-friendly communication and delivery",
  ],
};

export const skillGroups = [
  {
    group: "Frontend Systems",
    description:
      "Accessible, high-performance interfaces with modern animation and maintainable component architecture.",
    skills: [
      { name: "React.js", level: 96 },
      { name: "TypeScript", level: 94 },
      { name: "Next.js", level: 92 },
      { name: "Vue.js", level: 88 },
    ],
  },
  {
    group: "Backend and Data",
    description:
      "Typed APIs, background jobs, data modeling, and production-safe delivery pipelines.",
    skills: [
      { name: "Node.js", level: 95 },
      { name: "Nest.js", level: 93 },
      { name: "MongoDB", level: 90 },
      { name: "PostgreSQL", level: 86 },
    ],
  },
  {
    group: "AI Engineering",
    description:
      "Building AI-native product capabilities with practical architecture, observability, and control.",
    skills: [
      { name: "LLM Integration", level: 92 },
      { name: "Custom Chatbots", level: 91 },
      { name: "AI Agents", level: 88 },
      { name: "LangChain", level: 87 },
    ],
  },
  {
    group: "Cloud and Reliability",
    description:
      "Operational discipline with secure defaults, observability, and scalable runtime behavior.",
    skills: [
      { name: "AWS", level: 89 },
      { name: "Docker", level: 87 },
      { name: "Redis", level: 85 },
      { name: "Microservices", level: 91 },
    ],
  },
];

export const projects = [
  {
    id: "grant-assistant",
    code: "PRJ_001",
    title: "Grant Assistant - AI Grantwriting Platform",
    description:
      "Contributed to platform features for an AI-powered grantwriting product helping nonprofits save time and win more grants.",
    detail:
      "Worked on product modules and delivery workflows for platform.grantassistant.ai. Focused on execution quality, UI reliability, and scalable product behavior for mission-driven users.",
    tech: [
      "React",
      "TypeScript",
      "Redux",
      "SaaS Platform",
      "AI Workflows",
      "Performance Optimization",
    ],
    links: [
      { label: "Platform", href: "https://platform.grantassistant.ai" },
      { label: "Website", href: "https://grantassistant.ai" },
    ],
    flags: ["Featured", "Production"],
    outcomes: [
      "Supported delivery of production-grade platform features",
      "Improved user flow quality and interface consistency",
      "Contributed to faster iteration in an AI product environment",
    ],
  },
  {
    id: "automato-ai",
    code: "PRJ_002",
    title: "Automato AI - E-commerce Optimization App",
    description:
      "AI-powered platform for automating and optimizing Amazon product listings with high-converting content generation and real-time seller workflows.",
    detail:
      "Built around Amazon SP API workflows and LLM-powered copy generation. The platform focuses on scalable content pipelines, conversion-focused templates, and fast feedback loops for listing optimization.",
    tech: [
      "Nest.js",
      "React.js",
      "MongoDB",
      "Microservices",
      "AWS",
      "Amazon SP API",
      "OpenAI API",
    ],
    links: [],
    flags: ["Featured", "NDA"],
    outcomes: [
      "Reduced listing creation cycle with AI-assisted workflows",
      "Improved content consistency across catalog operations",
      "Enabled scalable architecture for growth",
    ],
  },
  {
    id: "flowstate",
    code: "PRJ_003",
    title: "FlowState - Personal Progress Tracking App",
    description:
      "Open-source tracking app for managing reading, learning, media, and activities with rich metadata and analytics.",
    detail:
      "Built and published FlowState with Next.js 15 and TypeScript. It includes Firebase auth, Firestore sync, category-based dynamic forms, analytics dashboards, and responsive UX patterns.",
    tech: [
      "Next.js 15",
      "TypeScript",
      "Firebase Auth",
      "Firestore",
      "Tailwind CSS",
      "Zustand",
      "Zod",
    ],
    links: [
      { label: "Live", href: "https://flowstate-teal.vercel.app" },
      { label: "GitHub", href: "https://github.com/ALIRAZA47/flowstate" },
    ],
    flags: ["Open Source", "Featured"],
    outcomes: [
      "Delivered a complete product with auth, analytics, and dynamic schema-driven forms",
      "Implemented cross-device synced tracking workflows via Firestore",
      "Published a public repo suitable for collaboration and extension",
    ],
  },
  {
    id: "bionicwp",
    code: "PRJ_004",
    title: "BionicWP - Managed WordPress Hosting App",
    description:
      "Managed WordPress hosting interface for streamlined site management, provisioning, and performance visibility.",
    detail:
      "Led full-stack development of customer-facing management workflows with emphasis on clean UX and operational reliability for hosting lifecycle tasks.",
    tech: [
      "Vue3",
      "Vuetify",
      "Nest.js",
      "Stripe",
      "AWS",
      "Pusher.js",
      "Redis",
      "Firebase",
    ],
    links: [{ label: "Live", href: "https://my.bionicwp.com" }],
    flags: ["Featured", "NDA"],
    outcomes: [
      "Shipped intuitive user journeys for hosting actions",
      "Enabled payment and provisioning integrations",
      "Improved operational transparency for customers",
    ],
  },
  {
    id: "korio-clinical",
    code: "PRJ_005",
    title: "Korio Clinical - User Management App",
    description:
      "Clinical user-management platform used to administer users and customers participating in medical trial workflows.",
    detail:
      "Focused on secure account lifecycle flows, role-based control, and dashboard clarity for administrative teams handling sensitive user operations.",
    tech: [
      "React.js",
      "Express.js",
      "Node.js",
      "TypeScript",
      "MUI",
      "MongoDB",
      "Azure",
      "Redux",
    ],
    links: [],
    flags: ["Private", "NDA"],
    outcomes: [
      "Centralized user administration for clinical operations",
      "Improved workflow visibility for support teams",
      "Stabilized role-based access patterns",
    ],
  },
  {
    id: "pinsleaf",
    code: "PRJ_006",
    title: "Pinsleaf - Web Link Management App",
    description:
      "Web application for organizing, categorizing, and managing saved links with a clean, efficient interface.",
    detail:
      "Built as a MERN product with practical UX patterns for bookmark organization, searchability, and a polished dashboard experience.",
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "MUI",
      "Stripe",
      "Firebase",
    ],
    links: [],
    flags: ["Case Study"],
    outcomes: [
      "Delivered full-stack architecture from concept to release",
      "Improved content organization through clear IA",
      "Established maintainable MERN foundation",
    ],
  },
];

export const experience = [
  {
    period: "January 2026 - Present",
    role: "Senior Software Engineer",
    company: "Grant Assistant",
    summary:
      "Building AI-powered grantwriting platform features with focus on scalable backend systems, LLM integrations, and production-grade delivery.",
    stack: [
      "Nest.js",
      "AWS",
      "LLMs",
      "Langchain",
      "TypeScript",
      "React",
      "Microservices",
    ],
  },
  {
    period: "July 2025 - December 2025",
    role: "Senior Software Engineer",
    company: "Automato AI",
    summary:
      "Led architecture and implementation of AI-powered products while driving development standards, delivery quality, and microservices scalability.",
    stack: [
      "Nest.js",
      "React.js",
      "MongoDB",
      "Microservices",
      "Firebase",
      "AWS",
      "Amazon SP API",
      "OpenAI",
      "LLMs",
    ],
  },
  {
    period: "May 2022 - June 2025",
    role: "Senior Software Engineer",
    company: "Septem Systems",
    summary:
      "Built full-stack products with Node.js, React, and Vue. Delivered complex features across B2B platforms and collaborated with cross-functional teams for reliable release cycles.",
    stack: [
      "JavaScript",
      "TypeScript",
      "Node.js",
      "Nest.js",
      "Vue.js",
      "React.js",
      "Express.js",
      "MUI",
    ],
  },
  {
    period: "Dec 2022 - Aug 2023",
    role: "Software Engineer (MERN Stack)",
    company: "Pinsleaf",
    summary:
      "Owned design and development of the Pinsleaf application, delivering full-stack functionality with focus on clean UX and maintainable implementation.",
    stack: [
      "JavaScript",
      "TypeScript",
      "Node.js",
      "React.js",
      "Express.js",
      "MUI",
      "Stripe",
      "Firebase",
    ],
  },
];

export const contact = {
  email: "khan47.aliraza@gmail.com",
  phone: "+92 346 4165188",
  location: "Lahore, Pakistan",
  cta: "Startup-grade execution with premium UX: fast delivery, clear communication, and production-ready code from day one.",
  availability: "Open for freelance and contract engagements",
  responseTime: "< 24 hours",
  engagement: "Product builds, AI features, and performance sprints",
  timezone: "PKT (UTC+5), async-friendly worldwide",
  offerings: [
    "LLM integrations and AI feature implementation",
    "Custom chatbot and AI agent development",
    "Full-stack MVPs and production-ready SaaS modules",
    "Performance optimization and UX refinement",
  ],
};
