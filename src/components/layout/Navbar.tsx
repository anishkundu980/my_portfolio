"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { FiArrowUpRight, FiMenu, FiX } from "react-icons/fi";
import { navLinks } from "@/lib/data";
import { smoothScrollTo } from "@/lib/scroll";

const menuLinks = navLinks.filter((link) => link.label !== "Contact");

const soundarBarLinks = [
  ...menuLinks,
  { label: "Let's Connect", href: "#contact" },
];

const mobileMenuContainer = {
  hidden: { opacity: 0, y: -12 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.24,
      ease: [0.22, 1, 0.36, 1] as const,
      staggerChildren: 0.045,
      delayChildren: 0.03,
    },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: { duration: 0.16, ease: "easeOut" as const },
  },
};

const mobileMenuItem = {
  hidden: { opacity: 0, y: -10 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.24, ease: [0.22, 1, 0.36, 1] as const },
  },
  exit: {
    opacity: 0,
    y: -6,
    transition: { duration: 0.12, ease: "easeOut" as const },
  },
};

export default function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [hideSideMenu, setHideSideMenu] = useState(false);
  const [isScrolledPastHero, setIsScrolledPastHero] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { scrollY } = useScroll();
  const sideMenuY = useTransform(scrollY, [0, 600], [0, -600]);

  // Scroll spy & scroll thresholds using deterministic viewport geometry
  useEffect(() => {
    const sectionIds = navLinks.map((l) => l.href.replace("#", ""));

    const handleScroll = () => {
      const y = window.scrollY;
      setHideSideMenu(y > 10);
      setIsScrolledPastHero(y > 48);

      if (y < 40) {
        setActiveSection(sectionIds[0] ?? "home");
        return;
      }

      if (
        window.innerHeight + y >=
        document.documentElement.scrollHeight - 40
      ) {
        setActiveSection(sectionIds[sectionIds.length - 1] ?? "contact");
        return;
      }

      const probeY = window.innerHeight * 0.38;
      let current = sectionIds[0] ?? "home";

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY * 0.5) {
          current = id;
        }
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  // Close mobile menu on Escape key
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  const handleNavClick = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
      e.preventDefault();
      setMobileMenuOpen(false);
      smoothScrollTo(href);
    },
    []
  );

  return (
    <>
      {/* Top-Middle Header */}
      <header className="fixed top-0 left-0 right-0 z-[60] pointer-events-none">
        {/* Single-pass eased blur + multi-stop dark fade when scrolled */}
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-x-0 top-0 h-40 transition-opacity duration-300 ${
            isScrolledPastHero ? "opacity-100" : "opacity-0"
          }`}
        >
          <div
            className="absolute inset-0 backdrop-blur-[10px]"
            style={{
              maskImage:
                "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 22%, rgba(0,0,0,0.68) 42%, rgba(0,0,0,0.38) 60%, rgba(0,0,0,0.14) 78%, rgba(0,0,0,0.03) 90%, rgba(0,0,0,0) 100%)",
              WebkitMaskImage:
                "linear-gradient(to bottom, rgba(0,0,0,1) 0%, rgba(0,0,0,0.92) 22%, rgba(0,0,0,0.68) 42%, rgba(0,0,0,0.38) 60%, rgba(0,0,0,0.14) 78%, rgba(0,0,0,0.03) 90%, rgba(0,0,0,0) 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, rgba(5,5,5,0.98) 0%, rgba(5,5,5,0.92) 22%, rgba(5,5,5,0.78) 40%, rgba(5,5,5,0.54) 56%, rgba(5,5,5,0.3) 72%, rgba(5,5,5,0.12) 86%, rgba(5,5,5,0.03) 94%, rgba(5,5,5,0) 100%)",
            }}
          />
        </div>

        <div
          className={`relative z-10 w-full px-4 sm:px-8 lg:px-12 flex items-center justify-center transition-all duration-200 ${
            isScrolledPastHero ? "py-3" : "pt-4 pb-2"
          }`}
        >
          {/* Mobile (< md): Centered Let's Connect + Hamburger icon on the right */}
          <div className="flex md:hidden items-center justify-between w-full">
            <div className="w-10" aria-hidden="true" />

            <a
              href="#contact"
              onClick={(e) => handleNavClick(e, "#contact")}
              className="pointer-events-auto inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium bg-[#ff4500] text-white hover:bg-[#ff5a1f] transition-all duration-200 shadow-[0_0_20px_-4px_rgba(255,69,0,0.75)]"
            >
              Let&apos;s Connect
              <FiArrowUpRight className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="pointer-events-auto p-2 rounded-full text-[#d4d4d4] hover:text-white hover:bg-white/[0.06] transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-centered-menu"
            >
              {mobileMenuOpen ? <FiX size={21} /> : <FiMenu size={21} />}
            </button>
          </div>

          {/* Desktop (md+): Let's Connect on Home -> Smooth transition into Soundar top-middle bar on Scroll */}
          <div className="hidden md:flex justify-center">
            <AnimatePresence mode="wait" initial={false}>
              {!isScrolledPastHero ? (
                <motion.div
                  key="top-connect-cta"
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6, transition: { duration: 0.1 } }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-auto"
                >
                  <a
                    href="#contact"
                    onClick={(e) => handleNavClick(e, "#contact")}
                    className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full text-[13px] font-medium bg-[#ff4500] text-white hover:bg-[#ff5a1f] transition-all duration-200 shadow-[0_0_24px_-4px_rgba(255,69,0,0.75)]"
                  >
                    Let&apos;s Connect
                    <FiArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </motion.div>
              ) : (
                <motion.nav
                  key="soundar-top-bar"
                  aria-label="Section Navigation"
                  initial={{ opacity: 0, y: -8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -6, transition: { duration: 0.1 } }}
                  transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                  className="pointer-events-auto flex items-center gap-0.5 p-1.5 bg-[#141414]/90 backdrop-blur-xl border border-white/[0.12] shadow-[0_18px_45px_-14px_rgba(0,0,0,0.92)] whitespace-nowrap"
                >
                  {soundarBarLinks.map((link) => {
                    const sectionId = link.href.replace("#", "");
                    const isActive = activeSection === sectionId;
                    const isConnect = link.href === "#contact";

                    return (
                      <a
                        key={link.href}
                        href={link.href}
                        onClick={(e) => handleNavClick(e, link.href)}
                        className={`relative z-10 px-4 lg:px-5 py-2 text-[13px] lg:text-sm font-sans font-medium tracking-[-0.01em] transition-colors duration-200 ${
                          isActive
                            ? "text-white"
                            : isConnect
                            ? "text-[#ff6a2b] hover:text-white"
                            : "text-white/55 hover:text-white"
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="soundarActiveBarDesktop"
                            transition={{
                              type: "spring",
                              stiffness: 400,
                              damping: 32,
                            }}
                            className="absolute inset-0 -z-10 bg-white/[0.08] border-b-2 border-[#ff4500]"
                          />
                        )}
                        <span className="inline-flex items-center gap-1">
                          {link.label}
                          {isConnect && <FiArrowUpRight className="w-3.5 h-3.5" />}
                        </span>
                      </a>
                    );
                  })}
                </motion.nav>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      {/* Mobile Full-Screen Blurred Overlay & Centered Animated Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-centered-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 z-50 md:hidden bg-[#050505]/75 backdrop-blur-2xl flex items-start justify-center pt-24 sm:pt-28 px-6"
          >
            <motion.nav
              aria-label="Mobile Navigation"
              variants={mobileMenuContainer}
              initial="hidden"
              animate="show"
              exit="exit"
              onClick={(e) => e.stopPropagation()}
              className="flex flex-col items-center text-center gap-3"
            >
              {menuLinks.map((link, idx) => {
                const sectionId = link.href.replace("#", "");
                const isActive = activeSection === sectionId;
                const num = String(idx + 1).padStart(2, "0");

                return (
                  <motion.a
                    key={link.href}
                    variants={mobileMenuItem}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`group inline-flex items-baseline justify-center gap-3 px-4 py-1.5 font-sans text-3xl font-normal tracking-[-0.035em] transition-colors duration-200 ${
                      isActive
                        ? "text-[#ff4500]"
                        : "text-white/85 hover:text-[#ff4500]"
                    }`}
                  >
                    <span className="font-mono text-xs text-[#ff4500]/85">
                      {num}
                    </span>
                    <span>{link.label}</span>
                  </motion.a>
                );
              })}
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Soundar-Inspired Right-Side Vertical Editorial Menu: glides visibly to the right while tracking scrollY upward so it never overlaps lower text */}
      <motion.nav
        aria-label="Primary Navigation"
        initial={false}
        style={{ y: sideMenuY }}
        animate={{
          opacity: hideSideMenu ? 0 : 1,
          x: hideSideMenu ? 140 : 0,
        }}
        transition={{
          duration: hideSideMenu ? 0.28 : 0.34,
          ease: [0.22, 1, 0.36, 1],
        }}
        className={`hidden md:flex fixed top-[22vh] lg:top-[21vh] right-8 lg:right-12 z-40 flex-col items-end gap-0.5 group/nav select-none ${
          hideSideMenu ? "pointer-events-none" : "pointer-events-auto"
        }`}
      >
        {menuLinks.map((link, idx) => {
          const sectionId = link.href.replace("#", "");
          const isActive = activeSection === sectionId;
          const num = String(idx + 1).padStart(2, "0");

          return (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleNavClick(e, link.href)}
              className={`group/item relative flex items-baseline justify-end py-0.5 text-right font-sans text-3xl lg:text-[2.9rem] xl:text-[3.5rem] font-normal tracking-[-0.045em] leading-[1.06] transition-all duration-200 group-hover/nav:opacity-25 hover:!opacity-100 ${
                isActive ? "text-white" : "text-white/80 hover:text-white"
              }`}
            >
              {/* Animated orange stroke & dot indicator on hover */}
              <span
                aria-hidden="true"
                className="inline-flex items-center overflow-hidden w-0 group-hover/item:w-9 group-hover/item:mr-3 transition-all duration-200 self-center"
              >
                <span className="h-[2px] w-7 bg-[#ff4500] rounded-full" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#ff4500] shrink-0" />
              </span>

              {/* Superscript index number */}
              <span
                className={`font-mono text-xs tracking-wider mr-3 self-start mt-2 transition-colors duration-200 ${
                  isActive
                    ? "text-[#ff4500]"
                    : "text-white/35 group-hover/item:text-[#ff4500]"
                }`}
              >
                {num}
              </span>

              {/* Label */}
              <span className="transition-colors duration-200 group-hover/item:text-[#ff4500]">
                {link.label}
              </span>
            </a>
          );
        })}
      </motion.nav>
    </>
  );
}
