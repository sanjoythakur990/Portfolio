import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { projects } from "../data/portfolio";
import { ExternalLink, ArrowUpRight, Star } from "lucide-react";
import GithubIcon from "./GithubIcon";

export default function Projects() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" className="py-32 relative">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 50% at 50% 100%, rgba(124,58,237,0.07) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-6xl mx-auto px-6 lg:px-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <div className="section-tag justify-center mb-4">Featured Projects</div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Things I've <span className="gradient-text">built</span>
          </h2>
          <p className="text-slate-400 mt-4 max-w-lg mx-auto text-base leading-relaxed">
            Real-world projects shipping to real users — from AI-powered tools to
            full-stack e-commerce platforms.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-7">
          {projects.map((project, i) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="glass-card rounded-2xl overflow-hidden flex flex-col group"
            >
              {/* Card top accent bar */}
              <div
                className="h-1 w-full"
                style={{ background: `linear-gradient(90deg, ${project.color}, ${project.color}80)` }}
              />

              <div className="p-7 flex flex-col flex-1">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <Star size={14} style={{ color: project.color }} />
                      <span className="text-xs font-semibold uppercase tracking-wider"
                        style={{ color: project.color }}>
                        Featured
                      </span>
                    </div>
                    <h3 className="text-white font-bold text-xl">{project.name}</h3>
                    <p className="text-slate-500 text-sm mt-0.5">{project.tagline}</p>
                  </div>

                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-slate-400 hover:text-white transition-all"
                    >
                      <GithubIcon size={15} />
                    </a>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-white transition-all"
                      style={{ background: `${project.color}30` }}
                    >
                      <ExternalLink size={15} style={{ color: project.color }} />
                    </a>
                  </div>
                </div>

                {/* Description */}
                <p className="text-slate-400 text-sm leading-[1.75] mb-6">
                  {project.description}
                </p>

                {/* Key features */}
                <div className="space-y-1.5 mb-6 flex-1">
                  {project.features.map((feat) => (
                    <div key={feat} className="flex items-center gap-2 text-xs text-slate-500">
                      <div
                        className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ background: project.color }}
                      />
                      {feat}
                    </div>
                  ))}
                </div>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs px-2 py-0.5 rounded-full border"
                      style={{
                        color: `${project.color}cc`,
                        borderColor: `${project.color}25`,
                        background: `${project.color}08`,
                      }}
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Footer CTA */}
                <div className="flex items-center gap-3 pt-4 border-t border-white/5">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-sm font-medium transition-all"
                    style={{ color: project.color }}
                  >
                    Live Demo
                    <ArrowUpRight size={14} />
                  </a>
                  <span className="text-slate-700">·</span>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-300 transition-all"
                  >
                    <GithubIcon size={13} />
                    Source
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center mt-16"
        >
          <p className="text-slate-500 text-sm mb-4">
            Want to see more? Check out my GitHub for all projects.
          </p>
          <a
            href="https://github.com/sanjoythakur990/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-outline inline-flex"
          >
            <GithubIcon size={16} />
            View all on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
}
