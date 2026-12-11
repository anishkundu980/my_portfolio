import type { IconType } from "react-icons";
import {
  SiC,
  SiCplusplus,
  SiJavascript,
  SiTypescript,
  SiHtml5,
  SiCss,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiFramer,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiGithub,
  SiGithubactions,
  SiVercel,
  SiLinux,
} from "react-icons/si";
import { TbApi, TbBinaryTree, TbDatabase, TbDevices } from "react-icons/tb";
import { VscVscode } from "react-icons/vsc";
import { FiCode } from "react-icons/fi";

const skillIconMap: Record<string, IconType> = {
  C: SiC,
  "C++": SiCplusplus,
  "JavaScript (ES6+)": SiJavascript,
  TypeScript: SiTypescript,
  HTML5: SiHtml5,
  CSS3: SiCss,
  "React.js": SiReact,
  "Next.js": SiNextdotjs,
  "Tailwind CSS": SiTailwindcss,
  "Responsive Design": TbDevices,
  "DOM Manipulation": TbBinaryTree,
  "Framer Motion": SiFramer,
  "Node.js": SiNodedotjs,
  "Express.js": SiExpress,
  "RESTful APIs": TbApi,
  MongoDB: SiMongodb,
  SQL: TbDatabase,
  "Git & GitHub": SiGithub,
  "GitHub Actions (CI/CD)": SiGithubactions,
  Vercel: SiVercel,
  "Linux CLI": SiLinux,
  "VS Code": VscVscode,
};

export function getSkillIcon(name: string): IconType {
  return skillIconMap[name] ?? FiCode;
}
