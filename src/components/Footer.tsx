import { personalInfo } from "../data/portfolio";
import { Mail, Code2, Heart } from "lucide-react";
import GithubIcon from "./GithubIcon";
import LinkedinIcon from "./LinkedinIcon";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/5 py-10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          {/* Logo & credit */}
          <div className="flex flex-col items-center sm:items-start gap-1">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
                <Code2 size={12} className="text-white" />
              </div>
              <span className="font-bold text-white text-sm">Sanjoy Thakur</span>
            </div>
            <p className="text-xs text-slate-600 flex items-center gap-1">
              Built with <Heart size={10} className="text-purple-500 fill-purple-500" /> using React & Framer Motion
            </p>
          </div>

          {/* Nav links */}
          <div className="flex gap-6 text-xs text-slate-500">
            {["#about", "#skills", "#experience", "#projects", "#contact"].map((href) => (
              <a
                key={href}
                href={href}
                className="hover:text-slate-300 transition-colors capitalize"
              >
                {href.replace("#", "")}
              </a>
            ))}
          </div>

          {/* Social */}
          <div className="flex items-center gap-3">
            <a href={personalInfo.github} target="_blank" rel="noopener noreferrer"
              className="text-slate-600 hover:text-white transition-colors">
              <GithubIcon size={16} />
            </a>
            <a href={personalInfo.linkedin} target="_blank" rel="noopener noreferrer"
              className="text-slate-600 hover:text-blue-400 transition-colors">
              <LinkedinIcon size={16} />
            </a>
            <a href={`mailto:${personalInfo.email}`}
              className="text-slate-600 hover:text-purple-400 transition-colors">
              <Mail size={16} />
            </a>
          </div>
        </div>

        <div className="text-center mt-8 text-xs text-slate-700">
          © {year} Sanjoy Thakur · All rights reserved
        </div>
      </div>
    </footer>
  );
}
