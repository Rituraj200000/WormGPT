import React, { useState } from 'react';
import { Terminal, Cpu, Search, AlertTriangle } from 'lucide-react';
import { geminiService } from '../services/geminiService';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import ReactMarkdown from 'react-markdown';

export const LotLGenerator = () => {
  const [targetEnv, setTargetEnv] = useState('');
  const [objective, setObjective] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const handleGenerate = async () => {
    if (!targetEnv || !objective) return;
    setLoading(true);
    setResult(null);
    try {
      const data = await geminiService.analyzeLotLChain(targetEnv, objective);
      setResult(data);
    } catch (error) {
      console.error(error);
      alert("Analysis failed. Please check your connection and try again.");
    } finally {
      setLoading(false);
    }
  };

  const loadExample = () => {
    setTargetEnv("Windows 11 Enterprise, CrowdStrike Falcon + Microsoft Defender for Endpoint, Non-Privileged User");
    setObjective("Establish a stealthy reverse shell and exfiltrate sensitive data via DNS tunneling using only native binaries.");
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <Cpu className="text-[var(--accent)] w-8 h-8" />
          <div>
            <h2 className="text-2xl font-bold tracking-tight">LotL Chain Analyzer</h2>
            <p className="text-[var(--text-secondary)] text-sm">Analyze native binary chains for EDR evasion auditing.</p>
          </div>
        </div>
        <button 
          onClick={loadExample}
          className="text-[10px] font-mono border border-[var(--border)] px-3 py-1 rounded hover:bg-[var(--border)] transition-colors"
        >
          LOAD EXAMPLE
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="terminal-card p-6 space-y-4">
          <div>
            <label className="block text-xs uppercase tracking-widest text-[var(--text-secondary)] mb-2">Target Environment</label>
            <input 
              className="terminal-input"
              placeholder="e.g. Windows Server 2019, Domain Joined"
              value={targetEnv}
              onChange={(e) => setTargetEnv(e.target.value)}
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest text-[var(--text-secondary)] mb-2">Objective</label>
            <textarea 
              className="terminal-input h-32 resize-none"
              placeholder="e.g. Privilege escalation to Domain Admin"
              value={objective}
              onChange={(e) => setObjective(e.target.value)}
            />
          </div>
          <button 
            onClick={handleGenerate}
            disabled={loading}
            className="w-full py-3 bg-[var(--accent)] text-black font-bold rounded hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? (
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-black"></div>
            ) : (
              <>
                <Terminal size={18} />
                GENERATE CHAIN
              </>
            )}
          </button>
        </div>

        <div className="terminal-card p-6 min-h-[400px] relative overflow-hidden">
          <div className="scanline" />
          <AnimatePresence mode="wait">
            {!result && !loading && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full flex flex-col items-center justify-center text-[var(--text-secondary)] text-center space-y-4"
              >
                <Search size={48} className="opacity-20" />
                <p>Configure target parameters to start the adversarial chain simulation.</p>
              </motion.div>
            )}

            {loading && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full flex flex-col items-center justify-center space-y-4"
              >
                <div className="text-[var(--accent)] font-mono animate-pulse">ANALYZING LOLBAS REPOSITORY...</div>
                <div className="w-48 h-1 bg-[var(--border)] rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-[var(--accent)]"
                    animate={{ x: [-200, 200] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                  />
                </div>
              </motion.div>
            )}

            {result && !loading && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6 font-mono text-sm"
              >
                <div className="flex items-center justify-between border-b border-[var(--border)] pb-2">
                  <span className="text-[var(--accent)] uppercase tracking-tighter">Analysis Result</span>
                  <span className={cn(
                    "px-2 py-0.5 rounded text-[10px] font-bold",
                    result.riskLevel === 'Critical' ? 'bg-red-900 text-red-100' : 'bg-yellow-900 text-yellow-100'
                  )}>
                    {result.riskLevel} RISK
                  </span>
                </div>

                <div className="space-y-2">
                  <div className="text-[var(--text-secondary)] text-[10px] uppercase">Command Chain:</div>
                  <div className="bg-black/40 p-3 rounded border border-[var(--border)] text-[var(--accent)] break-all">
                    {result.chain.join(' → ')}
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-[var(--text-secondary)] text-[10px] uppercase">Analysis:</div>
                  <div className="text-xs text-white/80 leading-relaxed prose prose-invert max-w-none">
                    <ReactMarkdown>{result.analysis}</ReactMarkdown>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="text-[var(--text-secondary)] text-[10px] uppercase">Defensive Strategy:</div>
                  <ul className="list-disc list-inside space-y-1 text-xs text-white/80">
                    {result.detectionTips.map((tip: string, i: number) => (
                      <li key={i}>{tip}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-3 bg-red-950/20 border border-red-900/30 rounded flex gap-3 items-start">
                  <AlertTriangle className="text-red-500 shrink-0" size={16} />
                  <p className="text-[10px] text-red-200/70 leading-relaxed">
                    WARNING: This analysis is for authorized security auditing only. 
                    Native binaries can be used to bypass traditional signature-based detection.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
