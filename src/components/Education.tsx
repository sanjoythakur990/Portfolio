import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { education } from "../data/portfolio";
import { GraduationCap, MapPin, Award } from "lucide-react";

export default function Education() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="education" className="py-32 relative">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 40% at 20% 50%, rgba(37,99,235,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-4xl mx-auto px-6 lg:px-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <div className="section-tag justify-center mb-4">Education</div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Academic <span className="gradient-text">Background</span>
          </h2>
        </motion.div>

        <div className="space-y-5">
          {education.map((edu, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -24 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className="glass-card rounded-2xl p-7 flex gap-5"
            >
              {/* Icon */}
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600/20 to-blue-600/20 border border-purple-500/20 flex items-center justify-center">
                <GraduationCap size={22} className="text-purple-400" />
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <h3 className="text-white font-semibold text-base leading-tight">
                      {edu.institution}
                    </h3>
                    <p className="text-slate-400 text-sm mt-0.5">{edu.degree}</p>
                  </div>
                  <span className="text-xs text-slate-500 bg-white/5 px-2.5 py-1 rounded-full flex-shrink-0">
                    {edu.duration}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-4 mt-3">
                  <div className="flex items-center gap-1.5 text-slate-500 text-xs">
                    <MapPin size={12} />
                    <span>{edu.location}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs">
                    <Award size={12} className="text-purple-400" />
                    <span className="text-purple-400 font-semibold">{edu.grade}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

          {/* Self-learning callout */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.45 }}
            className="rounded-2xl p-px mt-8"
            style={{ background: "linear-gradient(135deg, #7c3aed30, #2563eb30)" }}
          >
            <div className="rounded-2xl glass p-6 text-center">
              <h3 className="text-white font-semibold mb-2">Self-Taught Developer</h3>
              <p className="text-slate-400 text-sm leading-relaxed max-w-md mx-auto">
                Transitioned from Electrical Engineering to Full Stack Development through
                dedicated self-learning, building real-world projects, and continuously
                honing skills through hands-on experience.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
