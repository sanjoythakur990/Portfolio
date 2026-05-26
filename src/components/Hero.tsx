import { motion } from "framer-motion";
import { Mail, Download, ArrowDown, MapPin, Sparkles } from "lucide-react";
import GithubIcon from "./GithubIcon";
import LinkedinIcon from "./LinkedinIcon";
import { personalInfo } from "../data/portfolio";

function fadeUp(delay: number) {
  return {
    initial: { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: {
      delay,
      duration: 0.65,
      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
    },
  };
}

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col overflow-hidden bg-grid"
    >
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-1/3 left-1/4 w-[500px] h-[500px] rounded-full blur-[120px] opacity-20 animate-pulse-glow"
          style={{ background: "radial-gradient(circle, #7c3aed, transparent 70%)" }}
        />
        <div
          className="absolute bottom-1/3 right-1/4 w-[500px] h-[500px] rounded-full blur-[120px] opacity-15 animate-pulse-glow"
          style={{ background: "radial-gradient(circle, #2563eb, transparent 70%)", animationDelay: "1.2s" }}
        />
      </div>

      {/* Decorative rings — desktop only */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none hidden lg:flex">
        <div
          className="w-[520px] h-[520px] rounded-full border border-purple-500/5 animate-spin-slow"
          style={{ animationDuration: "35s" }}
        />
        <div
          className="absolute w-[720px] h-[720px] rounded-full border border-blue-500/4 animate-spin-slow"
          style={{ animationDuration: "50s", animationDirection: "reverse" }}
        />
      </div>

      {/* ── Main content ── */}
      <div className="relative flex-1 flex flex-col items-center justify-center text-center px-6 pt-28 pb-16">

        {/* Status badge */}
        <motion.div
          {...fadeUp(0)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-10 glass border border-green-500/20"
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
          <span className="text-sm text-green-400 font-medium">Available for opportunities</span>
          <Sparkles size={13} className="text-green-400" />
        </motion.div>

        {/* Name */}
        <motion.h1
          {...fadeUp(0.1)}
          className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.1] mb-6"
        >
          Hi, I'm{" "}
          <span className="gradient-text">{personalInfo.name.split(" ")[0]}</span>{" "}
          <span>{personalInfo.name.split(" ")[1]}</span>
        </motion.h1>

        {/* Role divider */}
        <motion.div {...fadeUp(0.2)} className="flex items-center gap-4 mb-8">
          <div className="h-px w-10 bg-gradient-to-r from-transparent to-purple-500" />
          <span className="text-lg sm:text-xl text-slate-300 font-medium tracking-wide">
            {personalInfo.title}
          </span>
          <div className="h-px w-10 bg-gradient-to-l from-transparent to-blue-500" />
        </motion.div>

        {/* Tagline */}
        <motion.p
          {...fadeUp(0.3)}
          className="text-base sm:text-lg text-slate-400 max-w-2xl leading-relaxed mb-8"
        >
          {personalInfo.tagline}. Crafting seamless user experiences and robust
          backends — from microservices to pixel-perfect UIs.
        </motion.p>

        {/* Location */}
        <motion.div
          {...fadeUp(0.38)}
          className="flex items-center gap-1.5 text-slate-500 text-sm mb-12"
        >
          <MapPin size={14} />
          <span>{personalInfo.location}</span>
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          {...fadeUp(0.46)}
          className="flex flex-wrap items-center justify-center gap-4 mb-14"
        >
          <a href="#projects" className="btn-primary">
            View My Work
            <ArrowDown size={16} />
          </a>
          <a href="#contact" className="btn-outline">
            Get In Touch
            <Mail size={16} />
          </a>
          <a
            href="/Resume_Thakur.pdf"
            download
            className="flex items-center gap-2 text-slate-500 hover:text-slate-300 text-sm font-medium transition-colors py-2"
          >
            <Download size={15} />
            Download CV
          </a>
        </motion.div>

        {/* Social icons */}
        <motion.div {...fadeUp(0.54)} className="flex items-center gap-3">
          {[
            { href: personalInfo.github, icon: <GithubIcon size={18} />, hover: "hover:text-white hover:border-purple-500/50" },
            { href: personalInfo.linkedin, icon: <LinkedinIcon size={18} />, hover: "hover:text-blue-400 hover:border-blue-500/50" },
            { href: `mailto:${personalInfo.email}`, icon: <Mail size={18} />, hover: "hover:text-purple-400 hover:border-purple-500/50" },
          ].map(({ href, icon, hover }, i) => (
            <a
              key={i}
              href={href}
              target={href.startsWith("mailto") ? undefined : "_blank"}
              rel="noopener noreferrer"
              className={`w-11 h-11 rounded-xl glass flex items-center justify-center text-slate-500 border border-white/5 transition-all duration-200 hover:scale-105 ${hover}`}
            >
              {icon}
            </a>
          ))}
        </motion.div>
      </div>

      {/* ── Scroll indicator — lives outside main content so it never overlaps ── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 0.6 }}
        className="relative flex flex-col items-center gap-2 pb-10"
      >
        <span className="text-[11px] text-slate-700 tracking-[0.2em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
        >
          <ArrowDown size={15} className="text-slate-700" />
        </motion.div>
      </motion.div>
    </section>
  );
}
