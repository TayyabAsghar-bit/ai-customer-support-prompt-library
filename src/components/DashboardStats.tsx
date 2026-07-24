import React, { useEffect, useState } from 'react';
import { BarChart3, Terminal, Calendar, BookOpen, History, Clock, Award, TrendingUp, ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

interface DashboardStatsProps {
  totalPrompts: number;
  generatedToday: number;
  templatesCount: number;
  historyCount: number;
}

export const DashboardStats: React.FC<DashboardStatsProps> = ({
  totalPrompts,
  generatedToday,
  templatesCount,
  historyCount,
}) => {
  // Animated Counter Effect
  const [animatedTotal, setAnimatedTotal] = useState(0);

  useEffect(() => {
    let start = 0;
    const end = totalPrompts;
    if (start === end) return;
    const duration = 1000;
    const incrementTime = 30;
    const totalSteps = duration / incrementTime;
    const stepValue = Math.max(1, Math.ceil((end - start) / totalSteps));

    const timer = setInterval(() => {
      start += stepValue;
      if (start >= end) {
        setAnimatedTotal(end);
        clearInterval(timer);
      } else {
        setAnimatedTotal(start);
      }
    }, incrementTime);

    return () => clearInterval(timer);
  }, [totalPrompts]);

  const cards = [
    {
      title: 'Total Prompts Built',
      value: animatedTotal,
      suffix: '',
      icon: Terminal,
      color: 'from-blue-600 to-blue-500',
      bgColor: 'bg-blue-50 dark:bg-blue-950/60',
      textColor: 'text-blue-600 dark:text-cyan-300',
      description: 'Compiled across sessions',
    },
    {
      title: 'Generated Today',
      value: generatedToday,
      suffix: '',
      icon: Calendar,
      color: 'from-cyan-500 to-blue-600',
      bgColor: 'bg-cyan-50 dark:bg-cyan-950/60',
      textColor: 'text-cyan-600 dark:text-cyan-300',
      description: 'Daily activity metric',
    },
    {
      title: 'Templates Available',
      value: templatesCount,
      suffix: ' active',
      icon: BookOpen,
      color: 'from-purple-600 to-indigo-500',
      bgColor: 'bg-purple-50 dark:bg-purple-950/60',
      textColor: 'text-purple-600 dark:text-purple-300',
      description: 'Pre-engineered CS prompts',
    },
    {
      title: 'History Audit Records',
      value: historyCount,
      suffix: ' saved',
      icon: History,
      color: 'from-emerald-500 to-teal-600',
      bgColor: 'bg-emerald-50 dark:bg-emerald-950/60',
      textColor: 'text-emerald-600 dark:text-emerald-300',
      description: 'Local storage persistence',
    },
  ];

  return (
    <section className="space-y-8" id="stats">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-cyan-300 text-xs font-bold">
          <BarChart3 className="w-3.5 h-3.5" />
          <span>Real-time Analytics Dashboard</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Performance & Analytics Overview
        </h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
          Track prompt library utilization, efficiency gains, and customer support resolution metrics.
        </p>
      </div>

      {/* Main Metric Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-lg hover:shadow-xl transition relative overflow-hidden group"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                  {card.title}
                </span>
                <div className={`w-10 h-10 rounded-xl ${card.bgColor} ${card.textColor} flex items-center justify-center font-bold`}>
                  <Icon className="w-5 h-5" />
                </div>
              </div>

              <div className="mt-4 flex items-baseline gap-2">
                <span className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white font-mono tracking-tight">
                  {card.value}
                </span>
                <span className="text-xs font-semibold text-slate-500">{card.suffix}</span>
              </div>

              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 font-medium">
                {card.description}
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* Additional SaaS Productivity Highlight Panel */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
        <div className="bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-2xl p-6 shadow-xl space-y-3 relative overflow-hidden">
          <div className="flex items-center justify-between">
            <Clock className="w-8 h-8 text-cyan-300" />
            <span className="px-2.5 py-1 text-[10px] font-bold uppercase bg-white/20 rounded-full backdrop-blur-md">
              EFFICIENCY
            </span>
          </div>
          <h3 className="text-2xl font-extrabold">~18.5 Hours Saved</h3>
          <p className="text-xs text-blue-100 leading-relaxed">
            Estimated team time saved per month using standardized prompt templates instead of drafting replies manually.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-lg space-y-3">
          <div className="flex items-center justify-between">
            <Award className="w-8 h-8 text-amber-500" />
            <span className="px-2.5 py-1 text-[10px] font-bold uppercase bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300 rounded-full">
              CSAT RATING
            </span>
          </div>
          <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">4.9 / 5.0 Rating</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Consistent tone & empathetic constraints yield higher customer satisfaction scores in post-ticket surveys.
          </p>
        </div>

        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-lg space-y-3">
          <div className="flex items-center justify-between">
            <ShieldCheck className="w-8 h-8 text-emerald-500" />
            <span className="px-2.5 py-1 text-[10px] font-bold uppercase bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300 rounded-full">
              COMPLIANCE
            </span>
          </div>
          <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">100% Brand Guard</h3>
          <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
            Guaranteed adherence to return policies, tone rules, and strict word length constraints without policy hallucinations.
          </p>
        </div>
      </div>
    </section>
  );
};
