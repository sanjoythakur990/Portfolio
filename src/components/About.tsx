import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Zap, Users, Code2, Rocket } from "lucide-react";

const stats = [
  { label: "Years of Experience", value: "1+", icon: Zap, color: "#7c3aed" },
  { label: "Projects Shipped", value: "10+", icon: Rocket, color: "#2563eb" },
  { label: "Technologies", value: "20+", icon: Code2, color: "#0891b2" },
  { label: "Interns Mentored", value: "5+", icon: Users, color: "#059669" },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-32 relative">
      <div className="max-w-6xl mx-auto px-6 lg:px-10" ref={ref}>

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <div className="section-tag justify-center mb-4">About Me</div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Passionate about building{" "}
            <span className="gradient-text">great software</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">

          {/* ── Left: text ── */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-6"
          >
            <p className="text-slate-300 text-lg leading-[1.8]">
              I'm a Full Stack Developer based in{" "}
              <span className="text-purple-400 font-semibold">Kolkata, India</span>,
              with a strong passion for building end-to-end web applications that are
              both performant and delightful to use.
            </p>
            <p className="text-slate-400 text-base leading-[1.8]">
              Currently at{" "}
              <span className="text-blue-400 font-semibold">KAS Global Commerce (MySellerCentral)</span>,
              I'm leading the ONDC seller app integration — one of the most complex
              initiatives on the platform — spanning client onboarding, order
              management, payments, and AI-assisted product listing flows.
            </p>
            <p className="text-slate-400 text-base leading-[1.8]">
              I transitioned from Electrical Engineering into software development
              through self-learning. That journey made me resourceful, adaptable, and
              genuinely excited about solving hard problems.
            </p>
            <p className="text-slate-400 text-base leading-[1.8]">
              Beyond code, I enjoy exploring new technologies and mentoring junior
              developers to help them grow faster.
            </p>

            <div className="flex flex-wrap gap-2 pt-2">
              {["Open to Work", "Remote Friendly", "Fast Learner", "Team Player"].map((tag) => (
                <span key={tag} className="skill-pill">{tag}</span>
              ))}
            </div>
          </motion.div>

          {/* ── Right: stats ── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="grid grid-cols-2 gap-5"
          >
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.88 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
                  className="glass-card rounded-2xl p-7 flex flex-col gap-4"
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center"
                    style={{ background: `${stat.color}18` }}
                  >
                    <Icon size={22} style={{ color: stat.color }} />
                  </div>
                  <div>
                    <div className="text-4xl font-bold text-white">{stat.value}</div>
                    <div className="text-sm text-slate-500 mt-1.5 leading-snug">{stat.label}</div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

        </div>
      </div>
    </section>
  );
}
