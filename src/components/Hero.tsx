import React from 'react';
import { ArrowRight, Sparkles, BookOpen, Bot, CheckCircle2, Zap, Shield, Layers } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onGetStarted: () => void;
  onExploreLibrary: () => void;
  onLearnMore: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onGetStarted, onExploreLibrary, onLearnMore }) => {
  return (
    <section className="relative overflow-hidden pt-12 pb-16 md:pt-20 md:pb-28 bg-gradient-to-b from-blue-50/50 via-white to-slate-50/30 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      {/* Decorative Glow Elements */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-blue-500/10 dark:bg-blue-600/15 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-cyan-400/10 dark:bg-cyan-500/10 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            
            {/* Top SaaS Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-100/80 dark:bg-blue-950/80 border border-blue-200/80 dark:border-blue-800 text-blue-700 dark:text-cyan-300 text-xs sm:text-sm font-semibold shadow-xs"
            >
              <Sparkles className="w-4 h-4 text-blue-600 dark:text-cyan-400 animate-pulse" />
              <span>Prompt Library v1 &bull; Internship Portfolio Project</span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]"
            >
              AI Customer Support{' '}
              <span className="bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 bg-clip-text text-transparent">
                Prompt Library
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-base sm:text-lg lg:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed"
            >
              Create reusable AI prompt templates for customer support using professional prompt engineering principles. Standardize responses, reduce ticket latency, and generate flawless AI customer support replies in seconds.
            </motion.p>

            {/* Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2"
            >
              <button
                onClick={onGetStarted}
                id="hero-get-started-btn"
                className="px-6 py-3.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-base shadow-lg shadow-blue-500/25 flex items-center gap-2.5 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <span>Get Started</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                onClick={onExploreLibrary}
                id="hero-explore-library-btn"
                className="px-6 py-3.5 rounded-2xl bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 font-semibold text-base border border-slate-200 dark:border-slate-700 shadow-xs flex items-center gap-2.5 transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                <BookOpen className="w-5 h-5 text-blue-500" />
                <span>Explore Templates</span>
              </button>

              <button
                onClick={onLearnMore}
                id="hero-learn-more-btn"
                className="px-4 py-3.5 text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-cyan-400 font-medium text-sm transition"
              >
                Learn More &rarr;
              </button>
            </motion.div>

            {/* Key Value Points */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="pt-6 flex flex-wrap items-center justify-center lg:justify-start gap-y-3 gap-x-6 text-xs sm:text-sm text-slate-600 dark:text-slate-400"
            >
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-cyan-400 shrink-0" />
                <span>5+ Reusable CS Templates</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-cyan-400 shrink-0" />
                <span>Gemini 3.6 AI Powered</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-cyan-400 shrink-0" />
                <span>English & Urdu Support</span>
              </div>
            </motion.div>

          </div>

          {/* Right Hero Visual / Interactive Abstract Node Canvas */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative mx-auto max-w-lg lg:max-w-none"
            >
              {/* Outer Decorative Ring */}
              <div className="absolute -inset-1.5 bg-gradient-to-r from-blue-600 to-cyan-400 rounded-3xl blur-lg opacity-30 dark:opacity-40 animate-pulse" />

              {/* Main SaaS Interface Mock Card */}
              <div className="relative bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl shadow-2xl p-5 sm:p-6 space-y-4">
                
                {/* Header Mock */}
                <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-amber-400" />
                    <div className="w-3 h-3 rounded-full bg-emerald-400" />
                    <span className="text-xs font-mono text-slate-400 ml-2">prompt-compiler.ai</span>
                  </div>
                  <span className="px-2 py-0.5 text-[10px] font-semibold bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 rounded-md">
                    LIVE PREVIEW
                  </span>
                </div>

                {/* Simulated Prompt Formula Bar */}
                <div className="bg-slate-50 dark:bg-slate-950 p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 font-mono text-xs text-slate-700 dark:text-slate-300 space-y-1.5">
                  <div className="flex items-center gap-2 text-blue-600 dark:text-cyan-400 font-semibold text-[11px]">
                    <Layers className="w-3.5 h-3.5" />
                    <span>PROMPT TEMPLATE STRUCTURE</span>
                  </div>
                  <p className="leading-relaxed">
                    <span className="text-amber-600 dark:text-amber-400">ROLE:</span> Customer Support Lead
                  </p>
                  <p className="leading-relaxed">
                    <span className="text-blue-600 dark:text-blue-400">CONTEXT:</span> Issue with{' '}
                    <span className="bg-blue-100 dark:bg-blue-900/80 text-blue-800 dark:text-blue-200 px-1 py-0.5 rounded font-bold">
                      {'{Product Name}'}
                    </span>{' '}
                    for order{' '}
                    <span className="bg-cyan-100 dark:bg-cyan-900/80 text-cyan-800 dark:text-cyan-200 px-1 py-0.5 rounded font-bold">
                      {'{Order Number}'}
                    </span>
                  </p>
                  <p className="leading-relaxed">
                    <span className="text-emerald-600 dark:text-emerald-400">CONSTRAINTS:</span> Tone={' '}
                    <span className="text-purple-600 dark:text-purple-300">Empathetic</span> | Length={' '}
                    <span className="text-purple-600 dark:text-purple-300">Medium</span>
                  </p>
                </div>

                {/* Animated Output Generation Preview */}
                <div className="bg-gradient-to-br from-blue-50/80 to-cyan-50/80 dark:from-slate-800/80 dark:to-slate-800/40 p-4 rounded-xl border border-blue-100 dark:border-slate-700 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200">
                      <Bot className="w-4 h-4 text-blue-600 dark:text-cyan-400" />
                      <span>AI Generated Support Response</span>
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono">0.4s response time</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 italic leading-relaxed">
                    "Dear Sarah, Thank you for reaching out. I sincerely apologize for the shipping delay with your Aura Wireless Headphones (ORD-88392). We have dispatched an express replacement..."
                  </p>
                </div>

                {/* Floating Metrics Badge */}
                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-blue-100 text-blue-600 dark:bg-blue-950 dark:text-cyan-300 flex items-center justify-center font-bold text-xs">
                      <Zap className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900 dark:text-white">10x Speed</div>
                      <div className="text-[10px] text-slate-500">Faster Resolution</div>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-100 dark:border-slate-700/60 flex items-center gap-2.5">
                    <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-300 flex items-center justify-center font-bold text-xs">
                      <Shield className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900 dark:text-white">100% Consistent</div>
                      <div className="text-[10px] text-slate-500">Brand Governance</div>
                    </div>
                  </div>
                </div>

              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
};
