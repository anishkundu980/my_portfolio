"use client";

import { motion } from "framer-motion";
import { FiCheck, FiGlobe, FiUsers } from "react-icons/fi";

const interests = [
  "Competitive Programming",
  "Open Source",
  "System Design",
  "Cloud Infrastructure",
  "Machine Learning",
  "AI",
];

const languages = ["English", "Bengali (Native)", "Hindi"];

const softSkills = [
  "Problem Solving",
  "Team Collaboration",
  "Quick Learner",
  "Communication",
  "Time Management",
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

export default function About() {
  return (
    <section id="about" className="w-full py-20 sm:py-24 border-t border-white/[0.06]">
      <div className="w-full px-5 sm:px-8 lg:px-12">
        {/* Editorial Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="mb-14"
        >
          <p className="section-eyebrow mb-3">01 // About Me</p>
          <h2 className="section-heading text-3xl sm:text-4xl md:text-5xl">
            Engineering with clarity &amp; purpose
          </h2>
          <div className="h-px w-full bg-white/[0.08] mt-6" />
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="space-y-12"
        >
          {/* Editorial Intro Statement (Supratim-inspired) */}
          <motion.p
            variants={item}
            className="text-xl sm:text-2xl md:text-3xl font-light text-[#888888] leading-[1.45] tracking-tight max-w-5xl"
          >
            I&apos;m a final-year{" "}
            <span className="text-white font-medium">
              Electronics &amp; Communication Engineering
            </span>{" "}
            student at HETC, Hooghly, passionate about building{" "}
            <span className="text-white font-medium">modern web applications</span>. With a
            strong foundation in both hardware and software, I bring a structured perspective
            to{" "}
            <span className="text-[#ff4500] font-medium">full-stack development</span> and
            real-world problem solving.
          </motion.p>

          {/* Clean 3-Column Bento Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {/* Interests */}
            <motion.div variants={item} className="card-surface rounded-2xl p-6">
              <div className="flex items-center gap-2.5 mb-4">
                <span className="w-8 h-8 rounded-lg bg-[#ff4500]/10 border border-[#ff4500]/25 flex items-center justify-center">
                  <FiCheck className="text-[#ff4500] w-4 h-4" />
                </span>
                <h3 className="font-display font-semibold text-white text-base">
                  Interests
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {interests.map((interest) => (
                  <span
                    key={interest}
                    className="px-3 py-1.5 text-xs font-mono text-[#d4d4d4] bg-white/[0.04] border border-white/[0.08] rounded-lg hover:border-[#ff4500]/40 hover:text-white transition-colors"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Languages */}
            <motion.div variants={item} className="card-surface rounded-2xl p-6">
              <div className="flex items-center gap-2.5 mb-4">
                <span className="w-8 h-8 rounded-lg bg-[#ff4500]/10 border border-[#ff4500]/25 flex items-center justify-center">
                  <FiGlobe className="text-[#ff4500] w-4 h-4" />
                </span>
                <h3 className="font-display font-semibold text-white text-base">
                  Languages
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {languages.map((lang) => (
                  <span
                    key={lang}
                    className="px-3 py-1.5 text-xs font-mono text-[#d4d4d4] bg-white/[0.04] border border-white/[0.08] rounded-lg hover:border-[#ff4500]/40 hover:text-white transition-colors"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Soft Skills */}
            <motion.div variants={item} className="card-surface rounded-2xl p-6">
              <div className="flex items-center gap-2.5 mb-4">
                <span className="w-8 h-8 rounded-lg bg-[#ff4500]/10 border border-[#ff4500]/25 flex items-center justify-center">
                  <FiUsers className="text-[#ff4500] w-4 h-4" />
                </span>
                <h3 className="font-display font-semibold text-white text-base">
                  Soft Skills
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {softSkills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-xs font-mono text-[#d4d4d4] bg-white/[0.04] border border-white/[0.08] rounded-lg hover:border-[#ff4500]/40 hover:text-white transition-colors"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
