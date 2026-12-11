"use client";

import { motion } from "framer-motion";
import { FiGithub, FiExternalLink, FiArrowUpRight } from "react-icons/fi";
import { personalInfo, projects } from "@/lib/data";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Projects() {
  return (
    <section id="projects" className="w-full py-20 sm:py-24 border-t border-white/[0.06]">
      <div className="w-full px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="mb-14"
        >
          <p className="section-eyebrow mb-3">03 // Selected Work</p>
          <h2 className="section-heading text-3xl sm:text-4xl md:text-5xl">
            Featured Projects
          </h2>
          <div className="h-px w-full bg-white/[0.08] mt-6" />
        </motion.div>

        {/* Project Cards */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 gap-6"
        >
          {projects.map((project, idx) => (
            <motion.article
              key={project.title}
              variants={item}
              className="group card-surface rounded-3xl p-7 sm:p-8 flex flex-col justify-between hover:-translate-y-1"
            >
              <div>
                {/* Meta Row */}
                <div className="flex items-center justify-between gap-4 mb-6">
                  <span className="font-mono text-xs uppercase tracking-widest text-[#ff4500]">
                    {String(idx + 1).padStart(2, "0")} {"//"} {project.subtitle}
                  </span>
                  <div className="flex items-center gap-2">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-9 h-9 rounded-full border border-white/[0.12] flex items-center justify-center text-[#a1a1a1] hover:text-white hover:border-[#ff4500] hover:bg-[#ff4500]/15 transition-all"
                      aria-label={`Open ${project.title} on GitHub`}
                    >
                      <FiGithub size={16} />
                    </a>
                    {project.live !== "#" && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-9 h-9 rounded-full border border-white/[0.12] flex items-center justify-center text-[#a1a1a1] hover:text-white hover:border-[#ff4500] hover:bg-[#ff4500]/15 transition-all"
                        aria-label={`Open ${project.title} live demo`}
                      >
                        <FiExternalLink size={16} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Title */}
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white mb-3 group-hover:text-[#ff4500] transition-colors duration-300">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-[#a1a1a1] text-sm leading-relaxed mb-5 font-light">
                  {project.description}
                </p>

                {/* Highlights */}
                <ul className="space-y-2 mb-6">
                  {project.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="text-xs sm:text-sm text-[#888888] flex items-start gap-2.5"
                    >
                      <span className="text-[#ff4500] font-mono mt-0.5 flex-shrink-0">
                        —
                      </span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Footer: Tech Stack + Links */}
              <div className="pt-5 border-t border-white/[0.08]">
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 text-[11px] font-mono text-[#d4d4d4] bg-white/[0.04] border border-white/[0.07] rounded-md"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-white hover:text-[#ff4500] transition-colors"
                  >
                    <FiGithub size={14} />
                    View Source
                  </a>
                  {project.live === "#" ? (
                    <span className="inline-flex items-center gap-1.5 text-[#737373]">
                      <FiExternalLink size={14} />
                      Demo Soon
                    </span>
                  ) : (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-[#ff4500] hover:text-white transition-colors"
                    >
                      <FiExternalLink size={14} />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* Explore Public Repositories Button */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="mt-10 flex justify-center"
        >
          <a
            href={`${personalInfo.social.github}?tab=repositories`}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full border border-white/[0.14] bg-[#0b0b0b] hover:border-[#ff4500] hover:bg-[#ff4500]/10 text-xs sm:text-sm font-mono text-white transition-all duration-200 shadow-[0_10px_30px_-14px_rgba(255,69,0,0.45)]"
          >
            <FiGithub size={16} className="text-[#ff4500]" />
            <span>Explore My Public Work</span>
            <FiArrowUpRight
              size={15}
              className="text-[#888888] group-hover:text-[#ff4500] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all"
            />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
