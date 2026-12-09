"use client";

import { motion } from "framer-motion";
import { FiBookOpen, FiAward, FiMapPin, FiCalendar } from "react-icons/fi";
import { education, experience } from "@/lib/data";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45 } },
};

export default function Education() {
  return (
    <section id="education" className="py-24 sm:py-28 border-t border-white/[0.06]">
      <div className="max-w-5xl mx-auto px-5 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="mb-14"
        >
          <p className="section-eyebrow mb-3">04 // Background</p>
          <h2 className="section-heading text-3xl sm:text-4xl md:text-5xl">
            Education &amp; Credentials
          </h2>
          <div className="h-px w-full bg-white/[0.08] mt-6" />
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="space-y-6"
        >
          {/* Education */}
          {education.map((edu) => (
            <motion.div
              key={edu.school}
              variants={item}
              className="card-surface rounded-3xl p-7 sm:p-8"
            >
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="md:col-span-1 flex flex-col gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#ff4500]/10 border border-[#ff4500]/25 flex items-center justify-center">
                    <FiBookOpen className="w-5 h-5 text-[#ff4500]" />
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-[#ff4500]">
                    <FiCalendar size={13} />
                    <span>{edu.period}</span>
                  </div>
                </div>

                <div className="md:col-span-3">
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                    {edu.degree}
                  </h3>
                  <p className="text-[#ff4500] font-medium text-sm mt-1">
                    {edu.field}
                  </p>
                  <div className="flex items-center gap-1.5 text-xs sm:text-sm text-[#888888] mt-2 mb-5">
                    <FiMapPin size={14} className="text-[#737373]" />
                    <span>{edu.school}</span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {edu.coursework.map((course) => (
                      <span
                        key={course}
                        className="px-3 py-1.5 text-xs font-mono text-[#d4d4d4] bg-white/[0.04] border border-white/[0.08] rounded-lg"
                      >
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Certification / Simulation */}
          {experience.map((exp) => (
            <motion.div
              key={exp.title}
              variants={item}
              className="card-surface rounded-3xl p-7 sm:p-8"
            >
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="md:col-span-1 flex flex-col gap-3">
                  <div className="w-11 h-11 rounded-xl bg-[#ff4500]/10 border border-[#ff4500]/25 flex items-center justify-center">
                    <FiAward className="w-5 h-5 text-[#ff4500]" />
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-mono text-[#ff4500]">
                    <FiCalendar size={13} />
                    <span>{exp.period}</span>
                  </div>
                </div>

                <div className="md:col-span-3">
                  <span className="inline-block text-[11px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full bg-[#ff4500]/15 text-[#ff6a2b] border border-[#ff4500]/30 mb-3">
                    Certification
                  </span>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
                    {exp.title}
                  </h3>
                  <p className="text-[#a1a1a1] font-medium text-sm mt-1 mb-3">
                    {exp.company}
                  </p>
                  <p className="text-sm text-[#888888] leading-relaxed mb-5 font-light max-w-2xl">
                    {exp.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {exp.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 text-xs font-mono text-[#d4d4d4] bg-white/[0.04] border border-white/[0.08] rounded-lg"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
