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

export const experience: Experience[] = [];

export const projects: Project[] = [
  {
    title: "Promptly Mini Chatbot",
    subtitle: "AI Chat Web App",
    description:
      "Built a lightweight AI chatbot application with Next.js, TypeScript, and the Google GenAI SDK. Uses Next.js Server Actions for secure server-side Gemini inference, renders structured Markdown replies, and delivers low-latency responses through a clean prompt interface.",
    tech: [
      "Next.js",
      "TypeScript",
      "React",
      "Google GenAI SDK",
      "Tailwind CSS",
      "React Markdown",
    ],
    github: "https://github.com/anishkundu980/Promptly-Mini-Chatbot",
    live: "#",
    image: "/images/project-promptly.png",
    highlights: [
      "Server-side Gemini inference handled securely via Next.js Server Actions",
      "Low-latency conversational responses with graceful loading and error states",
      "Rich formatted output rendered using react-markdown",
      "Clean, responsive fixed prompt bar built with Tailwind CSS",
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
    period: "Aug 2023 – July 2027",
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
  { label: "Project", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];
