"use client";

import { motion } from "framer-motion";
import { FiCode, FiLayout, FiServer, FiTerminal } from "react-icons/fi";
import { skills } from "@/lib/data";
import { getSkillIcon } from "@/lib/skillIcons";

type SkillCategoryKey = keyof typeof skills;

const skillGroups: {
  key: SkillCategoryKey;
  index: string;
  title: string;
  summary: string;
  icon: typeof FiCode;
}[] = [
  {
    key: "languages",
    index: "01",
    title: "Languages",
    summary: "Core programming & markup foundations for web and systems.",
    icon: FiCode,
  },
  {
    key: "frontend",
    index: "02",
    title: "Frontend",
    summary: "Interactive, responsive interfaces with modern React frameworks.",
    icon: FiLayout,
  },
  {
    key: "backend",
    index: "03",
    title: "Backend & Data",
    summary: "Scalable APIs, server logic, and structured database design.",
    icon: FiServer,
  },
  {
    key: "tools",
    index: "04",
    title: "Tools & DevOps",
    summary: "Version control, CI/CD pipelines, and cloud deployment workflows.",
    icon: FiTerminal,
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const rowItem = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

export default function Skills() {
  return (
    <section id="skills" className="w-full py-20 sm:py-24 border-t border-white/[0.06]">
      <div className="w-full px-5 sm:px-8 lg:px-12">
        {/* Editorial Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="mb-14"
        >
          <p className="section-eyebrow mb-3">02 // Capabilities &amp; Stack</p>
          <h2 className="section-heading text-3xl sm:text-4xl md:text-5xl">
            Technical Skills
          </h2>
          <div className="h-px w-full bg-white/[0.08] mt-6" />
        </motion.div>

        {/* Clean Numbered Capability Rows (inspired by debjit-naskar.dev & supratimdev.qzz.io) */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
          className="divide-y divide-white/[0.08] border-b border-white/[0.08]"
        >
          {skillGroups.map((group) => {
            const Icon = group.icon;
            return (
              <motion.article
                key={group.key}
                variants={rowItem}
                className="group py-7 sm:py-8 grid grid-cols-1 md:grid-cols-[88px_minmax(0,0.8fr)_minmax(0,1.4fr)] gap-5 md:gap-8 items-start transition-colors"
              >
                {/* Index + Icon */}
                <div className="flex items-center gap-4 md:flex-col md:items-start md:gap-3">
                  <div className="w-11 h-11 rounded-full border border-white/[0.12] bg-[#0c0c0c] flex items-center justify-center group-hover:border-[#ff4500]/60 group-hover:bg-[#ff4500]/10 transition-colors duration-300">
                    <Icon className="w-5 h-5 text-[#a1a1a1] group-hover:text-[#ff4500] transition-colors duration-300" />
                  </div>
                  <span className="font-mono text-xs text-[#737373] group-hover:text-[#ff4500] transition-colors">
                    {group.index}
                  </span>
                </div>

                {/* Category Title & Summary */}
                <div>
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-white group-hover:text-[#ff4500] transition-colors duration-300">
                    {group.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#888888] leading-relaxed max-w-sm">
                    {group.summary}
                  </p>
                </div>

                {/* Clean Skill Chips */}
                <div className="flex flex-wrap gap-2 md:pt-1">
                  {skills[group.key].map((skill) => {
                    const TechIcon = getSkillIcon(skill.name);
                    return (
                      <span
                        key={skill.name}
                        className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs sm:text-[13px] font-mono text-[#e5e5e5] bg-[#0b0b0b] border border-white/[0.08] hover:border-[#ff4500]/50 hover:bg-[#ff4500]/[0.07] hover:text-white transition-all duration-200"
                      >
                        <TechIcon
                          size={14}
                          className="text-[#ff4500] shrink-0"
                          aria-hidden="true"
                        />
                        {skill.name}
                      </span>
                    );
                  })}
                </div>
              </motion.article>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
