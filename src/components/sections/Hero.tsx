"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { FiGithub, FiLinkedin, FiMail, FiDownload, FiArrowRight } from "react-icons/fi";
import { personalInfo } from "@/lib/data";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const typingTexts = ["Full-Stack Developer", "Software Engineer", "ECE Undergrad"];

function TypingAnimation() {
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentText = typingTexts[textIndex];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (charIndex < currentText.length) {
            setCharIndex((c) => c + 1);
          } else {
            setTimeout(() => setIsDeleting(true), 1500);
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
      isDeleting ? 50 : 100
    );
    return () => clearTimeout(timeout);
  }, [charIndex, isDeleting, textIndex]);

  return (
    <span className="text-indigo-600 dark:text-indigo-400">
      {typingTexts[textIndex].slice(0, charIndex)}
      <span className="animate-pulse">|</span>
    </span>
  );
}

const stats = [
  { value: "2+", label: "Projects Completed" },
  { value: "5+", label: "Technologies" },
  { value: "2024", label: "Started Coding" },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center pt-16 pb-12 relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="mx-auto lg:mx-0"
          >
            <motion.p
              variants={item}
              className="text-sm font-medium text-indigo-600 dark:text-indigo-400 mb-2 tracking-wide uppercase"
            >
              Hello, I&apos;m
            </motion.p>

            <motion.h1
              variants={item}
              className="font-exo-2 text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 leading-tight"
              style={{ color: "var(--color-olive-deep)" }}
            >
              <span className="block">Anish</span>
              <span className="block">Kundu</span>
            </motion.h1>

            <motion.div variants={item} className="text-xl sm:text-2xl font-medium mb-6 h-8">
              <TypingAnimation />
            </motion.div>

            <motion.p
              variants={item}
              className="text-gray-600 dark:text-gray-400 text-base sm:text-lg leading-relaxed mb-8 max-w-lg"
            >
              {personalInfo.heroTagline}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={item} className="flex flex-wrap gap-3 mb-8">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  document.querySelector("#projects")?.scrollIntoView({ behavior: "smooth" });
                }}
                className="button-chocolate inline-flex items-center gap-2 px-6 py-3 text-white rounded-lg font-medium transition-colors shadow-sm hover:shadow-md"
                style={{ backgroundColor: "#3b241b" }}
              >
                View Projects
                <FiArrowRight className="w-4 h-4" />
              </a>
              <a
                href="/Anish_Kundu_Resume.pdf"
                download
                className="inline-flex items-center gap-2 px-6 py-3 border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800/50 rounded-lg font-medium transition-colors"
              >
                Download CV
                <FiDownload className="w-4 h-4" />
              </a>
            </motion.div>

            {/* Social Icons */}
            <motion.div variants={item} className="flex items-center gap-4">
              <a
                href={personalInfo.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg border border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-300 dark:hover:border-indigo-600 transition-colors"
                aria-label="GitHub"
              >
                <FiGithub size={18} />
              </a>
              <a
                href={personalInfo.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg border border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-300 dark:hover:border-indigo-600 transition-colors"
                aria-label="LinkedIn"
              >
                <FiLinkedin size={18} />
              </a>
              <a
                href={personalInfo.social.email}
                className="p-2.5 rounded-lg border border-gray-200 dark:border-gray-800 text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:border-indigo-300 dark:hover:border-indigo-600 transition-colors"
                aria-label="Email"
              >
                <FiMail size={18} />
              </a>
            </motion.div>
          </motion.div>

        </div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mt-16 grid grid-cols-3 gap-6 max-w-md lg:max-w-lg"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center lg:text-left">
              <div className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">
                {stat.value}
              </div>
              <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
