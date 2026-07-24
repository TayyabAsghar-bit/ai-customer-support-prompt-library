import React from 'react';
import { BookOpen, Bot, Zap, CheckCircle2, Copy, History, Smartphone, Moon, Languages, Shield, Layers, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

export const Features: React.FC = () => {
  const featureList = [
    {
      icon: BookOpen,
      title: 'Reusable Templates',
      description: 'Pre-engineered customer support prompt formulas covering refunds, shipping delays, defects, billing, and technical glitches.',
      badge: 'Core Feature',
      color: 'bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-cyan-300',
    },
    {
      icon: Bot,
      title: 'AI Ready Integration',
      description: 'Powered by Gemini 3.6 Flash LLM for context-aware, highly empathetic, and policy-compliant support responses.',
      badge: 'Gemini AI',
      color: 'bg-cyan-50 text-cyan-600 dark:bg-cyan-950 dark:text-cyan-300',
    },
    {
      icon: Zap,
      title: 'Fast Generation',
      description: 'Compile prompt formulas and generate complete support emails in under 0.5 seconds with zero latency.',
      badge: '<0.5s Speed',
      color: 'bg-amber-50 text-amber-600 dark:bg-amber-950 dark:text-amber-300',
    },
    {
      icon: CheckCircle2,
      title: 'Professional Replies',
      description: 'Enforces strict persona roles, structured formatting (Greeting, Acknowledgment, Solution, Next Steps), and tone constraints.',
      badge: 'Standardized',
      color: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-950 dark:text-emerald-300',
    },
    {
      icon: Copy,
      title: 'Copy & Download in 1-Click',
      description: 'Instantly copy compiled prompts or AI support replies with clipboard feedback or export as formatted .txt files.',
      badge: 'Export Ready',
      color: 'bg-purple-50 text-purple-600 dark:bg-purple-950 dark:text-purple-300',
    },
    {
      icon: History,
      title: 'Prompt History Log',
      description: 'Saves all generated prompts and responses to browser LocalStorage for offline auditing, reuse, and historical lookup.',
      badge: 'LocalStorage',
      color: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950 dark:text-indigo-300',
    },
    {
      icon: Smartphone,
      title: 'Fully Responsive Design',
      description: 'Optimized touch-friendly UI crafted with Tailwind CSS for seamless mobile, tablet, and ultra-wide desktop displays.',
      badge: 'Mobile First',
      color: 'bg-rose-50 text-rose-600 dark:bg-rose-950 dark:text-rose-300',
    },
    {
      icon: Languages,
      title: 'English & Urdu Support',
      description: 'Full multi-language support enabling customer support teams to serve global and regional Urdu-speaking audiences.',
      badge: 'Urdu & EN',
      color: 'bg-teal-50 text-teal-600 dark:bg-teal-950 dark:text-teal-300',
    },
  ];

  return (
    <section className="space-y-12 py-8" id="features">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-cyan-300 text-xs font-bold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Product Capabilities</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Engineered for Enterprise Support Teams
        </h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
          Everything customer support specialists and AI prompt engineers need to standardize communications and scale ticket throughput.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {featureList.map((feature, idx) => {
          const Icon = feature.icon;
          return (
            <motion.div
              key={feature.title}
              whileHover={{ y: -4 }}
              transition={{ duration: 0.2 }}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-lg hover:shadow-xl transition flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className={`w-10 h-10 rounded-xl ${feature.color} flex items-center justify-center font-bold`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    {feature.badge}
                  </span>
                </div>

                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  {feature.title}
                </h3>

                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
};
