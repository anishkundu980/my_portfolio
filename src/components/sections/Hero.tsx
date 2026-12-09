"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiDownload, FiArrowRight } from "react-icons/fi";
import { personalInfo, skills } from "@/lib/data";
import { smoothScrollTo } from "@/lib/scroll";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: "easeOut" as const } },
};

const typingTexts = ["Full-Stack Developer", "Software Engineer", "ECE Undergrad"];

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
  { value: "5+", label: "Projects Built" },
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
      className="relative flex flex-col justify-center pt-24 pb-6 sm:pt-28 sm:pb-8 lg:min-h-[calc(100svh-3rem)] overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8 w-full">
        <motion.div variants={container} initial="hidden" animate="show">
          {/* Display Name */}
          <motion.h1
            variants={item}
            className="font-display text-4xl min-[380px]:text-5xl sm:text-6xl lg:text-[5.25rem] font-bold tracking-tight leading-[0.94] mb-4 sm:mb-5"
          >
            <span className="block text-white">ANISH</span>
            <span className="block text-white/45">
              KUNDU<span className="text-[#ff4500]">.</span>
            </span>
          </motion.h1>

          {/* Role Typing Line */}
          <motion.div
            variants={item}
            className="text-base sm:text-xl font-medium mb-4 sm:mb-5 h-7 flex items-center gap-2"
          >
            <span className="text-[#737373] font-mono text-sm">{"//"}</span>
            <TypingAnimation />
          </motion.div>

          {/* Split Row: Tagline + Stats */}
          <motion.div
            variants={item}
            className="grid gap-6 md:grid-cols-[1.2fr_0.8fr] md:items-end mb-6 sm:mb-7"
          >
            <p className="text-[#a1a1a1] text-sm sm:text-base lg:text-lg leading-relaxed max-w-xl font-light">
              {personalInfo.heroTagline}{" "}
              <span className="text-white font-normal">
                BTech ECE student at HETC
              </span>{" "}
              crafting resilient full-stack web experiences.
            </p>

            <div className="grid grid-cols-3 gap-4 sm:gap-6 md:justify-items-end border-t border-white/[0.08] pt-4 md:border-t-0 md:pt-0">
              {stats.map((stat) => (
                <div key={stat.label} className="text-left md:text-right">
                  <div className="font-display text-2xl sm:text-3xl font-bold text-white">
                    {stat.value}
                  </div>
                  <div className="text-[10px] sm:text-xs font-mono text-[#737373] mt-0.5 uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* CTA Buttons + Social Icons */}
          <motion.div
            variants={item}
            className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-white/[0.08]"
          >
            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  smoothScrollTo("#projects");
                }}
                className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#ff4500] hover:bg-[#ff5a1f] text-white text-sm font-medium transition-all duration-200 shadow-[0_0_24px_-6px_rgba(255,69,0,0.75)]"
              >
                View Projects
                <FiArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>
              <a
                href="/Anish_Kundu_Resume.pdf"
                download
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/[0.14] bg-white/[0.03] hover:bg-white/[0.08] hover:border-[#ff4500]/50 text-white text-sm font-medium transition-all duration-200"
              >
                Download CV
                <FiDownload className="w-4 h-4 text-[#ff4500]" />
              </a>
            </div>

            <div className="flex items-center gap-2">
              <a
                href={personalInfo.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full border border-white/[0.1] bg-white/[0.02] text-[#a1a1a1] hover:text-white hover:border-[#ff4500]/60 hover:bg-[#ff4500]/10 transition-all duration-200"
                aria-label="GitHub"
              >
                <FiGithub size={17} />
              </a>
              <a
                href={personalInfo.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-full border border-white/[0.1] bg-white/[0.02] text-[#a1a1a1] hover:text-white hover:border-[#ff4500]/60 hover:bg-[#ff4500]/10 transition-all duration-200"
                aria-label="LinkedIn"
              >
                <FiLinkedin size={17} />
              </a>
              <a
                href={personalInfo.social.email}
                className="p-2.5 rounded-full border border-white/[0.1] bg-white/[0.02] text-[#a1a1a1] hover:text-white hover:border-[#ff4500]/60 hover:bg-[#ff4500]/10 transition-all duration-200"
                aria-label="Email"
              >
                <FiMail size={17} />
              </a>
            </div>
          </motion.div>

          {/* Horizontal Scrolling All-Skills Strip */}
          <motion.div variants={item} className="mt-5">
            <div className="marquee-wrapper relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
              <div className="animate-marquee flex w-max items-center gap-3 py-1">
                {[...allSkills, ...allSkills].map((skill, idx) => (
                  <span
                    key={`${skill}-${idx}`}
                    className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/[0.08] bg-white/[0.02] text-[11px] sm:text-xs font-mono uppercase tracking-wider text-[#b5b5b5] hover:text-white hover:border-[#ff4500]/50 transition-colors whitespace-nowrap"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff4500]" />
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
