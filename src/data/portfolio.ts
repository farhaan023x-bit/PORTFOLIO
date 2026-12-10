export type ProjectCategory = "AI" | "Full-Stack" | "Browser";

export interface SkillRowItem {
  name: string;
  icon?: HeroSkillId;
}

export type HeroSkillId =
  | "react"
  | "nextjs"
  | "typescript"
  | "javascript"
  | "tailwind"
  | "nodejs"
  | "express"
  | "python"
  | "pytorch"
  | "mongodb"
  | "mysql"
  | "fastapi"
  | "streamlit"
  | "gemini"
  | "playwright"
  | "vitest"
  | "git"
  | "github"
  | "vercel"
  | "render"
  | "postman"
  | "html"
  | "xml"
  | "css"
  | "php"
  | "c"
  | "java"
  | "cpp";

export interface FloatingSkill {
  id: HeroSkillId;
  name: string;
  category: string;
  accent: string;
  side: "left" | "right";
  xPercent: number;
  sizePx: number;
  tiltDeg: number;
  swayPx: number;
  durationSec: number;
  delaySec: number;
  reducedTopPercent: number;
}

export interface HighlightSplitCard {
  id: "github" | "linkedin" | "leetcode";
  title: string;
  href?: string;
}

export interface ProjectItem {
  id: string;
  number: string;
  shortTitle: string;
  tileTechLine: string;
  tileBadge?: string;
  tileBg: string;
  tileAccentBar: string;
  tileAccentFill: string;
  title: string;
  pitch: string;
  description: string;
  contribution?: string;
  badge?: string;
  categories: ProjectCategory[];
  stack: string[];
  liveUrl?: string;
  codeUrl: string;
  codeLabel: string;
  /**
   * Optional screenshot path inside /public/projects/ (e.g. "/projects/p2shield.png").
   * When omitted or missing on disk, a custom CSS/SVG cover is rendered.
   */
  image?: string;
  imageAlt: string;
  accentGradient: "orange" | "emerald" | "amber" | "sky";
}

export interface InternshipShowcaseItem {
  id: "iit-ropar" | "1m1b";
  organization: string;
  role: string;
  duration: string;
  programTag: string;
  description: string;
  highlights: string[];
  bgColor: string;
  accentColor: string;
  image: string;
  imageAlt: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  detail?: string;
  /**
   * Path inside /public/certs/ (e.g. "/certs/martinovation.jpg").
   * If missing on disk, a clean typographic placeholder card is rendered instead of a broken image.
   */
  image: string;
  imageAlt: string;
  tag: string;
  leftLabel: string;
  leftHighlight: string;
  leftRest: string;
  statValue: string;
  statLabel: string;
  rightLabel: string;
  rightHighlight: string;
  rightRest: string;
  badgeText: string;
  issuerLabel: string;
  bgColor: string;
  accentColor: string;
  highlightColor: string;
  aspectRatio: number;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  type: "Internship" | "Education";
  subtitle?: string;
  description: string;
  highlights?: string[];
}

export interface StackCategory {
  id: string;
  label: string;
  description: string;
  items: string[];
}

export interface FaqItem {
  id: string;
  number: string;
  tag: string;
  question: string;
  answer: string;
}

export interface PortfolioData {
  site: {
    name: string;
    brand: string;
    title: string;
    description: string;
    // TODO: Set NEXT_PUBLIC_SITE_URL in your deployment environment once your Vercel domain is live.
    url: string;
    location: string;
    jobTitle: string;
    alumniOf: string;
  };
  nav: {
    links: { label: string; href: string; index: string }[];
    resume: {
      label: string;
      // TODO: Place your PDF at /public/Farhan_Resume.pdf so visitors can view/download it directly.
      href: string;
      fileName: string;
    };
  };
  hero: {
    eyebrow: string;
    headline: string;
    tagline: string;
    status: string;
    summary: string;
    scrollHint: string;
    primaryCta: string;
    secondaryCta: string;
    copyEmailCta: string;
    portrait: {
      src: string;
      alt: string;
    };
    scatteredSkills: FloatingSkill[];
    floatingSkills: Omit<
      FloatingSkill,
      | "side"
      | "xPercent"
      | "sizePx"
      | "tiltDeg"
      | "swayPx"
      | "durationSec"
      | "delaySec"
      | "reducedTopPercent"
    >[];
    stats: string[];
  };
  statement: {
    eyebrow: string;
    accentLead: string;
    restLead: string;
    subtitle: string;
    cards: HighlightSplitCard[];
  };
  about: {
    label: string;
    topTag: string;
    bottomTag: string;
    heading: string;
    paragraphs: string[];
    currentlyWorkingOn: string[];
    goals: string[];
    beyondCode: string;
    metrics: {
      value: string;
      label: string;
      detail: string;
      href?: string;
    }[];
    facts: { label: string; value: string }[];
  };
  projects: {
    label: string;
    topTag: string;
    bottomTag: string;
    heading: string;
    filters: ("All" | ProjectCategory)[];
    items: ProjectItem[];
    moreLabel: string;
    moreUrl: string;
  };
  toolkitShowcase: {
    eyebrow: string;
    accentLead: string;
    restLead: string;
    subtitle: string;
    skills: {
      id: HeroSkillId;
      name: string;
    }[];
  };
  internships: {
    label: string;
    topTag: string;
    bottomTag: string;
    heading: string;
    subtitle: string;
    rightTag: string;
    items: InternshipShowcaseItem[];
  };
  honors: {
    label: string;
    topTag: string;
    bottomTag: string;
    heading: string;
    subtitle: string;
    rightTag: string;
    certificates: CertificateItem[];
    leetcodeStat: {
      count: string;
      label: string;
      sublabel: string;
      url: string;
      cta: string;
    };
  };
  experience: {
    label: string;
    topTag: string;
    bottomTag: string;
    heading: string;
    items: ExperienceItem[];
  };
  stack: {
    label: string;
    topTag: string;
    bottomTag: string;
    heading: string;
    categories: StackCategory[];
    marqueeItems: string[];
  };
  faq: {
    label: string;
    heading: string;
    items: FaqItem[];
  };
  skills: {
    eyebrow: string;
    accentLead: string;
    restLead: string;
    caption: string;
    ctaLabel: string;
    ctaHref: string;
    items: SkillRowItem[];
  };
  contact: {
    label: string;
    topTag: string;
    bottomTag: string;
    headline: string;
    description: string;
    email: string;
    sendEmailLabel: string;
    copyEmailLabel: string;
    copiedToast: string;
  };
  socials: {
    github: { label: string; handle: string; url: string };
    linkedin: { label: string; handle: string; url: string };
    leetcode: { label: string; handle: string; url: string };
    instagram: { label: string; handle: string; url: string };
    email: { label: string; address: string; url: string };
  };
  footer: {
    copyright: string;
    backToTopLabel: string;
  };
}

export const portfolio: PortfolioData = {
  site: {
    name: "Farhan Iqbal Hussain",
    brand: "Farhan",
    title: "Farhan Iqbal Hussain | Full-Stack Software Developer",
    description:
      "Portfolio of Farhan Iqbal Hussain, a B.Tech CSE student (CGPA 9.03) building full-stack web apps with the MERN stack, TypeScript, and Python.",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://farhaniqbal.vercel.app",
    location: "Ranchi, India",
    jobTitle: "Software Engineer & Full-Stack Developer",
    alumniOf: "Amity University Jharkhand",
  },
  nav: {
    links: [
      { index: "01", label: "Background", href: "#background" },
      { index: "02", label: "Projects", href: "#projects" },
      { index: "03", label: "Internships", href: "#internships" },
      { index: "04", label: "Achievements", href: "#achievements" },
      { index: "05", label: "Skills", href: "#skills" },
      { index: "06", label: "Contact", href: "#contact" },
    ],
    resume: {
      label: "Resume",
      // TODO: Place your PDF at /public/Farhan_Resume.pdf so visitors can preview and download it directly.
      href: "/Farhan_Resume.pdf",
      fileName: "Farhan_Resume.pdf",
    },
  },
  hero: {
    eyebrow: "Hi, I'm Farhan.",
    headline: "I build full-stack web applications and backend systems.",
    tagline: "FULL-STACK DEVELOPER • MERN • HACKATHON WINNER",
    status: "Open to SWE & Full-Stack Internships · Ranchi, India",
    summary:
      "B.Tech CSE undergraduate (CGPA 9.03) building full-stack web applications with TypeScript, the MERN stack, and Python. Winner of the 24-hour Martinovation hackathon with P2Shield, and builder of FasalRakshak.",
    scrollHint: "SCROLL TO EXPLORE",
    primaryCta: "View Projects",
    secondaryCta: "Resume",
    copyEmailCta: "Copy Email",
    portrait: {
      src: "/farhan-portrait.png",
      alt: "Portrait of Farhan Iqbal Hussain",
    },
    scatteredSkills: [
      {
        id: "react",
        name: "React.js",
        category: "Frontend",
        accent: "#61DAFB",
        side: "left",
        xPercent: 3,
        sizePx: 124,
        tiltDeg: -4,
        swayPx: 14,
        durationSec: 18,
        delaySec: -2,
        reducedTopPercent: 18,
      },
      {
        id: "typescript",
        name: "TypeScript",
        category: "Typed JS",
        accent: "#3178C6",
        side: "left",
        xPercent: 15,
        sizePx: 108,
        tiltDeg: 5,
        swayPx: -12,
        durationSec: 22,
        delaySec: -9,
        reducedTopPercent: 36,
      },
      {
        id: "nodejs",
        name: "Node.js",
        category: "Runtime",
        accent: "#68A063",
        side: "left",
        xPercent: 4,
        sizePx: 118,
        tiltDeg: 3,
        swayPx: 11,
        durationSec: 20,
        delaySec: -14,
        reducedTopPercent: 56,
      },
      {
        id: "mongodb",
        name: "MongoDB",
        category: "Database",
        accent: "#47A248",
        side: "left",
        xPercent: 17,
        sizePx: 104,
        tiltDeg: -5,
        swayPx: -15,
        durationSec: 25,
        delaySec: -5,
        reducedTopPercent: 72,
      },
      {
        id: "express",
        name: "Express.js",
        category: "REST APIs",
        accent: "#FFFCFB",
        side: "left",
        xPercent: 9,
        sizePx: 110,
        tiltDeg: -2,
        swayPx: 12,
        durationSec: 19,
        delaySec: -16,
        reducedTopPercent: 26,
      },
      {
        id: "python",
        name: "Python",
        category: "Language",
        accent: "#F7CA3E",
        side: "right",
        xPercent: 4,
        sizePx: 124,
        tiltDeg: 4,
        swayPx: -14,
        durationSec: 19,
        delaySec: -3,
        reducedTopPercent: 16,
      },
      {
        id: "java",
        name: "Java",
        category: "Language",
        accent: "#EE4C2C",
        side: "right",
        xPercent: 16,
        sizePx: 110,
        tiltDeg: -5,
        swayPx: 12,
        durationSec: 23,
        delaySec: -11,
        reducedTopPercent: 35,
      },
      {
        id: "cpp",
        name: "C++",
        category: "Systems",
        accent: "#00599C",
        side: "right",
        xPercent: 5,
        sizePx: 116,
        tiltDeg: -3,
        swayPx: -11,
        durationSec: 21,
        delaySec: -15,
        reducedTopPercent: 54,
      },
      {
        id: "mysql",
        name: "MySQL",
        category: "Database",
        accent: "#8AB4F8",
        side: "right",
        xPercent: 18,
        sizePx: 106,
        tiltDeg: 5,
        swayPx: 14,
        durationSec: 24,
        delaySec: -7,
        reducedTopPercent: 72,
      },
      {
        id: "git",
        name: "Git",
        category: "Version Control",
        accent: "#F05032",
        side: "right",
        xPercent: 9,
        sizePx: 110,
        tiltDeg: 2,
        swayPx: -13,
        durationSec: 18,
        delaySec: -13,
        reducedTopPercent: 64,
      },
    ],
    floatingSkills: [
      {
        id: "react",
        name: "React.js",
        category: "Frontend",
        accent: "#61DAFB",
      },
      {
        id: "typescript",
        name: "TypeScript",
        category: "Typed JS",
        accent: "#3178C6",
      },
      {
        id: "nodejs",
        name: "Node.js",
        category: "Express · REST",
        accent: "#68A063",
      },
      {
        id: "python",
        name: "Python",
        category: "Language",
        accent: "#F7CA3E",
      },
      {
        id: "mongodb",
        name: "MongoDB",
        category: "NoSQL · CRUD",
        accent: "#47A248",
      },
      {
        id: "mysql",
        name: "MySQL",
        category: "Database",
        accent: "#00758F",
      },
    ],
    stats: [
      "9.03 CGPA",
      "200+ LeetCode problems",
      "1 hackathon win",
      "2 internships",
    ],
  },
  statement: {
    eyebrow: "ABOUT ME",
    accentLead: "I'm Farhan Iqbal Hussain.",
    restLead:
      "I build full-stack web apps, explore AI-powered ideas, and ship practical software.",
    subtitle: "WHERE I BUILD, CONNECT, AND SOLVE PROBLEMS.",
    cards: [
      {
        id: "github",
        title: "GITHUB",
        href: "https://github.com/farhaan023x-bit",
      },
      {
        id: "linkedin",
        title: "LINKEDIN",
        href: "https://www.linkedin.com/in/farhan-iqbal-8314b1372/",
      },
      {
        id: "leetcode",
        title: "LEETCODE",
        href: "https://leetcode.com/u/Farhaan023x",
      },
    ],
  },
  about: {
    label: "01 / BACKGROUND",
    topTag: "B.TECH CSE",
    bottomTag: "CGPA 9.03",
    heading: "BACKGROUND",
    paragraphs: [
      "I'm a third-year B.Tech CSE student at Amity University Jharkhand focused on full-stack web engineering and practical problem-solving.",
      "Through internships at IIT Ropar and 1M1B, I gained hands-on experience building features in collaborative engineering environments alongside coursework in DSA, OOP, DBMS, Operating Systems, and Computer Networks.",
    ],
    currentlyWorkingOn: [
      "DSA & algorithmic problem-solving",
      "Building full-stack apps with MERN & Next.js",
      "Learning AI concepts and practical API workflows",
    ],
    goals: [
      "Joining an SWE or Full-Stack engineering team as an intern",
      "Contributing to open-source projects and communities",
      "Shipping software that solves clear, real-world problems",
    ],
    beyondCode:
      "Playing guitar in my free time, gaming, and exploring new developer tools.",
    metrics: [
      {
        value: "9.03/10",
        label: "CGPA",
        detail: "B.Tech CSE · Amity (2028)",
      },
      {
        value: "200+",
        label: "LeetCode",
        detail: "DSA problems solved",
        href: "https://leetcode.com/u/Farhaan023x",
      },
      {
        value: "1",
        label: "Hackathon Win",
        detail: "1st Place · Martinovation (24h)",
      },
      {
        value: "2",
        label: "Internships",
        detail: "IIT Ropar & 1M1B",
      },
    ],
    facts: [
      { label: "Location", value: "Ranchi, Jharkhand" },
      {
        label: "Degree",
        value: "B.Tech CSE · Expected 2028",
      },
      {
        label: "Core Stack",
        value: "MERN Stack · C++ · Next.js · JavaScript",
      },
      { label: "Availability", value: "Open to SWE & Full-Stack internships" },
    ],
  },
  projects: {
    label: "02 PROJECTS",
    topTag: "SELECTED",
    bottomTag: "SHOWCASE",
    heading: "PROJECTS",
    filters: ["All", "AI", "Full-Stack", "Browser"],
    items: [
      {
        id: "p2shield",
        number: "01",
        shortTitle: "P2SHIELD",
        tileTechLine: "TYPESCRIPT · CHROME EXTENSION",
        tileBadge: "WINNER · HACKATHON",
        tileBg: "#E52B20",
        tileAccentBar: "#E52B20",
        tileAccentFill: "#F5F5F4",
        title: "P2Shield — Pre-LLM Privacy Firewall (Team TechKnights)",
        pitch:
          "On-device Manifest V3 Chrome extension that sanitizes sensitive prompt data before it reaches any LLM.",
        description:
          'Built with Team TechKnights using a policy-driven detection engine for 28 sensitive data types (Aadhaar, PAN, cards, API keys) via checksum validation, heuristics, 4 privacy profiles, and a 0–100 risk score with zero network requests. Includes Undo and optional on-device Gemini Nano "Smart mode", verified with Vitest and 30 Playwright end-to-end tests.',
        contribution:
          "Built the extension's frontend UI and interactive privacy views with Team TechKnights, and led the live pitch and product demo in front of the hackathon judges.",
        badge: "Winner · 24-hour Martinovation hackathon · ₹20,000",
        categories: ["Browser", "Full-Stack"],
        stack: [
          "TypeScript",
          "Chrome Extension (MV3)",
          "Gemini Nano",
          "Vitest",
          "Playwright",
        ],
        liveUrl: "https://p2shield.vercel.app",
        codeUrl: "https://github.com/farhaan023x-bit/P2Shield",
        codeLabel: "Team repo",
        image: "/projects/p2shield.png",
        imageAlt: "P2Shield Pre-LLM Privacy Firewall preview",
        accentGradient: "orange",
      },
      {
        id: "fasalrakshak",
        number: "02",
        shortTitle: "FASALRAKSHAK",
        tileTechLine: "PYTHON · PYTORCH · FASTAPI",
        tileBg: "#1F4B43",
        tileAccentBar: "#3DB88E",
        tileAccentFill: "#E3F5EE",
        title: "FasalRakshak — Crop Disease Detection & Advisory Platform",
        pitch:
          "Multilingual crop-disease diagnosis and agricultural advisory web platform for farmers.",
        description:
          "Built with FastAPI and Streamlit, combining an EfficientNet-B4 classifier across 38 crop/disease classes with Grad-CAM visual heatmaps, ICAR-grounded TF-IDF treatment guidance in 10 Indian languages plus English, voice output, and downloadable PDF prescriptions.",
        categories: ["Full-Stack", "AI"],
        stack: ["Python", "PyTorch", "FastAPI", "Streamlit"],
        liveUrl: "https://fasalrakshak-rouge.vercel.app",
        codeUrl: "https://github.com/farhaan023x-bit/FasalRakshak",
        codeLabel: "Code",
        image: "/projects/fasalrakshak.jpg",
        imageAlt: "FasalRakshak AI Crop Disease Detection & Advisory preview",
        accentGradient: "emerald",
      },
      {
        id: "khaata",
        number: "03",
        shortTitle: "KHAATA",
        tileTechLine: "REACT · NODE · EXPRESS · MONGODB",
        tileBg: "#2B6CB8",
        tileAccentBar: "#5BA2F5",
        tileAccentFill: "#E5EFFB",
        title: "Khaata — MERN Expense Tracker",
        pitch: "Full-stack personal expense manager built with the MERN stack.",
        description:
          "Features RESTful CRUD endpoints with Node.js and Express, modular React components, and MongoDB persistence deployed on Vercel.",
        categories: ["Full-Stack"],
        stack: ["React.js", "Node.js", "Express.js", "MongoDB"],
        liveUrl: "https://khaata-personal-expense-tracker.vercel.app",
        codeUrl:
          "https://github.com/farhaan023x-bit/Khaata-Personal-Expense-Tracker",
        codeLabel: "Code",
        image: "/projects/khaata.png",
        imageAlt: "Khaata MERN Expense Tracker preview",
        accentGradient: "amber",
      },
    ],
    moreLabel: "See all repositories on GitHub →",
    moreUrl: "https://github.com/farhaan023x-bit",
  },
  toolkitShowcase: {
    eyebrow: "CORE TOOLKIT",
    accentLead: "Built for real-world use.",
    restLead:
      "Shipping full-stack web apps, REST APIs, and scalable backend systems.",
    subtitle:
      "MERN STACK, TYPESCRIPT, PYTHON, JAVA & DATABASES ACROSS FULL-STACK BUILDS.",
    skills: [
      { id: "react", name: "React.js" },
      { id: "nextjs", name: "Next.js" },
      { id: "typescript", name: "TypeScript" },
      { id: "javascript", name: "JavaScript" },
      { id: "tailwind", name: "Tailwind CSS" },
      { id: "nodejs", name: "Node.js" },
      { id: "express", name: "Express.js" },
      { id: "mongodb", name: "MongoDB" },
      { id: "mysql", name: "MySQL" },
      { id: "python", name: "Python" },
      { id: "java", name: "Java" },
      { id: "cpp", name: "C++" },
      { id: "c", name: "C" },
      { id: "php", name: "PHP" },
      { id: "html", name: "HTML" },
      { id: "xml", name: "XML" },
      { id: "css", name: "CSS" },
      { id: "postman", name: "Postman" },
      { id: "git", name: "Git" },
      { id: "github", name: "GitHub" },
      { id: "vercel", name: "Vercel" },
      { id: "render", name: "Render" },
    ],
  },
  internships: {
    label: "03 INTERNSHIPS",
    topTag: "FEATURED",
    bottomTag: "EXPERIENCE",
    heading: "INTERNSHIPS",
    subtitle:
      "HANDS-ON ENGINEERING EXPERIENCE IN WEB DEVELOPMENT & APPLIED SUSTAINABILITY WORKFLOWS.",
    rightTag: "CERTIFICATES",
    items: [
      {
        id: "iit-ropar",
        organization: "IIT ROPAR",
        role: "Web Development Intern",
        duration: "Jan 2026 – Mar 2026",
        programTag: "STRUCTURED INTERNSHIP",
        description:
          "Engineered responsive frontend modules and contributed to full-stack feature implementation using modern web standards.",
        highlights: [
          "Component-driven frontend architecture",
          "Cross-device responsive UI implementation",
          "End-to-end feature implementation tasks",
        ],
        bgColor: "#161615",
        accentColor: "#E52B20",
        image: "/certs/iit-ropar.jpg",
        imageAlt: "IIT Ropar Web Development Internship certificate",
      },
      {
        id: "1m1b",
        organization: "1M1B",
        role: "AI in Sustainability Intern",
        duration: "Jul 2026 – Sep 2026",
        programTag: "ML & UN SDGS",
        description:
          "Completed guided machine learning modules and framed practical use cases for sustainability challenges aligned with the UN SDGs.",
        highlights: [
          "Completed guided machine learning modules",
          "Framed applied sustainability use cases with ML tools",
          "Aligned solutions with UN Sustainable Development Goals (SDGs)",
        ],
        bgColor: "#1F4B43",
        accentColor: "#3DB88E",
        image: "/certs/1m1b.jpg",
        imageAlt: "1M1B AI in Sustainability Internship certificate",
      },
    ],
  },
  honors: {
    label: "04 ACHIEVEMENTS",
    topTag: "REAL WORLD",
    bottomTag: "CREDENTIALS",
    heading: "ACHIEVEMENTS",
    subtitle:
      "NATIONAL HACKATHON WIN, NPTEL HONORS & COMPETITIVE PROBLEM SOLVING.",
    rightTag: "RESULTS",
    certificates: [
      {
        id: "martinovation",
        title: "Winner, 24-hour Martinovation hackathon",
        issuer: "Martinovation Hackathon",
        detail: "₹20,000 prize, for P2Shield (Team TechKnights)",
        image: "/certs/martinovation.jpg",
        imageAlt: "24-hour Martinovation hackathon winner certificate",
        tag: "Hackathon Win",
        leftLabel: "RESULT",
        leftHighlight: "Secured 1st place",
        leftRest: "building P2Shield in 24 hours.",
        statValue: "₹20,000",
        statLabel: "CASH PRIZE · 1ST PLACE",
        rightLabel: "RECOGNITION",
        rightHighlight: "Pre-LLM privacy firewall",
        rightRest: "crafted with Team TechKnights.",
        badgeText: "MT",
        issuerLabel: "MARTINOVATION HACKATHON",
        bgColor: "#8F1D18",
        accentColor: "#FF6B5B",
        highlightColor: "#FFD670",
        aspectRatio: 1.423,
      },
      {
        id: "nptel-dbms",
        title: "Database Management System — NPTEL",
        issuer: "NPTEL",
        detail: "Top 5% among participants",
        image: "/certs/nptel-dbms.jpg",
        imageAlt: "NPTEL Database Management System Top 5% certificate",
        tag: "NPTEL Honors",
        leftLabel: "RESULT",
        leftHighlight: "Earned national honors",
        leftRest: "in relational design & SQL.",
        statValue: "TOP 5%",
        statLabel: "AMONG ALL PARTICIPANTS",
        rightLabel: "CERTIFICATION",
        rightHighlight: "Database Management",
        rightRest: "System certification.",
        badgeText: "DB",
        issuerLabel: "NPTEL · DBMS HONORS",
        bgColor: "#1B3B6F",
        accentColor: "#5BA2F5",
        highlightColor: "#7CC4FF",
        aspectRatio: 1.414,
      },
      {
        id: "nptel-python",
        title: "The Joy of Computing Using Python — NPTEL",
        issuer: "NPTEL · IIT Madras",
        detail:
          "86% consolidated score · Elite + Silver (12-week course, Jul–Oct 2025)",
        image: "/certs/nptel-python.jpg",
        imageAlt:
          "NPTEL The Joy of Computing using Python Elite Silver certificate",
        tag: "Elite + Silver",
        leftLabel: "RESULT",
        leftHighlight: "Completed 12-week",
        leftRest: "course with Elite + Silver honors.",
        statValue: "86%",
        statLabel: "CONSOLIDATED SCORE",
        rightLabel: "CERTIFICATION",
        rightHighlight: "The Joy of Computing",
        rightRest: "using Python · IIT Madras.",
        badgeText: "PY",
        issuerLabel: "NPTEL · IIT MADRAS",
        bgColor: "#164237",
        accentColor: "#3DB88E",
        highlightColor: "#8CEAC8",
        aspectRatio: 1.414,
      },
    ],
    leetcodeStat: {
      count: "200+",
      label: "Problems solved on LeetCode",
      sublabel:
        "Consistent practice in Data Structures, Algorithms & problem solving",
      url: "https://leetcode.com/u/Farhaan023x",
      cta: "View LeetCode profile",
    },
  },
  experience: {
    label: "04 / TRAJECTORY",
    topTag: "INTERNSHIPS",
    bottomTag: "EDUCATION",
    heading: "TRAJECTORY",
    items: [
      {
        id: "1m1b-intern",
        role: "AI in Sustainability Intern",
        organization: "1M1B",
        type: "Internship",
        subtitle: "Jul 2026 – Sep 2026",
        description:
          "Completed guided machine learning modules and framed practical use cases for sustainability challenges aligned with the UN SDGs.",
      },
      {
        id: "iit-ropar-intern",
        role: "Web Development Intern",
        organization: "IIT Ropar",
        type: "Internship",
        subtitle: "Jan 2026 – Mar 2026",
        description:
          "Engineered responsive frontend modules and contributed to full-stack feature implementation using modern web standards.",
      },
      {
        id: "amity-btech",
        role: "B.Tech CSE",
        organization: "Amity University Jharkhand",
        type: "Education",
        subtitle: "2028 expected · CGPA 9.03/10",
        description: "Undergraduate studies in Computer Science & Engineering.",
        highlights: [
          "DSA",
          "OOP",
          "DBMS",
          "Operating Systems",
          "Computer Networks",
        ],
      },
    ],
  },
  stack: {
    label: "05 / TOOLKIT",
    topTag: "PRODUCTION",
    bottomTag: "FUNDAMENTALS",
    heading: "TECH STACK",
    categories: [
      {
        id: "languages",
        label: "Languages",
        description:
          "Systems, object-oriented, scripting, and typed web languages.",
        items: [
          "C",
          "C++",
          "Java",
          "Python",
          "JavaScript",
          "TypeScript",
          "PHP",
        ],
      },
      {
        id: "web",
        label: "Web",
        description:
          "Markup, responsive styling, component UI, and JavaScript runtimes.",
        items: ["HTML", "CSS", "XML", "React.js", "Node.js", "Express.js"],
      },
      {
        id: "backend",
        label: "Backend & APIs",
        description:
          "REST services, middleware pipelines, and database integration.",
        items: [
          "MERN backend development (Express routing, middleware, CRUD, MongoDB integration)",
          "RESTful API design",
          "Postman",
        ],
      },
      {
        id: "databases",
        label: "Databases",
        description: "Document and relational persistence layers.",
        items: ["MongoDB", "MySQL"],
      },
      {
        id: "tools",
        label: "Tools",
        description: "Version control, collaboration, and cloud deployment.",
        items: ["Git", "GitHub", "Vercel"],
      },
      {
        id: "core-cs",
        label: "Core CS",
        description:
          "Foundational computer science coursework and problem-solving.",
        items: [
          "Data Structures & Algorithms",
          "OOP",
          "DBMS",
          "Operating Systems",
          "Computer Networks",
        ],
      },
    ],
    marqueeItems: [
      "TypeScript",
      "JavaScript",
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
      "MySQL",
      "Python",
      "Java",
      "C++",
      "C",
      "PHP",
      "HTML",
      "CSS",
      "Postman",
      "Vercel",
      "Git",
      "GitHub",
    ],
  },
  faq: {
    label: "06 / QUICK ANSWERS",
    heading: "ANSWERS",
    items: [
      {
        id: "roles",
        number: "01",
        tag: "INTERNSHIPS",
        question: "What internship roles am I currently looking for?",
        answer:
          "I am seeking Software Engineering and Full-Stack Developer internships. I am a B.Tech CSE undergraduate at Amity University Jharkhand (expected 2028) with a 9.03/10 CGPA, based in Ranchi, Jharkhand.",
      },
      {
        id: "p2shield",
        number: "02",
        tag: "TEAM PROJECT",
        question: "What was built in P2Shield and how is privacy enforced?",
        answer:
          "Built with Team TechKnights, P2Shield is a Manifest V3 Chrome extension that sanitizes sensitive prompt data on-device before it reaches any LLM, with zero network requests. I worked mainly on the extension's UI and delivered the final pitch to the hackathon judges. Under the hood, it features a policy-driven engine for 28 data types, 4 privacy profiles, a 0–100 risk score, optional Gemini Nano Smart mode, Undo, and testing via Vitest and 30 Playwright end-to-end tests—winning the 24-hour Martinovation hackathon (₹20,000 prize).",
      },
      {
        id: "fasalrakshak",
        number: "03",
        tag: "APPLIED AI",
        question: "What makes FasalRakshak more than a standard model wrapper?",
        answer:
          "FasalRakshak pairs an EfficientNet-B4 classifier across 38 crop/disease classes with Grad-CAM heatmaps to explain each prediction visually, plus ICAR-grounded treatment advice via TF-IDF RAG in 10 Indian languages and English, voice output, and PDF prescriptions served through FastAPI and Streamlit.",
      },
      {
        id: "fundamentals",
        number: "04",
        tag: "CS & BACKEND",
        question: "What is my backend and core CS foundation?",
        answer:
          "I work across the MERN stack (Express routing, middleware, CRUD, MongoDB integration), RESTful API design, Postman, and MySQL, alongside 200+ LeetCode problems solved and university coursework in DSA, OOP, DBMS, Operating Systems, and Computer Networks.",
      },
    ],
  },
  skills: {
    eyebrow: "TECHNICAL SKILLS",
    accentLead: "Explore my expertise",
    restLead: "and tech stack.",
    caption: "LANGUAGES, FRAMEWORKS, BACKEND, DATABASES & DEPLOYMENT.",
    ctaLabel: "VIEW MY PROJECTS →",
    ctaHref: "#projects",
    items: [
      { name: "React.js", icon: "react" },
      { name: "Next.js", icon: "nextjs" },
      { name: "TypeScript", icon: "typescript" },
      { name: "JavaScript", icon: "javascript" },
      { name: "Tailwind CSS", icon: "tailwind" },
      { name: "Node.js", icon: "nodejs" },
      { name: "Express.js", icon: "express" },
      { name: "MongoDB", icon: "mongodb" },
      { name: "MySQL", icon: "mysql" },
      { name: "Postman", icon: "postman" },
      { name: "Python", icon: "python" },
      { name: "Java", icon: "java" },
      { name: "C++", icon: "cpp" },
      { name: "C", icon: "c" },
      { name: "PHP", icon: "php" },
      { name: "HTML", icon: "html" },
      { name: "XML", icon: "xml" },
      { name: "CSS", icon: "css" },
      { name: "Git / GitHub", icon: "github" },
      { name: "Vercel / Render", icon: "render" },
    ],
  },
  contact: {
    label: "06 / CONTACT",
    topTag: "OPEN TO WORK",
    bottomTag: "RANCHI, INDIA",
    headline: "LET'S BUILD SOMETHING TOGETHER.",
    description:
      "Have an internship opportunity, role, or project in mind? Reach out directly below.",
    email: "farhaan023x@gmail.com",
    sendEmailLabel: "Send Email",
    copyEmailLabel: "Copy Email",
    copiedToast: "Email copied",
  },
  socials: {
    github: {
      label: "GitHub",
      handle: "farhaan023x-bit",
      url: "https://github.com/farhaan023x-bit",
    },
    linkedin: {
      label: "LinkedIn",
      handle: "farhan-iqbal-8314b1372",
      url: "https://www.linkedin.com/in/farhan-iqbal-8314b1372/",
    },
    leetcode: {
      label: "LeetCode",
      handle: "Farhaan023x",
      url: "https://leetcode.com/u/Farhaan023x",
    },
    instagram: {
      label: "Instagram",
      handle: "_farrhaannn__",
      url: "https://www.instagram.com/_farrhaannn__/",
    },
    email: {
      label: "Email",
      address: "farhaan023x@gmail.com",
      url: "mailto:farhaan023x@gmail.com",
    },
  },
  footer: {
    copyright: "© 2026 Farhan Iqbal Hussain · Ranchi, India",
    backToTopLabel: "Back to top",
  },
};
