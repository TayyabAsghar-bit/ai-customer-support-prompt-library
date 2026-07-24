import React, { useState } from 'react';
import { HistoryItem, PromptFormData } from '../types';
import { History, Search, Trash2, Copy, RotateCcw, Check, Calendar, User, Package, Bot, Sparkles, Filter } from 'lucide-react';
import { useToast } from './Toast';
import { motion, AnimatePresence } from 'motion/react';

interface PromptHistoryProps {
  history: HistoryItem[];
  onDeleteHistoryItem: (id: string) => void;
  onClearHistory: () => void;
  onReuseItem: (formData: PromptFormData) => void;
}

export const PromptHistory: React.FC<PromptHistoryProps> = ({
  history,
  onDeleteHistoryItem,
  onClearHistory,
  onReuseItem,
}) => {
  const { showToast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedIssueType, setSelectedIssueType] = useState('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [confirmClear, setConfirmClear] = useState(false);

  const filteredHistory = history.filter((item) => {
    const matchesIssue = selectedIssueType === 'All' || item.formData.issueType === selectedIssueType;
    const matchesSearch =
      item.formData.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.formData.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.formData.customerIssue.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.formData.issueType.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesIssue && matchesSearch;
  });

  const handleCopyPrompt = (promptText: string, id: string) => {
    navigator.clipboard.writeText(promptText);
    setCopiedId(`p-${id}`);
    showToast('Prompt copied from history!');
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleCopyResponse = (responseText: string, id: string) => {
    navigator.clipboard.writeText(responseText);
    setCopiedId(`r-${id}`);
    showToast('AI Support Response copied from history!');
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section className="space-y-8" id="history">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-cyan-300 text-xs font-bold">
          <History className="w-3.5 h-3.5" />
          <span>Local LocalStorage Audit Log</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Prompt Execution History
        </h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
          All compiled prompts and generated AI support responses are saved locally on your browser. Easily reuse, copy, or manage historical records.
        </p>
      </div>

      {/* Control Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-md">
        
        {/* Search Input */}
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search history by name or issue..."
            id="search-history-input"
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Issue Type Filter & Clear All */}
        <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
          <select
            value={selectedIssueType}
            onChange={(e) => setSelectedIssueType(e.target.value)}
            className="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="All">All Issue Types</option>
            <option value="Refund">Refund</option>
            <option value="Delivery Delay">Delivery Delay</option>
            <option value="Product Defect">Product Defect</option>
            <option value="Billing Issue">Billing Issue</option>
            <option value="Technical Support">Technical Support</option>
            <option value="General Inquiry">General Inquiry</option>
          </select>

          {history.length > 0 && (
            confirmClear ? (
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => {
                    onClearHistory();
                    setConfirmClear(false);
                    showToast('History cleared', 'info');
                  }}
                  className="px-3 py-1.5 rounded-xl bg-red-600 text-white text-xs font-bold hover:bg-red-700 transition"
                >
                  Confirm Clear
                </button>
                <button
                  onClick={() => setConfirmClear(false)}
                  className="px-2.5 py-1.5 rounded-xl bg-slate-200 dark:bg-slate-800 text-xs text-slate-700 dark:text-slate-300 font-semibold"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                onClick={() => setConfirmClear(true)}
                id="clear-all-history-btn"
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-red-50 dark:bg-red-950/50 hover:bg-red-100 text-red-600 dark:text-red-400 text-xs font-semibold border border-red-200 dark:border-red-900 transition"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Clear All</span>
              </button>
            )
          )}
        </div>

      </div>

      {/* History List */}
      <div className="space-y-4">
        <AnimatePresence>
          {filteredHistory.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-md p-5 sm:p-6 space-y-4 hover:border-blue-300 dark:hover:border-slate-700 transition"
            >
              {/* Item Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 dark:border-slate-800 pb-3">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="px-2.5 py-1 rounded-lg bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-cyan-300 font-bold">
                    {item.formData.issueType}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium flex items-center gap-1">
                    <User className="w-3 h-3 text-slate-400" />
                    {item.formData.customerName || 'Customer'}
                  </span>
                  <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-medium flex items-center gap-1">
                    <Package className="w-3 h-3 text-slate-400" />
                    {item.formData.productName || 'Product'}
                  </span>
                  <span className="text-slate-400 text-[11px] flex items-center gap-1 ml-auto sm:ml-2">
                    <Calendar className="w-3 h-3" />
                    {new Date(item.createdAt).toLocaleString()}
                  </span>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onReuseItem(item.formData)}
                    className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-50 dark:bg-blue-950/80 hover:bg-blue-100 text-blue-700 dark:text-cyan-300 text-xs font-bold border border-blue-200 dark:border-blue-800 transition"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reuse</span>
                  </button>

                  <button
                    onClick={() => onDeleteHistoryItem(item.id)}
                    className="p-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-red-100 hover:text-red-600 dark:hover:bg-red-950 text-slate-400 transition"
                    title="Delete record"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Grid with Prompt Preview & Response Preview */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
                
                {/* Prompt Preview Box */}
                <div className="p-3.5 rounded-xl bg-slate-900 text-slate-200 space-y-2 border border-slate-800">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-cyan-400 flex items-center gap-1 font-sans">
                      <Sparkles className="w-3 h-3" /> Compiled Prompt
                    </span>
                    <button
                      onClick={() => handleCopyPrompt(item.generatedPrompt, item.id)}
                      className="text-[10px] text-slate-400 hover:text-white flex items-center gap-1 font-sans"
                    >
                      {copiedId === `p-${item.id}` ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      <span>Copy</span>
                    </button>
                  </div>
                  <p className="line-clamp-4 leading-relaxed font-mono text-[11px] opacity-90">
                    {item.generatedPrompt}
                  </p>
                </div>

                {/* Response Preview Box */}
                <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 space-y-2 border border-slate-200/80 dark:border-slate-800">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold text-blue-600 dark:text-cyan-400 flex items-center gap-1 font-sans">
                      <Bot className="w-3.5 h-3.5" /> AI Response
                    </span>
                    <button
                      onClick={() => handleCopyResponse(item.aiResponse, item.id)}
                      className="text-[10px] text-slate-500 hover:text-slate-800 dark:hover:text-white flex items-center gap-1 font-sans"
                    >
                      {copiedId === `r-${item.id}` ? <Check className="w-3 h-3 text-emerald-500" /> : <Copy className="w-3 h-3" />}
                      <span>Copy</span>
                    </button>
                  </div>
                  <p className="line-clamp-4 leading-relaxed font-sans text-[11px] opacity-90">
                    {item.aiResponse}
                  </p>
                </div>

              </div>

            </motion.div>
          ))}
        </AnimatePresence>

        {filteredHistory.length === 0 && (
          <div className="text-center py-12 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
            <History className="w-10 h-10 text-slate-400 mx-auto mb-3" />
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">No prompt history found</h3>
            <p className="text-xs text-slate-500 mt-1">
              Generate a prompt using the generator above to see it logged here automatically.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
