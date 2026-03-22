import React, { useState } from 'react';
import { Header } from './components/Header';
import { RiskAssessment } from './components/RiskAssessment';
import { Dashboard } from './components/Dashboard';
import { Education } from './components/Education';
import { ResourceMap } from './components/ResourceMap';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState('assess');

  const renderContent = () => {
    switch (activeTab) {
      case 'assess':
        return <RiskAssessment />;
      case 'dashboard':
        return <Dashboard />;
      case 'education':
        return <Education />;
      case 'map':
        return <ResourceMap />;
      default:
        return <RiskAssessment />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            {renderContent()}
          </motion.div>
        </AnimatePresence>
      </main>

      <footer className="px-6 py-12 mt-20 border-t border-slate-200">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-primary rounded-lg flex items-center justify-center text-white">
              <span className="font-bold">N</span>
            </div>
            <span className="text-lg font-serif font-semibold">NutriGuard AI</span>
          </div>
          
          <div className="flex gap-8 text-sm text-slate-500 font-medium">
            <a href="#" className="hover:text-brand-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-brand-primary transition-colors">Contact Support</a>
            <a href="#" className="hover:text-brand-primary transition-colors">Global Health Data</a>
          </div>

          <p className="text-xs font-mono text-slate-400 uppercase tracking-widest">
            © 2026 NutriGuard AI Interventions
          </p>
        </div>
      </footer>
    </div>
  );
}
