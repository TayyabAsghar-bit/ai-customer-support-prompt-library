import React from 'react';
import { Layers, Copy, Check, Info, Sparkles, Terminal } from 'lucide-react';
import { PromptFormData } from '../types';
import { useToast } from './Toast';

interface PromptTemplateViewProps {
  formData: PromptFormData;
}

export const PromptTemplateView: React.FC<PromptTemplateViewProps> = ({ formData }) => {
  const { showToast } = useToast();
  const [copied, setCopied] = React.useState(false);

  // Construct the template representation
  const rawTemplateText = `ROLE
You are an experienced customer support specialist.

CONTEXT
Customer Name: ${formData.customerName || '{Customer Name}'}
Product Name: ${formData.productName || '{Product Name}'}
Order Number: ${formData.orderNumber || '{Order Number}'}
Issue Type: ${formData.issueType || '{Issue Type}'}
The customer contacted support regarding: ${formData.customerIssue || '{Customer Issue}'}

TASK
Write a professional customer support reply addressing the issue directly.

FORMAT
1. Greeting with customer name
2. Acknowledgment of customer concern
3. Solution / Action Plan
4. Clear Next Steps
5. Professional Sign-off

CONSTRAINTS
- Tone: ${formData.tone}
- Language: ${formData.language}
- Reply Length: ${formData.replyLength}
- Professional tone & clear language
- Maximum 200 words
- Positive language
- No unnecessary repetition`;

  const handleCopyTemplate = () => {
    navigator.clipboard.writeText(rawTemplateText);
    setCopied(true);
    showToast('Prompt Template formula copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-lg p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-blue-100 text-blue-600 dark:bg-blue-950 dark:text-cyan-400 flex items-center justify-center font-bold">
            <Layers className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-base font-bold text-slate-900 dark:text-white">Prompt Template Architecture</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Standardized Prompt Engineering Framework</p>
          </div>
        </div>

        <button
          onClick={handleCopyTemplate}
          id="copy-template-formula-btn"
          className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition border border-slate-200/80 dark:border-slate-700"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5 text-slate-500" />}
          <span>{copied ? 'Copied Structure' : 'Copy Structure'}</span>
        </button>
      </div>

      {/* Structured Sections */}
      <div className="space-y-4 text-sm">
        
        {/* ROLE */}
        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-bold font-mono tracking-wider text-blue-600 dark:text-blue-400 uppercase">
              [ROLE]
            </span>
            <span className="text-[10px] bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300 px-2 py-0.5 rounded font-mono">
              Persona
            </span>
          </div>
          <p className="text-slate-800 dark:text-slate-200 font-medium">
            You are an experienced customer support specialist.
          </p>
        </div>

        {/* CONTEXT */}
        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800 space-y-2">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-bold font-mono tracking-wider text-cyan-600 dark:text-cyan-400 uppercase">
              [CONTEXT]
            </span>
            <span className="text-[10px] bg-cyan-50 text-cyan-700 dark:bg-cyan-950 dark:text-cyan-300 px-2 py-0.5 rounded font-mono">
              Variable Substituted
            </span>
          </div>

          <p className="text-slate-700 dark:text-slate-300">
            The customer contacted support regarding:
          </p>
          <div className="p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 text-slate-900 dark:text-slate-100 font-mono text-xs leading-relaxed">
            {formData.customerIssue ? (
              <span className="text-blue-600 dark:text-cyan-300 font-medium">{formData.customerIssue}</span>
            ) : (
              <span className="inline-block px-2 py-0.5 rounded bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 text-xs font-semibold animate-pulse">
                {'{Customer Issue}'}
              </span>
            )}
          </div>

          <div className="flex flex-wrap gap-2 pt-1 text-xs font-mono">
            <span className="px-2 py-1 rounded bg-blue-50 dark:bg-slate-800 text-blue-700 dark:text-blue-300 border border-blue-100 dark:border-slate-700">
              Name: <strong className="font-sans">{formData.customerName || '{Customer Name}'}</strong>
            </span>
            <span className="px-2 py-1 rounded bg-blue-50 dark:bg-slate-800 text-blue-700 dark:text-blue-300 border border-blue-100 dark:border-slate-700">
              Product: <strong className="font-sans">{formData.productName || '{Product Name}'}</strong>
            </span>
            <span className="px-2 py-1 rounded bg-blue-50 dark:bg-slate-800 text-blue-700 dark:text-blue-300 border border-blue-100 dark:border-slate-700">
              Order: <strong className="font-sans">{formData.orderNumber || '{Order Number}'}</strong>
            </span>
          </div>
        </div>

        {/* TASK */}
        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs font-bold font-mono tracking-wider text-purple-600 dark:text-purple-400 uppercase">
              [TASK]
            </span>
            <span className="text-[10px] bg-purple-50 text-purple-700 dark:bg-purple-950 dark:text-purple-300 px-2 py-0.5 rounded font-mono">
              Action
            </span>
          </div>
          <p className="text-slate-800 dark:text-slate-200 font-medium">
            Write a professional customer support reply addressing the issue directly.
          </p>
        </div>

        {/* FORMAT */}
        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold font-mono tracking-wider text-emerald-600 dark:text-emerald-400 uppercase">
              [FORMAT]
            </span>
            <span className="text-[10px] bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300 px-2 py-0.5 rounded font-mono">
              Output Schema
            </span>
          </div>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-slate-700 dark:text-slate-300 font-medium">
            <li className="flex items-center gap-2 bg-white dark:bg-slate-900 p-2 rounded-lg border border-slate-200/60 dark:border-slate-800">
              <span className="w-2 h-2 rounded-full bg-emerald-500" /> Greeting with customer name
            </li>
            <li className="flex items-center gap-2 bg-white dark:bg-slate-900 p-2 rounded-lg border border-slate-200/60 dark:border-slate-800">
              <span className="w-2 h-2 rounded-full bg-emerald-500" /> Acknowledgment of concern
            </li>
            <li className="flex items-center gap-2 bg-white dark:bg-slate-900 p-2 rounded-lg border border-slate-200/60 dark:border-slate-800">
              <span className="w-2 h-2 rounded-full bg-emerald-500" /> Solution / Action Plan
            </li>
            <li className="flex items-center gap-2 bg-white dark:bg-slate-900 p-2 rounded-lg border border-slate-200/60 dark:border-slate-800">
              <span className="w-2 h-2 rounded-full bg-emerald-500" /> Next Steps & Contact
            </li>
            <li className="flex items-center gap-2 sm:col-span-2 bg-white dark:bg-slate-900 p-2 rounded-lg border border-slate-200/60 dark:border-slate-800">
              <span className="w-2 h-2 rounded-full bg-emerald-500" /> Closing sign-off
            </li>
          </ul>
        </div>

        {/* CONSTRAINTS */}
        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950/60 border border-slate-200/80 dark:border-slate-800">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold font-mono tracking-wider text-amber-600 dark:text-amber-400 uppercase">
              [CONSTRAINTS]
            </span>
            <span className="text-[10px] bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300 px-2 py-0.5 rounded font-mono">
              Rules
            </span>
          </div>
          <div className="flex flex-wrap gap-2 text-xs">
            <span className="px-2.5 py-1 rounded-md bg-amber-100/70 dark:bg-amber-950/80 text-amber-900 dark:text-amber-200 font-semibold border border-amber-200 dark:border-amber-800">
              Tone: {formData.tone}
            </span>
            <span className="px-2.5 py-1 rounded-md bg-amber-100/70 dark:bg-amber-950/80 text-amber-900 dark:text-amber-200 font-semibold border border-amber-200 dark:border-amber-800">
              Language: {formData.language}
            </span>
            <span className="px-2.5 py-1 rounded-md bg-amber-100/70 dark:bg-amber-950/80 text-amber-900 dark:text-amber-200 font-semibold border border-amber-200 dark:border-amber-800">
              Length: {formData.replyLength}
            </span>
            <span className="px-2.5 py-1 rounded-md bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium">
              Max 200 words
            </span>
            <span className="px-2.5 py-1 rounded-md bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium">
              No unnecessary repetition
            </span>
          </div>
        </div>

      </div>
    </div>
  );
};
