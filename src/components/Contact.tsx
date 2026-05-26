import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { personalInfo } from "../data/portfolio";
import { Mail, Phone, MapPin, Send, MessageSquare } from "lucide-react";
import GithubIcon from "./GithubIcon";
import LinkedinIcon from "./LinkedinIcon";

const contactItems = [
  {
    icon: Mail,
    label: "Email",
    value: personalInfo.email,
    href: `mailto:${personalInfo.email}`,
    color: "#7c3aed",
  },
  {
    icon: Phone,
    label: "Phone",
    value: personalInfo.phone,
    href: `tel:${personalInfo.phone}`,
    color: "#2563eb",
  },
  {
    icon: MapPin,
    label: "Location",
    value: personalInfo.location,
    href: "#",
    color: "#0891b2",
  },
];

export default function Contact() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="contact" className="py-32 relative">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 50% at 50% 100%, rgba(124,58,237,0.1) 0%, transparent 70%)",
        }}
      />

      <div className="max-w-5xl mx-auto px-6 lg:px-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-20"
        >
          <div className="section-tag justify-center mb-4">Get In Touch</div>
          <h2 className="text-3xl sm:text-4xl font-bold text-white">
            Let's <span className="gradient-text">work together</span>
          </h2>
          <p className="text-slate-400 mt-4 max-w-lg mx-auto text-base leading-relaxed">
            I'm currently open to new opportunities. Whether it's a full-time role,
            freelance project, or just a chat — my inbox is always open.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: contact info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-4"
          >
            <div className="glass-card rounded-2xl p-7 mb-5">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-purple-500/15 flex items-center justify-center">
                  <MessageSquare size={18} className="text-purple-400" />
                </div>
                <h3 className="text-white font-semibold">Let's have a conversation</h3>
              </div>
              <p className="text-slate-400 text-sm leading-relaxed">
                I'm actively looking for opportunities where I can contribute,
                grow, and continue building great products. If you think we'd be
                a good fit, I'd love to hear from you!
              </p>
            </div>

            {contactItems.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.a
                  key={item.label}
                  href={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.2 + i * 0.08 }}
                  className="glass-card rounded-xl p-5 flex items-center gap-4 cursor-pointer"
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: `${item.color}15` }}
                  >
                    <Icon size={18} style={{ color: item.color }} />
                  </div>
                  <div>
                    <div className="text-xs text-slate-500 mb-0.5">{item.label}</div>
                    <div className="text-sm text-slate-300 font-medium">{item.value}</div>
                  </div>
                </motion.a>
              );
            })}

            {/* Social links */}
            <div className="flex gap-3 pt-2">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 glass-card rounded-xl p-4 flex items-center justify-center gap-2 text-slate-400 hover:text-white transition-all text-sm font-medium"
              >
                <GithubIcon size={16} />
                GitHub
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 glass-card rounded-xl p-4 flex items-center justify-center gap-2 text-slate-400 hover:text-blue-400 transition-all text-sm font-medium"
              >
                <LinkedinIcon size={16} />
                LinkedIn
              </a>
            </div>
          </motion.div>

          {/* Right: quick email CTA */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="rounded-2xl p-px" style={{ background: "linear-gradient(135deg, #7c3aed50, #2563eb50)" }}>
              <div className="rounded-2xl glass p-8 space-y-6">
                <div>
                  <h3 className="text-white font-bold text-xl mb-2">Send me a message</h3>
                  <p className="text-slate-400 text-sm">
                    Drop me an email and I'll get back to you within 24 hours.
                  </p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-xs text-slate-500 mb-1.5 font-medium">Your Name</label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/20 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-500 mb-1.5 font-medium">Your Email</label>
                    <input
                      type="email"
                      placeholder="john@company.com"
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/20 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-500 mb-1.5 font-medium">Message</label>
                    <textarea
                      rows={4}
                      placeholder="Hey Sanjoy, I'd love to talk about..."
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-purple-500/50 focus:ring-1 focus:ring-purple-500/20 transition-all resize-none"
                    />
                  </div>
                </div>

                <a
                  href={`mailto:${personalInfo.email}?subject=Opportunity%20from%20Portfolio`}
                  className="btn-primary w-full justify-center"
                >
                  <Send size={16} />
                  Send via Email
                </a>

                <p className="text-center text-xs text-slate-600">
                  Opens your email client · No third-party services
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
