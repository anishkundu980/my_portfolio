// ===== Type Definitions =====

export interface Skill {
  name: string;
  level: number;
}

export interface SkillCategory {
  languages: Skill[];
  frontend: Skill[];
  backend: Skill[];
  tools: Skill[];
}

export interface SocialLinks {
  github: string;
  linkedin: string;
  email: string;
  instagram: string;
}

export interface PersonalInfo {
  name: string;
  title: string;
  subtitle: string;
  email: string;
  phone: string;
  location: string;
  bio: string;
  heroTagline: string;
  social: SocialLinks;
}

export interface Experience {
  title: string;
  company: string;
  period: string;
  description: string;
  skills: string[];
}

export interface Project {
  title: string;
  subtitle: string;
  description: string;
  tech: string[];
  github: string;
  live: string;
  image: string;
  highlights: string[];
}

export interface Education {
  degree: string;
  field: string;
  school: string;
  location: string;
  period: string;
  coursework: string[];
}

export interface NavLink {
  label: string;
  href: string;
}

// ===== Data =====

export const personalInfo: PersonalInfo = {
  name: "Anish Kundu",
  title: "Full-Stack Developer",
  subtitle: "Electronics & Communication Engineering",
  email: "anishkundu980@gmail.com",
  phone: "+91-7384405418",
  location: "Kolkata, West Bengal, India",
  bio: "Electronics & Communication Engineering student at HETC (graduating 2027) with self-driven, hands-on experience in full-stack development, CI/CD automation, and data analytics. Passionate about building scalable web applications with clean, efficient code.",
  heroTagline:
    "I build exceptional digital experiences that are fast, accessible, and visually appealing.",
  social: {
    github: "https://github.com/anishkundu980",
    linkedin: "https://linkedin.com/in/anish-kundu-1a5702341",
    email: "mailto:anishkundu980@gmail.com",
    instagram: "#",
  },
};

export const skills: SkillCategory = {
  languages: [
    { name: "C", level: 75 },
    { name: "C++", level: 80 },
    { name: "JavaScript (ES6+)", level: 90 },
    { name: "TypeScript", level: 75 },
    { name: "HTML5", level: 95 },
    { name: "CSS3", level: 90 },
  ],
  frontend: [
    { name: "React.js", level: 85 },
    { name: "Next.js", level: 75 },
    { name: "Tailwind CSS", level: 90 },
    { name: "Responsive Design", level: 90 },
    { name: "DOM Manipulation", level: 85 },
    { name: "Framer Motion", level: 70 },
  ],
  backend: [
    { name: "Node.js", level: 80 },
    { name: "Express.js", level: 80 },
    { name: "RESTful APIs", level: 80 },
    { name: "MongoDB", level: 75 },
    { name: "SQL", level: 70 },
  ],
  tools: [
    { name: "Git & GitHub", level: 90 },
    { name: "GitHub Actions (CI/CD)", level: 80 },
    { name: "Vercel", level: 85 },
    { name: "Linux CLI", level: 75 },
    { name: "VS Code", level: 90 },
  ],
};

export const experience: Experience[] = [
  {
    title: "Data Analytics Job Simulation",
    company: "Deloitte Australia (Forage)",
    period: "2024",
    description:
      "Completed a comprehensive data analytics job simulation, gaining practical experience in data analysis, visualization, and business insights.",
    skills: ["Data Analysis", "Excel", "Business Insights", "Data Visualization"],
  },
];

export const projects: Project[] = [
  {
    title: "Spotify Clone",
    subtitle: "Full-Stack Music Player",
    description:
      "Built a fully functional music streaming web app from scratch using vanilla HTML5, CSS3 and JavaScript. Features a dynamic audio engine with real-time playback controls, responsive UI replicating Spotify's interface, and CI/CD pipeline with GitHub Actions deploying to Vercel.",
    tech: ["HTML5", "CSS3", "JavaScript (ES6+)", "GitHub Actions", "Vercel"],
    github: "https://github.com/anishkundu980",
    live: "#",
    image: "/images/project-spotify.png",
    highlights: [
      "Dynamic audio engine with play/pause, seek, next/previous, volume controls",
      "Responsive UI with CSS Flexbox/Grid, collapsible sidebar, persistent player bar",
      "Scalable folder-based track loading system",
      "CI/CD pipeline with GitHub Actions auto-deploying to Vercel",
    ],
  },
  {
    title: "Employee Management System",
    subtitle: "React CRUD App",
    description:
      "Interactive Employee Management System with React.js featuring full CRUD operations, local storage persistence, and clean responsive design with Tailwind CSS.",
    tech: ["React.js", "JavaScript (ES6+)", "Tailwind CSS", "Local Storage", "Vite"],
    github: "https://github.com/anishkundu980",
    live: "#",
    image: "/images/project-ems.png",
    highlights: [
      "Full CRUD operations with event handling and state management",
      "Browser Local Storage API for data persistence without backend",
      "Clean, responsive interface with Tailwind CSS",
      "Built with Vite for fast development and builds",
    ],
  },
];

export const education: Education[] = [
  {
    degree: "Bachelor of Technology",
    field: "Electronics & Communication Engineering",
    school: "Hooghly Engineering and Technology College (HETC)",
    location: "Kolkata, West Bengal, India",
    period: "Aug 2023 – May 2027",
    coursework: [
      "Data Structures & Algorithms",
      "Object-Oriented Programming (C++)",
      "Digital Electronics",
      "Computer Networks",
      "Operating Systems",
      "Discrete Mathematics",
    ],
  },
];

export const navLinks: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];
