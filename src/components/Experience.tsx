import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { experiences } from "../data/portfolio";
import { Briefcase, Calendar, CheckCircle2 } from "lucide-react";

export default function Experience() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="experience" className="py-32 relative">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 60% at 90% 40%, rgba(37,99,235,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-4xl mx-auto px-6 lg:px-10" ref={ref}>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <div className="section-tag justify-center mb-4">Work Experience</div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Where I've <span className="gradient-text">worked</span>
          </h2>
          <p className="text-slate-400 mt-4 text-base leading-relaxed">
            Building production-grade systems and delivering real business impact.
          </p>
        </motion.div>

        {/* Timeline — left-anchored, consistent */}
        <div className="relative pl-8 sm:pl-12">

          {/* Vertical line */}
          <div className="absolute left-0 sm:left-4 top-2 bottom-2 w-px bg-gradient-to-b from-purple-500/60 via-blue-500/30 to-transparent" />

          <div className="space-y-10">
            {experiences.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -24 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.55, delay: i * 0.15 }}
                className="relative"
              >
                {/* Timeline dot */}
                <div className="absolute -left-8 sm:-left-12 top-6 w-3 h-3 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 ring-4 ring-purple-500/20" />

                <div className="glass-card rounded-2xl p-7 sm:p-8">

                  {/* Header row */}
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
                    <div>
                      <h3 className="text-white font-bold text-xl mb-1">{exp.role}</h3>
                      <div className="flex items-center gap-2">
                        <Briefcase size={13} className="text-purple-400" />
                        <span className="text-purple-400 font-medium text-sm">{exp.company}</span>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 sm:text-right flex-shrink-0">
                      <div className="flex items-center gap-1.5 text-slate-500 text-xs">
                        <Calendar size={12} />
                        <span>{exp.duration}</span>
                      </div>
                      <span
                        className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                          exp.type === "Full-time"
                            ? "bg-green-500/10 text-green-400 border border-green-500/20"
                            : "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                        }`}
                      >
                        {exp.type}
                      </span>
                    </div>
                  </div>

                  {/* Bullet points */}
                  <ul className="space-y-3 mb-6">
                    {exp.highlights.map((h, j) => (
                      <li key={j} className="flex gap-3 text-sm text-slate-400 leading-[1.75]">
                        <CheckCircle2
                          size={15}
                          className="text-purple-400 flex-shrink-0 mt-0.5"
                        />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        className="text-xs px-3 py-1 rounded-full bg-blue-500/8 border border-blue-500/20 text-blue-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
