import React, { useState } from 'react';
import { HelpCircle, Layers, CheckCircle2, TrendingUp, Users, Shield, Cpu, Sparkles, BookOpen, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';

export const About: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'role' | 'context' | 'task' | 'format' | 'constraints'>('role');

  const frameworkSteps = {
    role: {
      title: '1. ROLE (Persona)',
      description: 'Establishes the persona, authority, and background knowledge of the AI agent.',
      example: 'You are an experienced customer support specialist for an enterprise SaaS company.',
      benefit: 'Prevents off-topic answers and grounds the AI in professional service standards.',
      badgeColor: 'bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-cyan-300',
    },
    context: {
      title: '2. CONTEXT (Variables)',
      description: 'Provides the specific facts: customer name, product, order number, and issue details.',
      example: 'Customer Sarah Jenkins reported that her Aura Headphones (ORD-88392) stopped syncing.',
      benefit: 'Ensures the response is custom-tailored without hallucinating generic filler details.',
      badgeColor: 'bg-cyan-100 text-cyan-800 dark:bg-cyan-950 dark:text-cyan-300',
    },
    task: {
      title: '3. TASK (Objective)',
      description: 'Defines the single clear action required from the AI model.',
      example: 'Write a reassuring reply explaining the express replacement process with return tracking.',
      benefit: 'Focuses the generative output on completing the customer resolution.',
      badgeColor: 'bg-purple-100 text-purple-800 dark:bg-purple-950 dark:text-purple-300',
    },
    format: {
      title: '4. FORMAT (Structure)',
      description: 'Dictates the visual layout: Greeting, Acknowledgment, Solution, Next Steps, Closing.',
      example: '1. Greeting, 2. Empathetic Acknowledgment, 3. Actionable Resolution, 4. Contact Steps, 5. Sign-off.',
      benefit: 'Improves customer readability and scannability on mobile screens.',
      badgeColor: 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300',
    },
    constraints: {
      title: '5. CONSTRAINTS (Guardrails)',
      description: 'Enforces tone rules, word count limits, policy compliance, and language guidelines.',
      example: 'Tone: Empathetic | Language: English | Word Count: Maximum 200 words | No technical jargon.',
      benefit: 'Eliminates liability risk, compliance violations, and robotic tone.',
      badgeColor: 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300',
    },
  };

  return (
    <section className="space-y-12" id="about">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-cyan-300 text-xs font-bold">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>Prompt Engineering Methodology</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          What is Prompt Engineering & Why It Matters
        </h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
          Prompt Engineering is the strategic practice of structuring text inputs so that Large Language Models (LLMs) produce consistently accurate, brand-aligned, and actionable outputs.
        </p>
      </div>

      {/* Interactive Framework Anatomy Explorer */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl p-6 sm:p-8 space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 dark:border-slate-800 pb-4">
          <div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Layers className="w-5 h-5 text-blue-600 dark:text-cyan-400" />
              <span>The 5-Component Customer Support Prompt Formula</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Click through the tabs below to explore how each prompt component enforces quality.
            </p>
          </div>
        </div>

        {/* Component Tabs */}
        <div className="flex flex-wrap gap-2">
          {(Object.keys(frameworkSteps) as Array<keyof typeof frameworkSteps>).map((key) => {
            const step = frameworkSteps[key];
            const isActive = activeTab === key;
            return (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                <span>{step.title.split(' ')[1]}</span>
                <ChevronRight className={`w-3.5 h-3.5 transition ${isActive ? 'rotate-90 text-cyan-200' : 'text-slate-400'}`} />
              </button>
            );
          })}
        </div>

        {/* Tab Detail View */}
        <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-base font-bold text-slate-900 dark:text-white">
              {frameworkSteps[activeTab].title}
            </h4>
            <span className={`px-2.5 py-1 text-xs font-bold rounded-lg ${frameworkSteps[activeTab].badgeColor}`}>
              Formula Pillar
            </span>
          </div>

          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {frameworkSteps[activeTab].description}
          </p>

          <div className="p-3.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 space-y-1 font-mono text-xs text-slate-800 dark:text-slate-200">
            <span className="text-[10px] text-slate-400 uppercase font-sans font-bold">Example Injected Formula:</span>
            <p className="text-blue-600 dark:text-cyan-300 font-medium">"{frameworkSteps[activeTab].example}"</p>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Key Benefit: {frameworkSteps[activeTab].benefit}</span>
          </div>
        </div>
      </div>

      {/* Why Reusable Prompts Matter - 3 Columns */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Businesses */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-lg space-y-3">
          <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-950 dark:text-cyan-300 flex items-center justify-center font-bold">
            <TrendingUp className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Benefits for Businesses</h3>
          <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-2 leading-relaxed">
            <li className="flex items-start gap-2">
              <span className="text-blue-500 font-bold">•</span>
              <span><strong>Brand Consistency:</strong> Standardized messaging across all agents & shifts.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-500 font-bold">•</span>
              <span><strong>Lower Training Costs:</strong> Onboard new support reps in hours instead of weeks.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-500 font-bold">•</span>
              <span><strong>Policy Compliance:</strong> Guarantees strict return policy adherence without financial leakage.</span>
            </li>
          </ul>
        </div>

        {/* CS Teams */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-lg space-y-3">
          <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-600 dark:bg-purple-950 dark:text-purple-300 flex items-center justify-center font-bold">
            <Users className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Benefits for Support Teams</h3>
          <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-2 leading-relaxed">
            <li className="flex items-start gap-2">
              <span className="text-purple-500 font-bold">•</span>
              <span><strong>Zero Writer's Block:</strong> Instant drafting for difficult customer disputes.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-purple-500 font-bold">•</span>
              <span><strong>Faster Ticket Close:</strong> Cuts average handle time (AHT) by over 60%.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-purple-500 font-bold">•</span>
              <span><strong>Multilingual Ease:</strong> Seamlessly serve English and Urdu speaking customers.</span>
            </li>
          </ul>
        </div>

        {/* AI Automation */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-lg space-y-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-100 text-cyan-600 dark:bg-cyan-950 dark:text-cyan-300 flex items-center justify-center font-bold">
            <Cpu className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white">Benefits for AI Automation</h3>
          <ul className="text-xs text-slate-600 dark:text-slate-400 space-y-2 leading-relaxed">
            <li className="flex items-start gap-2">
              <span className="text-cyan-500 font-bold">•</span>
              <span><strong>Zero Hallucination:</strong> Explicit constraints stop AI from inventing non-existent discounts.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-cyan-500 font-bold">•</span>
              <span><strong>API-Ready Structure:</strong> Clean JSON and variable placeholders ready for n8n/Zapier.</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-cyan-500 font-bold">•</span>
              <span><strong>Scalable Architecture:</strong> Reusable prompt templates scale effortlessly with ticket spikes.</span>
            </li>
          </ul>
        </div>

      </div>
    </section>
  );
};
