import React, { useState } from 'react';
import { Bot, Copy, Download, RefreshCw, Check, Sparkles, Languages, CheckCircle2 } from 'lucide-react';
import { PromptFormData } from '../types';
import { useToast } from './Toast';

interface AIResponseCardProps {
  aiResponse: string;
  formData: PromptFormData;
  onRegenerateAI: () => void;
  isLoading: boolean;
}

export const AIResponseCard: React.FC<AIResponseCardProps> = ({
  aiResponse,
  formData,
  onRegenerateAI,
  isLoading,
}) => {
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(aiResponse);
    setCopied(true);
    showToast('AI Support Response copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const filename = `AI_Response_${formData.customerName.replace(/\s+/g, '_') || 'Customer'}_${formData.issueType}.txt`;
    const blob = new Blob([aiResponse], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast(`Downloaded response: ${filename}`);
  };

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border-2 border-blue-500/30 dark:border-cyan-500/30 shadow-xl overflow-hidden relative">
      {/* Decorative Glow accent */}
      <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-blue-600 via-cyan-400 to-blue-500" />

      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 bg-slate-50/80 dark:bg-slate-950/80 border-b border-slate-200/80 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-500 text-white flex items-center justify-center font-bold shadow-md shadow-blue-500/20">
            <Bot className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">Generated AI Support Reply</h3>
              <span className="px-2 py-0.5 text-[10px] font-bold rounded-md bg-emerald-100 text-emerald-800 dark:bg-emerald-950/80 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3" />
                Ready to Send
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-2 mt-0.5">
              <span>Tone: <strong>{formData.tone}</strong></span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Languages className="w-3 h-3 text-blue-500" />
                {formData.language}
              </span>
            </p>
          </div>
        </div>

        {/* Header Action Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            id="copy-ai-response-btn"
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold transition shadow-md shadow-blue-500/20"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
            <span>{copied ? 'Copied Response' : 'Copy Response'}</span>
          </button>

          <button
            onClick={handleDownload}
            id="download-ai-response-btn"
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-semibold transition border border-slate-200 dark:border-slate-700"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Download</span>
          </button>

          <button
            onClick={onRegenerateAI}
            disabled={isLoading}
            id="regenerate-ai-response-btn"
            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition border border-slate-200 dark:border-slate-700 disabled:opacity-50"
            title="Regenerate Response"
          >
            <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* Response Content Box */}
      <div className="p-6">
        {isLoading ? (
          <div className="space-y-4 py-6 animate-pulse">
            <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded w-1/3" />
            <div className="space-y-2">
              <div className="h-3.5 bg-slate-200 dark:bg-slate-800 rounded w-full" />
              <div className="h-3.5 bg-slate-200 dark:bg-slate-800 rounded w-11/12" />
              <div className="h-3.5 bg-slate-200 dark:bg-slate-800 rounded w-4/5" />
            </div>
            <div className="h-3.5 bg-slate-200 dark:bg-slate-800 rounded w-1/2" />
          </div>
        ) : (
          <div className="prose dark:prose-invert max-w-none text-slate-800 dark:text-slate-100 text-sm leading-relaxed whitespace-pre-wrap font-sans selection:bg-blue-100 dark:selection:bg-blue-900/50 p-4 rounded-xl bg-slate-50/50 dark:bg-slate-950/40 border border-slate-200/60 dark:border-slate-800/80">
            {aiResponse}
          </div>
        )}
      </div>

      {/* Footer Info */}
      <div className="px-6 py-3 bg-slate-50 dark:bg-slate-950 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
        <div className="flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-blue-500" />
          <span>Professional CS reply generated based on role constraints</span>
        </div>
        <span className="font-mono text-[11px]">Word Count: ~{aiResponse.trim().split(/\s+/).filter(Boolean).length} words</span>
      </div>
    </div>
  );
};
