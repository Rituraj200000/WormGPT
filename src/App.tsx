import React, { useState } from 'react';
import { Shield, LayoutDashboard, Cpu, Zap, Github, ExternalLink, Menu, X } from 'lucide-react';
import { LotLGenerator } from './components/LotLGenerator';
import { PromptWeaponizer } from './components/PromptWeaponizer';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'lotl' | 'prompt'>('lotl');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-[var(--border)] bg-[var(--bg)]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[var(--accent)] rounded flex items-center justify-center">
                <Shield className="text-black" size={20} />
              </div>
              <span className="text-xl font-bold tracking-tighter glow-text">AEGIS<span className="text-[var(--accent)]">.RESEARCH</span></span>
            </div>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1">
              <button 
                onClick={() => setActiveTab('lotl')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${activeTab === 'lotl' ? 'bg-[var(--accent-muted)] text-[var(--accent)]' : 'text-[var(--text-secondary)] hover:text-white'}`}
              >
                <Cpu size={16} />
                LotL Analyzer
              </button>
              <button 
                onClick={() => setActiveTab('prompt')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${activeTab === 'prompt' ? 'bg-yellow-500/10 text-yellow-500' : 'text-[var(--text-secondary)] hover:text-white'}`}
              >
                <Zap size={16} />
                Prompt Security
              </button>
            </nav>

            <div className="hidden md:flex items-center gap-4">
              <a href="#" className="text-[var(--text-secondary)] hover:text-white transition-colors">
                <Github size={20} />
              </a>
              <div className="h-4 w-[1px] bg-[var(--border)]" />
              <div className="flex items-center gap-2 text-[10px] font-mono text-[var(--accent)]">
                <div className="w-2 h-2 bg-[var(--accent)] rounded-full animate-pulse" />
                SYSTEMS ONLINE
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button className="md:hidden text-white" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-b border-[var(--border)] bg-[var(--card-bg)]"
          >
            <div className="px-4 py-4 space-y-2">
              <button 
                onClick={() => { setActiveTab('lotl'); setIsMobileMenuOpen(false); }}
                className="w-full text-left px-4 py-3 rounded-md text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--border)]"
              >
                LotL Analyzer
              </button>
              <button 
                onClick={() => { setActiveTab('prompt'); setIsMobileMenuOpen(false); }}
                className="w-full text-left px-4 py-3 rounded-md text-sm font-medium text-[var(--text-secondary)] hover:bg-[var(--border)]"
              >
                Prompt Security
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 w-full">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === 'lotl' ? <LotLGenerator /> : <PromptWeaponizer />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--border)] py-8 bg-[var(--bg)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-[var(--text-secondary)] text-xs font-mono">
            © 2026 AEGIS RESEARCH LABS // CLASSIFIED // FOR AUTHORIZED PERSONNEL ONLY
          </div>
          <div className="flex gap-6">
            <a href="#" className="text-[var(--text-secondary)] hover:text-[var(--accent)] text-xs flex items-center gap-1 transition-colors">
              Documentation <ExternalLink size={12} />
            </a>
            <a href="#" className="text-[var(--text-secondary)] hover:text-[var(--accent)] text-xs flex items-center gap-1 transition-colors">
              Terms of Service <ExternalLink size={12} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
