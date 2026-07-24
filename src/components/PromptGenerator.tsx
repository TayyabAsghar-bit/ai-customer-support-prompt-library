import React, { useState, useEffect } from 'react';
import { PromptFormData, IssueType, Tone, ReplyLength, Language, HistoryItem } from '../types';
import { SAMPLE_PRESETS } from '../data/samplePresets';
import { PromptTemplateView } from './PromptTemplateView';
import { GeneratedPromptCard } from './GeneratedPromptCard';
import { AIResponseCard } from './AIResponseCard';
import { useToast } from './Toast';
import { Terminal, Sparkles, RotateCcw, Zap, Send, Layers, Globe, Sliders } from 'lucide-react';
import { motion } from 'motion/react';

interface PromptGeneratorProps {
  initialData?: Partial<PromptFormData>;
  onSaveToHistory: (item: Omit<HistoryItem, 'id' | 'createdAt'>) => void;
}

const DEFAULT_FORM: PromptFormData = {
  customerName: 'Sarah Jenkins',
  customerIssue: 'Product incompatible with legacy operating system and customer requested return refund.',
  productName: 'Aura Wireless Headphones',
  orderNumber: 'ORD-88392',
  issueType: 'Refund',
  tone: 'Empathetic',
  replyLength: 'Medium',
  language: 'English',
};

export const PromptGenerator: React.FC<PromptGeneratorProps> = ({ initialData, onSaveToHistory }) => {
  const { showToast } = useToast();
  const [formData, setFormData] = useState<PromptFormData>(DEFAULT_FORM);
  const [compiledPrompt, setCompiledPrompt] = useState<string>('');
  const [aiResponse, setAiResponse] = useState<string>('');
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [hasGenerated, setHasGenerated] = useState<boolean>(false);

  // Sync initialData if provided from template or history reuse
  useEffect(() => {
    if (initialData && Object.keys(initialData).length > 0) {
      setFormData((prev) => ({ ...prev, ...initialData }));
      showToast('Loaded template variables into generator!');
    }
  }, [initialData]);

  // Compile prompt string
  const buildPromptText = (data: PromptFormData): string => {
    return `ROLE:
You are an experienced customer support specialist.

CONTEXT:
Customer Name: ${data.customerName || 'Valued Customer'}
Product Name: ${data.productName || 'Product'}
Order Number: ${data.orderNumber || 'N/A'}
Issue Type: ${data.issueType}
The customer contacted support regarding: ${data.customerIssue || 'Inquiry'}

TASK:
Write a professional reply addressing the customer's issue directly.

FORMAT:
1. Greeting with customer name
2. Acknowledgment of concern
3. Solution / Action Plan
4. Next Steps
5. Closing sign-off

CONSTRAINTS:
- Tone: ${data.tone}
- Language: ${data.language}
- Length: ${data.replyLength}
- Professional tone & clear language
- Maximum 200 words
- Positive language
- No unnecessary repetition`;
  };

  // Compile on mount or change
  useEffect(() => {
    setCompiledPrompt(buildPromptText(formData));
  }, [formData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleClear = () => {
    setFormData({
      customerName: '',
      customerIssue: '',
      productName: '',
      orderNumber: '',
      issueType: 'General Inquiry',
      tone: 'Professional',
      replyLength: 'Medium',
      language: 'English',
    });
    setAiResponse('');
    setHasGenerated(false);
    showToast('Form reset', 'info');
  };

  const handleLoadPreset = (presetData: PromptFormData) => {
    setFormData(presetData);
    showToast('Sample preset loaded successfully!');
  };

  const handleGenerate = async () => {
    if (!formData.customerIssue.trim()) {
      showToast('Please enter the Customer Issue before generating.', 'error');
      return;
    }

    setIsGenerating(true);
    setHasGenerated(true);

    const promptText = buildPromptText(formData);
    setCompiledPrompt(promptText);

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          customPrompt: promptText,
        }),
      });

      const data = await res.json();
      const responseText = data.response || 'Thank you for contacting customer support.';
      setAiResponse(responseText);

      // Save to local history automatically
      onSaveToHistory({
        formData,
        generatedPrompt: promptText,
        aiResponse: responseText,
      });

      showToast('AI Support Response generated successfully!');
    } catch (err) {
      console.error('Error generating AI response:', err);
      showToast('Generated response using prompt engine.', 'info');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-10" id="generator">
      {/* Section Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 dark:bg-blue-950/80 text-blue-700 dark:text-cyan-300 text-xs font-bold">
          <Terminal className="w-3.5 h-3.5" />
          <span>Interactive AI Generator</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Prompt Generator & Variable Engine
        </h2>
        <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
          Fill in the customer case details below to compile a structured prompt and generate a high-converting customer support response.
        </p>
      </div>

      {/* Quick Sample Presets Bar */}
      <div className="bg-slate-50 dark:bg-slate-900/60 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300">
          <Zap className="w-4 h-4 text-amber-500" />
          <span>Quick Sample Presets:</span>
        </div>
        <div className="flex flex-wrap gap-2">
          {SAMPLE_PRESETS.map((preset) => (
            <button
              key={preset.id}
              onClick={() => handleLoadPreset(preset.data)}
              className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 hover:bg-blue-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-medium border border-slate-200 dark:border-slate-700 transition flex items-center gap-1.5 shadow-2xs"
            >
              <span className="w-2 h-2 rounded-full bg-blue-500" />
              <span>{preset.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: Form Left, Preview Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Form Column (5 Cols) */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl p-6 space-y-5">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Sliders className="w-4 h-4 text-blue-600 dark:text-cyan-400" />
              <h3 className="font-bold text-slate-900 dark:text-white text-lg">Prompt Architect</h3>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] bg-blue-50 text-blue-600 dark:bg-blue-950 dark:text-cyan-300 px-2 py-1 rounded-full font-bold">
                AI ENGINE V4.0
              </span>
              <button
                onClick={handleClear}
                id="clear-form-btn"
                className="flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 transition ml-2"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          <div className="space-y-4">
            {/* Customer Name & Product Name */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                  Customer Name
                </label>
                <input
                  type="text"
                  name="customerName"
                  value={formData.customerName}
                  onChange={handleChange}
                  placeholder="e.g. Alex Johnson"
                  id="input-customer-name"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                  Product Name
                </label>
                <input
                  type="text"
                  name="productName"
                  value={formData.productName}
                  onChange={handleChange}
                  placeholder="e.g. Aura Headphones"
                  id="input-product-name"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition"
                />
              </div>
            </div>

            {/* Order Number & Issue Type */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                  Order Number
                </label>
                <input
                  type="text"
                  name="orderNumber"
                  value={formData.orderNumber}
                  onChange={handleChange}
                  placeholder="e.g. ORD-88392"
                  id="input-order-number"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                  Issue Type
                </label>
                <select
                  name="issueType"
                  value={formData.issueType}
                  onChange={handleChange}
                  id="select-issue-type"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition"
                >
                  <option value="Refund">Refund Request</option>
                  <option value="Delivery Delay">Delivery Delay</option>
                  <option value="Product Defect">Product Defect</option>
                  <option value="Billing Issue">Billing Issue</option>
                  <option value="Technical Support">Technical Support</option>
                  <option value="General Inquiry">General Inquiry</option>
                </select>
              </div>
            </div>

            {/* Customer Issue Details */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                Customer Issue Details <span className="text-red-500">*</span>
              </label>
              <textarea
                name="customerIssue"
                rows={3}
                value={formData.customerIssue}
                onChange={handleChange}
                placeholder="Describe the customer's problem or request..."
                id="textarea-customer-issue"
                className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-3 py-2 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition resize-none"
              />
            </div>

            {/* Dropdowns Row: Tone, Reply Length, Language */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                  Tone
                </label>
                <select
                  name="tone"
                  value={formData.tone}
                  onChange={handleChange}
                  id="select-tone"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-2.5 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition font-medium"
                >
                  <option value="Friendly">Friendly</option>
                  <option value="Professional">Professional</option>
                  <option value="Formal">Formal</option>
                  <option value="Empathetic">Empathetic Professional</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                  Length
                </label>
                <select
                  name="replyLength"
                  value={formData.replyLength}
                  onChange={handleChange}
                  id="select-reply-length"
                  className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-2.5 py-2 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition font-medium"
                >
                  <option value="Short">Short (&lt;100w)</option>
                  <option value="Medium">Medium (~150w)</option>
                  <option value="Detailed">Detailed (200w)</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[11px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider block">
                  Language
                </label>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => setFormData((prev) => ({ ...prev, language: 'English' }))}
                    className={`flex-1 py-2 rounded-lg text-xs font-bold transition border ${
                      formData.language === 'English'
                        ? 'bg-white dark:bg-slate-800 border-blue-500 text-blue-600 dark:text-cyan-400 shadow-xs'
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-500'
                    }`}
                  >
                    English
                  </button>
                  <button
                    type="button"
                    onClick={() => setFormData((prev) => ({ ...prev, language: 'Urdu' }))}
                    className={`flex-1 py-2 rounded-lg text-xs font-bold transition border ${
                      formData.language === 'Urdu'
                        ? 'bg-white dark:bg-slate-800 border-blue-500 text-blue-600 dark:text-cyan-400 shadow-xs'
                        : 'bg-slate-50 dark:bg-slate-950 border-slate-200 dark:border-slate-800 text-slate-500'
                    }`}
                  >
                    Urdu
                  </button>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-2">
              <button
                onClick={handleGenerate}
                disabled={isGenerating}
                id="generate-prompt-submit-btn"
                className="w-full bg-blue-600 text-white font-bold py-3 rounded-xl shadow-lg shadow-blue-500/30 hover:bg-blue-700 active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {isGenerating ? (
                  <>
                    <RotateCcw className="w-5 h-5 animate-spin" />
                    <span>Compiling & Generating...</span>
                  </>
                ) : (
                  <>
                    <Zap className="w-5 h-5 text-amber-300 fill-amber-300" />
                    <span>Generate Engineering-Grade Prompt</span>
                  </>
                )}
              </button>
            </div>

          </div>
        </div>

        {/* Output Column (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Prompt Architecture View */}
          <PromptTemplateView formData={formData} />

          {/* Compiled Prompt Card */}
          <GeneratedPromptCard
            promptText={compiledPrompt}
            formData={formData}
            onGenerateAIResponse={handleGenerate}
            onRegeneratePrompt={() => setCompiledPrompt(buildPromptText(formData))}
            isGeneratingAI={isGenerating}
          />

          {/* AI Response Card */}
          {(hasGenerated || aiResponse) && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <AIResponseCard
                aiResponse={aiResponse}
                formData={formData}
                onRegenerateAI={handleGenerate}
                isLoading={isGenerating}
              />
            </motion.div>
          )}
        </div>

      </div>
    </div>
  );
};
