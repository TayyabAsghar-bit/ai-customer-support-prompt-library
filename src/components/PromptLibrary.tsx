import React, { useState } from 'react';
import { PROMPT_TEMPLATES } from '../data/templates';
import { PromptTemplate, PromptFormData } from '../types';
import { BookOpen, Search, ArrowRight, Copy, Check, Sparkles, Filter, Layers } from 'lucide-react';
import { useToast } from './Toast';
import { motion } from 'motion/react';

interface PromptLibraryProps {
  onSelectTemplate: (formData: Partial<PromptFormData>) => void;
}

export const PromptLibrary: React.FC<PromptLibraryProps> = ({ onSelectTemplate }) => {
  const { showToast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const categories = ['All', 'Refund', 'Delivery Delay', 'Product Defect', 'Technical Support', 'Billing Issue', 'General Inquiry'];

  const filteredTemplates = PROMPT_TEMPLATES.filter((tpl) => {
    const matchesCategory = selectedCategory === 'All' || tpl.category === selectedCategory;
    const matchesSearch =
      tpl.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tpl.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      tpl.category.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleCopyPrompt = (template: PromptTemplate, e: React.MouseEvent) => {
    e.stopPropagation();
    const promptString = `ROLE:\n${template.role}\n\nCONTEXT:\n${template.contextTemplate}\n\nTASK:\n${template.task}\n\nFORMAT:\n${template.format.join('\n')}\n\nCONSTRAINTS:\n${template.constraints.join('\n')}`;
    navigator.clipboard.writeText(promptString);
    setCopiedId(template.id);
    showToast(`Copied ${template.title} template to clipboard!`);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <section className="space-y-8" id="library">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-cyan-300 text-xs font-bold">
          <BookOpen className="w-3.5 h-3.5" />
          <span>Reusable Prompt Repository</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Customer Support Prompt Library
        </h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
          Battle-tested prompt engineering templates designed for customer support teams. Click "Use Template" to prefill the variable engine instantly.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-md">
        
        {/* Search Input */}
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search templates..."
            id="search-templates-input"
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto overflow-x-auto pb-1 md:pb-0">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTemplates.map((template) => (
          <motion.div
            key={template.id}
            whileHover={{ y: -4 }}
            className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-lg hover:shadow-xl transition-all duration-200 flex flex-col justify-between p-6 relative overflow-hidden group"
          >
            <div className="space-y-4">
              {/* Category & Badge Bar */}
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/80 text-blue-700 dark:text-cyan-300 text-xs font-bold border border-blue-100 dark:border-blue-800">
                  {template.category}
                </span>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                  {template.tag}
                </span>
              </div>

              {/* Title & Description */}
              <div>
                <h3 className="text-lg font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-cyan-400 transition">
                  {template.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                  {template.description}
                </p>
              </div>

              {/* Formula Preview Box */}
              <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200/60 dark:border-slate-800 font-mono text-[11px] text-slate-700 dark:text-slate-300 space-y-1">
                <div className="text-[10px] text-blue-600 dark:text-cyan-400 font-bold flex items-center gap-1">
                  <Layers className="w-3 h-3" />
                  <span>PREVIEW STRUCTURE</span>
                </div>
                <p className="truncate">ROLE: {template.role}</p>
                <p className="truncate text-slate-500">CONTEXT: {template.contextTemplate}</p>
              </div>

            </div>

            {/* Bottom Actions */}
            <div className="pt-5 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2">
              <button
                onClick={() => onSelectTemplate(template.defaultValues)}
                id={`use-template-${template.id}`}
                className="flex-1 py-2.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-500/20 flex items-center justify-center gap-1.5 transition"
              >
                <span>Use Template</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>

              <button
                onClick={(e) => handleCopyPrompt(template, e)}
                id={`copy-template-${template.id}`}
                className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition border border-slate-200 dark:border-slate-700"
                title="Copy Prompt Formula"
              >
                {copiedId === template.id ? (
                  <Check className="w-4 h-4 text-emerald-500" />
                ) : (
                  <Copy className="w-4 h-4" />
                )}
              </button>
            </div>

          </motion.div>
        ))}
      </div>

      {filteredTemplates.length === 0 && (
        <div className="text-center py-12 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
          <BookOpen className="w-10 h-10 text-slate-400 mx-auto mb-3" />
          <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">No prompt templates found</h3>
          <p className="text-xs text-slate-500 mt-1">Try clearing your search or selecting a different category.</p>
        </div>
      )}
    </section>
  );
};
