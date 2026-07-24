import React, { useState } from 'react';
import { Terminal, Copy, Download, RefreshCw, Check, Sparkles, Send } from 'lucide-react';
import { PromptFormData } from '../types';
import { useToast } from './Toast';

interface GeneratedPromptCardProps {
  promptText: string;
  formData: PromptFormData;
  onGenerateAIResponse: () => void;
  onRegeneratePrompt: () => void;
  isGeneratingAI: boolean;
}

export const GeneratedPromptCard: React.FC<GeneratedPromptCardProps> = ({
  promptText,
  formData,
  onGenerateAIResponse,
  onRegeneratePrompt,
  isGeneratingAI,
}) => {
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(promptText);
    setCopied(true);
    showToast('Compiled prompt copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const filename = `prompt_${formData.customerName.replace(/\s+/g, '_') || 'custom'}_${formData.issueType.toLowerCase()}.txt`;
    const blob = new Blob([promptText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast(`Downloaded prompt file: ${filename}`);
  };

  return (
    <div className="bg-slate-900 text-slate-100 rounded-2xl border border-slate-800 shadow-xl overflow-hidden">
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 bg-slate-950 border-b border-slate-800">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-blue-600/20 text-blue-400 border border-blue-500/30 flex items-center justify-center font-bold">
            <Terminal className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              Generated Prompt
              <span className="px-2 py-0.5 text-[10px] font-mono font-bold bg-blue-500/20 text-cyan-300 border border-blue-500/30 rounded-full">
                READY TO RUN
              </span>
            </h4>
            <p className="text-[11px] text-slate-400">Variables injected • Ready for AI model submission</p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopy}
            id="copy-prompt-btn"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition border border-slate-700"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
            <span>{copied ? 'Copied' : 'Copy Prompt'}</span>
          </button>

          <button
            onClick={handleDownload}
            id="download-prompt-btn"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold transition border border-slate-700"
          >
            <Download className="w-3.5 h-3.5 text-slate-400" />
            <span className="hidden sm:inline">Download</span>
          </button>

          <button
            onClick={onRegeneratePrompt}
            id="regenerate-prompt-btn"
            title="Refresh Prompt"
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition border border-slate-700"
          >
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Code / Text Body */}
      <div className="p-5 font-mono text-xs text-slate-200 leading-relaxed overflow-x-auto whitespace-pre-wrap max-h-[350px] overflow-y-auto bg-slate-900/90 select-text">
        {promptText}
      </div>

      {/* Footer trigger to generate AI reply */}
      <div className="px-5 py-3.5 bg-slate-950 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="text-[11px] text-slate-400 flex items-center gap-2">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>Click below to generate the actual customer support response using Gemini 3.6</span>
        </div>

        <button
          onClick={onGenerateAIResponse}
          disabled={isGeneratingAI}
          id="run-ai-response-btn"
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 disabled:opacity-50 text-white text-xs font-bold shadow-md shadow-blue-500/20 flex items-center gap-2 transition hover:scale-[1.02] active:scale-[0.98]"
        >
          {isGeneratingAI ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin" />
              <span>Generating AI Response...</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span>Generate AI Response</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
};
