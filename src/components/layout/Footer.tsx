"use client";

import { FiGithub, FiLinkedin, FiMail, FiArrowUp } from "react-icons/fi";
import { personalInfo } from "@/lib/data";
import { smoothScrollTo } from "@/lib/scroll";

export default function Footer() {
  const scrollToTop = () => {
    smoothScrollTo(0);
  };

  return (
    <footer className="relative z-10 w-full border-t border-white/[0.08] bg-[#050505]/90 backdrop-blur-md">
      <div className="w-full px-5 sm:px-8 lg:px-12 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Name Mark & Copyright */}
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 text-center sm:text-left">
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                scrollToTop();
              }}
              className="font-display text-base font-bold tracking-tight text-white hover:text-[#ff4500] transition-colors"
            >
              ANISH KUNDU<span className="text-[#ff4500]">.</span>
            </a>
            <span className="hidden sm:inline text-white/15" aria-hidden="true">
              /
            </span>
            <p className="text-xs font-mono text-[#737373] tracking-wide">
              © 2026 {personalInfo.name}. All rights reserved.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-2">
            <a
              href={personalInfo.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full border border-white/[0.08] text-[#888888] hover:text-white hover:border-[#ff4500]/50 hover:bg-[#ff4500]/10 transition-all duration-200"
              aria-label="GitHub"
            >
              <FiGithub size={16} />
            </a>
            <a
              href={personalInfo.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-full border border-white/[0.08] text-[#888888] hover:text-white hover:border-[#ff4500]/50 hover:bg-[#ff4500]/10 transition-all duration-200"
              aria-label="LinkedIn"
            >
              <FiLinkedin size={16} />
            </a>
            <a
              href={personalInfo.social.email}
              className="p-2.5 rounded-full border border-white/[0.08] text-[#888888] hover:text-white hover:border-[#ff4500]/50 hover:bg-[#ff4500]/10 transition-all duration-200"
              aria-label="Email"
            >
              <FiMail size={16} />
            </a>
          </div>

          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-widest text-[#888888] hover:text-[#ff4500] transition-colors cursor-pointer"
            aria-label="Back to top"
          >
            Back to top
            <FiArrowUp size={14} />
          </button>
        </div>
      </div>
    </footer>
  );
}
