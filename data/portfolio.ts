export interface Profile {
  name: string;
  initials: string;
  title: string;
  tagline: string;
  email: string;
  phone: string;
  location: string;
  photo: string | null;
  github: string | null;
  linkedin: string | null;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  highlights: string[];
}

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  liveUrl: string | null;
  repoUrl: string | null;
}

export interface SkillCategory {
  id: string;
  title: string;
  skills: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  period: string;
  detail?: string;
}

export interface Highlight {
  label: string;
  value: string;
}

export const profile: Profile = {
  name: "Divya Rathod",
  initials: "DR",
  title: "Software Developer",
  tagline: "Flutter Developer · Cloud & DevOps Enthusiast",
  email: "rathoddivya9925@gmail.com",
  phone: "+91 9537193415",
  location: "Ahmedabad, India",
  photo: null,
  github: "https://github.com/rathod-divya",
  linkedin: "https://www.linkedin.com/in/divya-rathod-250913372",
};

export const introduction =
  "Software professional with 1+ year of Flutter development experience and 4 months of technical support experience. Skilled in troubleshooting, REST APIs, and system support. Currently building hands-on knowledge in Linux, AWS (EC2, S3, IAM), networking, and cloud technologies with a focus on Cloud Support/DevOps roles.";

export const aboutFocus = [
  "Cross-platform mobile & web development with Flutter and Dart",
  "REST API integration and BLoC state management",
  "Technical support for enterprise software systems",
  "Cloud infrastructure learning path: AWS, Linux, networking",
  "Career focus: Cloud Support and DevOps engineering roles",
];

export const heroHighlights: Highlight[] = [
  { label: "Experience", value: "1+ yr Flutter" },
  { label: "Focus", value: "AWS & Cloud" },
  { label: "Location", value: "Ahmedabad" },
];

export const experience: Experience[] = [
  {
    id: "flutter-dev",
    role: "Flutter Developer",
    company: "Professional Experience",
    period: "Dec 2024 – Jan 2026",
    highlights: [
      "Developed and maintained cross-platform mobile and web applications using Flutter and Dart.",
      "Designed responsive and user-friendly UI components to enhance application usability.",
      "Integrated RESTful APIs and implemented BLoC architecture for state management.",
      "Collaborated with cross-functional teams to deliver scalable and efficient solutions.",
      "Performed testing, debugging, and performance optimization for improved user experience.",
    ],
  },
  {
    id: "software-support",
    role: "Software Support (HMS)",
    company: "Hospital Management System",
    period: "Feb 2026 – May 2026",
    highlights: [
      "Provided technical and functional support for Hospital Management System software.",
      "Resolved user issues, handled system operations, and managed reports.",
      "Coordinated with developers to improve system performance.",
    ],
  },
];

export const projects: Project[] = [
  {
    id: "forging-saas",
    title: "Forging Project (SaaS Platform)",
    description:
      "Developed modules including Inventory, Process, Cutting, and Manufacturing. Improved workflow efficiency and enabled real-time data tracking.",
    tags: ["Flutter", "SaaS", "Inventory", "Manufacturing"],
    liveUrl: null,
    repoUrl: null,
  },
  {
    id: "event-management",
    title: "Event Management Application",
    description:
      "Built cross-platform application using Flutter. Implemented event creation, user management, and REST API integration using BLoC.",
    tags: ["Flutter", "BLoC", "REST API", "Cross-platform"],
    liveUrl: null,
    repoUrl: null,
  },
  {
    id: "meeting-management",
    title: "Meeting Management App (AI-based)",
    description:
      "Developed application using AI Prompt Engineering techniques to design meeting scheduling and management workflows.",
    tags: ["Flutter", "AI", "Prompt Engineering", "Scheduling"],
    liveUrl: null,
    repoUrl: null,
  },
];

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: "Languages",
    skills: ["HTML", "CSS", "C", "C++", "Java", "Dart", "Flutter"],
  },
  {
    id: "cloud",
    title: "Cloud & Infrastructure",
    skills: ["AWS (EC2, S3, IAM)", "Linux Basics"],
  },
  {
    id: "support",
    title: "Support Skills",
    skills: ["Troubleshooting", "Bug Reporting", "System Support"],
  },
  {
    id: "tools",
    title: "Tools & Technologies",
    skills: ["REST APIs", "BLoC", "Git"],
  },
  {
    id: "networking",
    title: "Networking",
    skills: ["TCP/IP basics", "DNS", "HTTP/HTTPS"],
  },
];

export const education: Education[] = [
  {
    id: "mca",
    degree: "Master of Computer Application",
    institution: "Silver Oak University",
    period: "2025 – Present",
  },
  {
    id: "bca",
    degree: "Bachelor of Computer Application",
    institution: "Silver Oak University",
    period: "2022 – 2025",
    detail: "CGPA: 8.52",
  },
  {
    id: "hsc",
    degree: "HSC",
    institution: "Higher Secondary Certificate",
    period: "2022",
    detail: "62%",
  },
  {
    id: "ssc",
    degree: "SSC",
    institution: "Secondary School Certificate",
    period: "2020",
    detail: "62%",
  },
];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/education", label: "Education" },
] as const;

export const footerLinks = [
  { href: "/about", label: "About" },
  { href: "/experience", label: "Experience" },
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/education", label: "Education" },
  { href: "/contact", label: "Contact" },
] as const;
