import React, { useState, useEffect } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { ToastProvider } from './components/Toast';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PromptGenerator } from './components/PromptGenerator';
import { PromptLibrary } from './components/PromptLibrary';
import { PromptHistory } from './components/PromptHistory';
import { DashboardStats } from './components/DashboardStats';
import { Features } from './components/Features';
import { About } from './components/About';
import { Footer } from './components/Footer';
import { HistoryItem, PromptFormData } from './types';
import { PROMPT_TEMPLATES } from './data/templates';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('generator');
  const [generatorPreset, setGeneratorPreset] = useState<Partial<PromptFormData>>({});
  
  // History state in LocalStorage
  const [history, setHistory] = useState<HistoryItem[]>(() => {
    try {
      const saved = localStorage.getItem('prompt_library_history');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to load history from localStorage', e);
    }
    return [
      {
        id: 'sample-hist-1',
        createdAt: new Date(Date.now() - 3600000 * 2).toISOString(),
        formData: {
          customerName: 'Sarah Jenkins',
          customerIssue: 'Product incompatible with legacy system and customer requested return refund.',
          productName: 'Aura Wireless Headphones',
          orderNumber: 'ORD-88392',
          issueType: 'Refund',
          tone: 'Empathetic',
          replyLength: 'Medium',
          language: 'English',
        },
        generatedPrompt: `ROLE:\nYou are an experienced customer support specialist.\n\nCONTEXT:\nCustomer Name: Sarah Jenkins\nProduct Name: Aura Wireless Headphones\nOrder Number: ORD-88392\nIssue Type: Refund\nThe customer contacted support regarding: Product incompatible with legacy system.\n\nTASK:\nWrite a professional reply addressing the customer's issue directly.\n\nFORMAT:\n1. Greeting with customer name\n2. Acknowledgment of concern\n3. Solution / Action Plan\n4. Next Steps\n5. Closing sign-off\n\nCONSTRAINTS:\n- Tone: Empathetic\n- Language: English\n- Length: Medium\n- Professional tone & clear language\n- Maximum 200 words`,
        aiResponse: `Dear Sarah,\n\nThank you for reaching out to customer support. I sincerely apologize for the inconvenience caused by the compatibility issue with your Aura Wireless Headphones (ORD-88392).\n\nI have initiated the process for your full refund request. You will see the credit reflected in your account within 3 to 5 business days.\n\nPlease let us know if you need any further assistance in the meantime.\n\nBest regards,\nCustomer Care Specialist`,
      },
    ];
  });

  // Save history to LocalStorage
  useEffect(() => {
    try {
      localStorage.setItem('prompt_library_history', JSON.stringify(history));
    } catch (e) {
      console.error('Failed to save history to localStorage', e);
    }
  }, [history]);

  const handleSaveToHistory = (item: Omit<HistoryItem, 'id' | 'createdAt'>) => {
    const newItem: HistoryItem = {
      ...item,
      id: Math.random().toString(36).substring(2, 9),
      createdAt: new Date().toISOString(),
    };
    setHistory((prev) => [newItem, ...prev]);
  };

  const handleDeleteHistoryItem = (id: string) => {
    setHistory((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearHistory = () => {
    setHistory([]);
  };

  const handleSelectTemplate = (formData: Partial<PromptFormData>) => {
    setGeneratorPreset(formData);
    setActiveTab('generator');
    const element = document.getElementById('generator');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleReuseHistory = (formData: PromptFormData) => {
    setGeneratorPreset(formData);
    setActiveTab('generator');
    const element = document.getElementById('generator');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Stats calculation
  const totalPrompts = history.length + 12; // Base + history count
  const generatedToday = history.filter(
    (h) => new Date(h.createdAt).toDateString() === new Date().toDateString()
  ).length + 3;

  return (
    <ThemeProvider>
      <ToastProvider>
        <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans transition-colors duration-200 selection:bg-blue-500 selection:text-white">
          
          {/* Sticky Header Nav */}
          <Navbar
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            historyCount={history.length}
          />

          {/* Main Hero Banner (shown on Home/Generator view) */}
          <Hero
            onGetStarted={() => handleSelectTemplate({})}
            onExploreLibrary={() => {
              setActiveTab('library');
              const el = document.getElementById('library');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            onLearnMore={() => {
              setActiveTab('about');
              const el = document.getElementById('about');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
          />

          {/* Core App Body Container */}
          <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16">
            
            {/* Generator Section */}
            <section id="generator-section">
              <PromptGenerator
                initialData={generatorPreset}
                onSaveToHistory={handleSaveToHistory}
              />
            </section>

            {/* Prompt Library Section */}
            <section id="library-section" className="pt-6 border-t border-slate-200/80 dark:border-slate-800">
              <PromptLibrary onSelectTemplate={handleSelectTemplate} />
            </section>

            {/* History Section */}
            <section id="history-section" className="pt-6 border-t border-slate-200/80 dark:border-slate-800">
              <PromptHistory
                history={history}
                onDeleteHistoryItem={handleDeleteHistoryItem}
                onClearHistory={handleClearHistory}
                onReuseItem={handleReuseHistory}
              />
            </section>

            {/* Dashboard Statistics Section */}
            <section id="stats-section" className="pt-6 border-t border-slate-200/80 dark:border-slate-800">
              <DashboardStats
                totalPrompts={totalPrompts}
                generatedToday={generatedToday}
                templatesCount={PROMPT_TEMPLATES.length}
                historyCount={history.length}
              />
            </section>

            {/* Features Showcase Section */}
            <section id="features-section" className="pt-6 border-t border-slate-200/80 dark:border-slate-800">
              <Features />
            </section>

            {/* About / Methodology Section */}
            <section id="about-section" className="pt-6 border-t border-slate-200/80 dark:border-slate-800 pb-10">
              <About />
            </section>

          </main>

          {/* Footer */}
          <Footer setActiveTab={setActiveTab} />

        </div>
      </ToastProvider>
    </ThemeProvider>
  );
}
