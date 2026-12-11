"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  FiMail,
  FiPhone,
  FiMapPin,
  FiGithub,
  FiLinkedin,
  FiSend,
  FiCheckCircle,
} from "react-icons/fi";
import { personalInfo } from "@/lib/data";

const contactCards = [
  {
    icon: FiMail,
    label: "Email",
    value: personalInfo.email,
    href: personalInfo.social.email,
  },
  {
    icon: FiPhone,
    label: "Phone",
    value: personalInfo.phone,
    href: `tel:${personalInfo.phone}`,
  },
  {
    icon: FiMapPin,
    label: "Location",
    value: personalInfo.location,
    href: null,
  },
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

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();
    if (!trimmedName || !trimmedEmail || !trimmedMessage) return;

    const subject = encodeURIComponent(`Portfolio Inquiry from ${trimmedName}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\n${trimmedMessage}`
    );

    window.location.href = `mailto:${personalInfo.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <section
      id="contact"
      className="w-full py-20 sm:py-24 border-t border-white/[0.06]"
    >
      <div className="w-full px-5 sm:px-8 lg:px-12">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.45 }}
          className="mb-14"
        >
          <p className="section-eyebrow mb-3">05 {"//"} Contact</p>
          <h2 className="section-heading text-3xl sm:text-4xl md:text-5xl">
            Let&apos;s Work Together
          </h2>
          <div className="h-px w-full bg-white/[0.08] mt-6" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-start">
          {/* Contact Info Cards */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-50px" }}
            className="space-y-4"
          >
            <motion.p
              variants={item}
              className="text-[#a1a1a1] text-base sm:text-lg leading-relaxed font-light mb-6"
            >
              Open to full-stack web development projects, internships, and
              technical collaborations.
            </motion.p>

            {contactCards.map((card) => {
              const Icon = card.icon;
              const cardContent = (
                <>
                  <div className="flex-shrink-0 w-11 h-11 bg-[#ff4500]/10 border border-[#ff4500]/25 rounded-xl flex items-center justify-center group-hover:bg-[#ff4500]/20 transition-colors">
                    <Icon className="w-5 h-5 text-[#ff4500]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-[#737373]">
                      {card.label}
                    </p>
                    <p className="font-medium text-white text-sm truncate mt-0.5">
                      {card.value}
                    </p>
                  </div>
                </>
              );
              const sharedClassName =
                "flex items-center gap-4 p-4 sm:p-5 card-surface rounded-2xl group";

              return (
                <motion.div key={card.label} variants={item}>
                  {card.href ? (
                    <a
                      href={card.href}
                      target={card.href.startsWith("http") ? "_blank" : undefined}
                      rel={
                        card.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className={sharedClassName}
                    >
                      {cardContent}
                    </a>
                  ) : (
                    <div className={sharedClassName}>{cardContent}</div>
                  )}
                </motion.div>
              );
            })}

            {/* Social Links */}
            <motion.div variants={item} className="flex items-center gap-3 pt-2">
              <a
                href={personalInfo.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl border border-white/[0.1] bg-[#0b0b0b] text-[#a1a1a1] hover:text-white hover:border-[#ff4500]/60 hover:bg-[#ff4500]/10 transition-all"
                aria-label="GitHub"
              >
                <FiGithub size={19} />
              </a>
              <a
                href={personalInfo.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-xl border border-white/[0.1] bg-[#0b0b0b] text-[#a1a1a1] hover:text-white hover:border-[#ff4500]/60 hover:bg-[#ff4500]/10 transition-all"
                aria-label="LinkedIn"
              >
                <FiLinkedin size={19} />
              </a>
              <a
                href={personalInfo.social.email}
                className="p-3 rounded-xl border border-white/[0.1] bg-[#0b0b0b] text-[#a1a1a1] hover:text-white hover:border-[#ff4500]/60 hover:bg-[#ff4500]/10 transition-all"
                aria-label="Email"
              >
                <FiMail size={19} />
              </a>
            </motion.div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.45, delay: 0.15 }}
          >
            <form
              onSubmit={handleSubmit}
              className="card-surface rounded-3xl p-6 sm:p-8 space-y-5"
            >
              <div>
                <label
                  htmlFor="name"
                  className="block text-xs font-mono uppercase tracking-wider text-[#a1a1a1] mb-2"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (submitted) setSubmitted(false);
                  }}
                  className="w-full px-4 py-3 bg-[#050505] border border-white/[0.1] rounded-xl text-white placeholder-[#525252] focus:outline-none focus:border-[#ff4500] focus:ring-1 focus:ring-[#ff4500] transition-colors text-sm"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-mono uppercase tracking-wider text-[#a1a1a1] mb-2"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (submitted) setSubmitted(false);
                  }}
                  className="w-full px-4 py-3 bg-[#050505] border border-white/[0.1] rounded-xl text-white placeholder-[#525252] focus:outline-none focus:border-[#ff4500] focus:ring-1 focus:ring-[#ff4500] transition-colors text-sm"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label
                  htmlFor="message"
                  className="block text-xs font-mono uppercase tracking-wider text-[#a1a1a1] mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (submitted) setSubmitted(false);
                  }}
                  className="w-full px-4 py-3 bg-[#050505] border border-white/[0.1] rounded-xl text-white placeholder-[#525252] focus:outline-none focus:border-[#ff4500] focus:ring-1 focus:ring-[#ff4500] transition-colors text-sm resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#ff4500] hover:bg-[#ff5a1f] text-white rounded-xl font-medium text-sm transition-all shadow-[0_0_24px_-6px_rgba(255,69,0,0.75)] cursor-pointer"
              >
                Send Message
                <FiSend size={15} />
              </button>

              {submitted && (
                <p
                  role="status"
                  className="flex items-start gap-2 text-xs font-mono text-[#ff6a2b] bg-[#ff4500]/10 border border-[#ff4500]/25 rounded-xl px-4 py-3"
                >
                  <FiCheckCircle size={15} className="shrink-0 mt-0.5" />
                  <span>
                    Email draft opened for {personalInfo.email}. You can also
                    email me directly anytime.
                  </span>
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
