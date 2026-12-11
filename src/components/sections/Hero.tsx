"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiArrowDown } from "react-icons/fi";
import { personalInfo, skills } from "@/lib/data";
import { getSkillIcon } from "@/lib/skillIcons";
import { smoothScrollTo } from "@/lib/scroll";
import ParticleField from "@/components/three/ParticleField";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" as const } },
};

const typingTexts = ["Software Engineer", "Full Stack Developer", "ECE Undergrad"];

function TypingAnimation() {
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentText = typingTexts[textIndex];
    let pauseTimer: ReturnType<typeof setTimeout> | undefined;

    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (charIndex < currentText.length) {
            setCharIndex((c) => c + 1);
          } else {
            pauseTimer = setTimeout(() => setIsDeleting(true), 1400);
          }
        } else {
          if (charIndex > 0) {
            setCharIndex((c) => c - 1);
          } else {
            setIsDeleting(false);
            setTextIndex((t) => (t + 1) % typingTexts.length);
          }
        }
      },
      isDeleting ? 45 : 85
    );

    return () => {
      clearTimeout(timeout);
      if (pauseTimer) clearTimeout(pauseTimer);
    };
  }, [charIndex, isDeleting, textIndex]);

  return (
    <span className="font-mono text-[#ff4500]">
      {typingTexts[textIndex].slice(0, charIndex)}
      <span className="inline-block w-[2px] h-[1em] align-middle ml-1 bg-[#ff4500] animate-pulse" />
    </span>
  );
}

const stats = [
  { value: "5+", label: "Projects" },
  { value: "20+", label: "Technologies" },
  { value: "4+", label: "Core Domains" },
];

const allSkills = [
  ...skills.languages,
  ...skills.frontend,
  ...skills.backend,
  ...skills.tools,
].map((s) => s.name);

export default function Hero() {
  return (
    <section
      id="home"
      className="relative w-full min-h-[100svh] flex flex-col justify-between pt-20 pb-4 sm:pt-24 sm:pb-5 px-5 sm:px-8 lg:px-12 overflow-hidden"
    >
      {/* Homepage-only dark vertical striped background */}
      <ParticleField />

      {/* Top Breathing Space */}
      <div className="relative z-10 hidden lg:block h-4" aria-hidden="true" />

      {/* Left-Middle Short Intro */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 my-auto py-4 max-w-lg md:max-w-[54vw] lg:max-w-xl"
      >
        <motion.p
          variants={item}
          className="text-2xl sm:text-3xl lg:text-[1.75rem] leading-[1.28] sm:leading-[1.3] tracking-[-0.02em] text-[#e5e5e5] font-normal mb-3.5 sm:mb-4"
        >
          <span className="inline-block bg-[#ff4500] text-white font-medium px-2 py-0.5 mr-2 rounded-sm">
            Full-Stack Developer
          </span>
          building fast, accessible, and scalable digital products.
        </motion.p>

        <motion.p
          variants={item}
          className="text-base sm:text-lg lg:text-base text-[#9a9a9a] leading-relaxed font-light max-w-md lg:max-w-md"
        >
          ECE Undergrad at HETC, Hooghly — crafting modern web interfaces,
          RESTful APIs, and automated CI/CD workflows.
        </motion.p>
      </motion.div>

      {/* Bottom Anchored Full-Width Split Row */}
      <motion.div
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.2 }}
        className="relative z-10 w-full pt-4"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-4 border-b border-white/[0.1]">
          {/* Left Bottom: Soundar-style Packed Grotesk Name + Typing Effect directly below */}
          <div>
            <h1 className="font-sans text-[2rem] min-[360px]:text-[2.35rem] min-[400px]:text-[2.75rem] sm:text-6xl lg:text-[5.25rem] font-bold uppercase tracking-[-0.06em] leading-[0.86] text-white whitespace-nowrap select-none">
              Anish Kundu<span className="text-[#ff4500]">.</span>
            </h1>
            <div className="mt-3 text-sm sm:text-base lg:text-lg font-medium h-6 flex items-center gap-2">
              <span className="text-[#737373] font-mono text-xs sm:text-sm">{"//"}</span>
              <TypingAnimation />
            </div>
          </div>

          {/* Right Bottom: Stats ABOVE + Icon-Only Social Links & Download CV BELOW */}
          <div className="flex flex-col items-start lg:items-end gap-3.5">
            {/* Stats Row (above icons) */}
            <div className="flex flex-wrap items-center gap-7 sm:gap-9">
              {stats.map((stat) => (
                <div key={stat.label} className="text-left lg:text-right">
                  <div className="font-sans text-xl sm:text-2xl font-bold tracking-[-0.03em] text-white leading-none">
                    {stat.value}
                  </div>
                  <div className="text-[10px] sm:text-[11px] font-mono text-[#888888] mt-1 uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Icon-Only Social Media + CV Badge + Scroll Down on Right */}
            <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3 sm:gap-4 pt-2.5 border-t border-white/[0.08] w-full lg:w-auto">
              <div className="flex items-center gap-2.5">
                <a
                  href={personalInfo.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full border border-white/[0.12] bg-white/[0.03] text-[#c4c4c4] hover:text-white hover:border-[#ff4500]/70 hover:bg-[#ff4500]/15 transition-all duration-200"
                  aria-label="GitHub"
                  title="GitHub"
                >
                  <FiGithub size={17} />
                </a>
                <a
                  href={personalInfo.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-full border border-white/[0.12] bg-white/[0.03] text-[#c4c4c4] hover:text-white hover:border-[#ff4500]/70 hover:bg-[#ff4500]/15 transition-all duration-200"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >
                  <FiLinkedin size={17} />
                </a>
                <a
                  href={personalInfo.social.email}
                  className="p-2.5 rounded-full border border-white/[0.12] bg-white/[0.03] text-[#c4c4c4] hover:text-white hover:border-[#ff4500]/70 hover:bg-[#ff4500]/15 transition-all duration-200"
                  aria-label="Email"
                  title="Email"
                >
                  <FiMail size={17} />
                </a>
                <a
                  href="/Anish_Kundu_Resume.pdf"
                  download
                  className="w-[39px] h-[39px] inline-flex items-center justify-center rounded-full border border-[#ff4500]/40 bg-[#ff4500]/10 text-[#ff6a2b] hover:text-white hover:bg-[#ff4500] hover:border-[#ff4500] transition-all duration-200"
                  aria-label="Download CV"
                  title="Download CV"
                >
                  <span className="font-mono text-[11px] font-bold leading-none tracking-tight">
                    CV
                  </span>
                </a>
              </div>

              <button
                type="button"
                onClick={() => smoothScrollTo("#about")}
                className="group inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-[#888888] hover:text-white transition-colors cursor-pointer"
                aria-label="Scroll down to About section"
              >
                <span>Scroll Down</span>
                <span className="w-7 h-7 rounded-full border border-white/[0.14] bg-white/[0.03] group-hover:border-[#ff4500] group-hover:bg-[#ff4500]/15 flex items-center justify-center transition-colors">
                  <FiArrowDown
                    size={13}
                    className="text-[#ff4500] animate-bounce"
                  />
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Edge: Horizontal Scrolling All-Skills Strip with Tech Logos */}
        <div className="mt-3.5">
          <div className="marquee-wrapper relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
            <div className="animate-marquee flex w-max items-center gap-2.5 py-0.5">
              {[...allSkills, ...allSkills].map((skill, idx) => {
                const TechIcon = getSkillIcon(skill);
                return (
                  <span
                    key={`${skill}-${idx}`}
                    className="group/skill inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/[0.08] bg-white/[0.02] text-[11px] font-mono uppercase tracking-wider text-[#b5b5b5] hover:text-white hover:border-[#ff4500]/50 transition-colors whitespace-nowrap"
                  >
                    <TechIcon
                      size={13}
                      className="text-[#ff4500] group-hover/skill:text-[#ff6a2b] shrink-0 transition-colors"
                      aria-hidden="true"
                    />
                    {skill}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
