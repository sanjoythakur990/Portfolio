import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { skills } from "../data/portfolio";
import { Code2, Layout, Server, Database, Wrench } from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  Code2, Layout, Server, Database, Wrench,
};

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="skills" className="py-32 relative">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 10% 50%, rgba(124,58,237,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-6xl mx-auto px-6 lg:px-10" ref={ref}>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <div className="section-tag justify-center mb-4">Technical Skills</div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            My <span className="gradient-text">Tech Stack</span>
          </h2>
          <p className="text-slate-400 mt-4 max-w-xl mx-auto text-base leading-relaxed">
            A curated set of technologies I work with — from architecting
            backends to crafting pixel-perfect frontends.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skills.map((group, i) => {
            const Icon = iconMap[group.icon] ?? Code2;
            return (
              <motion.div
                key={group.category}
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.09 }}
                className="glass-card rounded-2xl p-7"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${group.color}18` }}
                  >
                    <Icon size={22} style={{ color: group.color }} />
                  </div>
                  <h3 className="text-white font-semibold text-base">{group.category}</h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="skill-pill"
                      style={{
                        borderColor: `${group.color}30`,
                        color: `${group.color}cc`,
                        background: `${group.color}10`,
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}

          {/* Always-learning banner */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: skills.length * 0.09 }}
            className="sm:col-span-2 lg:col-span-3 rounded-2xl p-px"
            style={{ background: "linear-gradient(135deg, rgba(124,58,237,0.35), rgba(37,99,235,0.35))" }}
          >
            <div className="rounded-2xl glass p-7 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div>
                <h3 className="text-white font-semibold text-lg mb-1">Always learning</h3>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Currently exploring cloud-native patterns, WebSockets at scale, and LLM tool integrations.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 flex-shrink-0">
                {["AWS", "WebSockets", "LLM APIs", "tRPC"].map((t) => (
                  <span
                    key={t}
                    className="px-3 py-1.5 rounded-full text-xs font-medium text-purple-300 border border-purple-500/25 bg-purple-500/8"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
