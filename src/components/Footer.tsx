import React from 'react';
import { Bot, Github, Linkedin, Globe, Heart, Sparkles, Terminal } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab }) => {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        
        {/* Top Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
          
          {/* Brand Info (5 Cols) */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 via-blue-500 to-cyan-400 flex items-center justify-center text-white shadow-md shadow-blue-500/20">
                <Bot className="w-5 h-5" />
              </div>
              <div>
                <span className="font-bold text-lg text-white">Prompt Library v1</span>
                <span className="ml-2 px-2 py-0.5 text-[10px] font-bold bg-blue-500/20 text-cyan-300 border border-blue-500/30 rounded-md">
                  PORTFOLIO
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              AI Customer Support Prompt Generator built with professional Prompt Engineering frameworks. Reusable prompt templates, variable substitution engine, and instant Gemini AI response generation.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition border border-slate-700"
                aria-label="GitHub Repository"
              >
                <Github className="w-4 h-4" />
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition border border-slate-700"
                aria-label="LinkedIn Profile"
              >
                <Linkedin className="w-4 h-4" />
              </a>

              <a
                href="https://portfolio.example.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 transition border border-slate-700"
                aria-label="Personal Portfolio"
              >
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links (4 Cols) */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-bold font-mono tracking-wider text-slate-200 uppercase">
              Quick Navigation
            </h4>
            <ul className="grid grid-cols-2 gap-2 text-xs">
              <li>
                <button
                  onClick={() => setActiveTab('generator')}
                  className="text-slate-400 hover:text-cyan-400 transition"
                >
                  Prompt Generator
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('library')}
                  className="text-slate-400 hover:text-cyan-400 transition"
                >
                  Prompt Library
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('history')}
                  className="text-slate-400 hover:text-cyan-400 transition"
                >
                  Execution History
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('stats')}
                  className="text-slate-400 hover:text-cyan-400 transition"
                >
                  Dashboard Metrics
                </button>
              </li>
              <li>
                <button
                  onClick={() => setActiveTab('about')}
                  className="text-slate-400 hover:text-cyan-400 transition"
                >
                  Prompt Methodology
                </button>
              </li>
            </ul>
          </div>

          {/* Tech Stack Badges (3 Cols) */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-bold font-mono tracking-wider text-slate-200 uppercase">
              Built With Modern Stack
            </h4>
            <div className="flex flex-wrap gap-1.5 text-[11px] font-mono">
              <span className="px-2 py-1 rounded bg-slate-800 text-slate-300 border border-slate-700">React 19</span>
              <span className="px-2 py-1 rounded bg-slate-800 text-slate-300 border border-slate-700">TypeScript</span>
              <span className="px-2 py-1 rounded bg-slate-800 text-slate-300 border border-slate-700">Tailwind CSS</span>
              <span className="px-2 py-1 rounded bg-slate-800 text-cyan-300 border border-cyan-500/30">Gemini 3.6</span>
              <span className="px-2 py-1 rounded bg-slate-800 text-slate-300 border border-slate-700">Framer Motion</span>
              <span className="px-2 py-1 rounded bg-slate-800 text-slate-300 border border-slate-700">Express + Vite</span>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Prompt Library v1. Designed & Developed for Internship Portfolio Showcase.</p>
          <div className="flex items-center gap-1 text-slate-400">
            <span>Crafted with passion for AI Prompt Engineering</span>
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          </div>
        </div>

      </div>
    </footer>
  );
};
