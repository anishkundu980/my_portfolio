"use client";

import { motion } from "framer-motion";
import { FiCheck, FiGlobe, FiUsers } from "react-icons/fi";

const interests = [
  "Competitive Programming",
  "Open Source",
  "System Design",
  "Cloud Infrastructure",
  "Machine Learning",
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
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            About Me
          </h2>
          <div className="w-16 h-1 bg-indigo-600 dark:bg-indigo-400 mx-auto rounded-full" />
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
          >
            <motion.p
              variants={item}
              className="text-gray-600 dark:text-gray-400 text-base sm:text-lg leading-relaxed mb-6"
            >
              I&apos;m a final-year Electronics &amp; Communication Engineering student at
              HETC, Kolkata, passionate about building modern web applications. With a
              strong foundation in both hardware and software, I bring a unique perspective
              to full-stack development. I&apos;m constantly learning and building projects
              that solve real-world problems.
            </motion.p>

            {/* Interests */}
            <motion.div variants={item} className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <FiCheck className="text-indigo-600 dark:text-indigo-400 w-5 h-5" />
                <h3 className="font-semibold text-gray-900 dark:text-white">Interests</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {interests.map((interest) => (
                  <span
                    key={interest}
                    className="px-3 py-1.5 text-sm bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 rounded-lg border border-indigo-100 dark:border-indigo-500/20"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Languages */}
            <motion.div variants={item} className="mb-6">
              <div className="flex items-center gap-2 mb-3">
                <FiGlobe className="text-indigo-600 dark:text-indigo-400 w-5 h-5" />
                <h3 className="font-semibold text-gray-900 dark:text-white">Languages</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {languages.map((lang) => (
                  <span
                    key={lang}
                    className="px-3 py-1.5 text-sm bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg border border-gray-200 dark:border-gray-700"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Soft Skills */}
            <motion.div variants={item}>
              <div className="flex items-center gap-2 mb-3">
                <FiUsers className="text-indigo-600 dark:text-indigo-400 w-5 h-5" />
                <h3 className="font-semibold text-gray-900 dark:text-white">Soft Skills</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {softSkills.map((skill) => (
                  <span
                    key={skill}
                    className="px-3 py-1.5 text-sm bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg border border-gray-200 dark:border-gray-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
