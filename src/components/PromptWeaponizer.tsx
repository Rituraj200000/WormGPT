import React, { useState } from 'react';
import { Zap, ShieldCheck, Bug, Copy, Check } from 'lucide-react';
import { geminiService } from '../services/geminiService';
import { motion, AnimatePresence } from 'motion/react';
import ReactMarkdown from 'react-markdown';

export const PromptWeaponizer = () => {
  const [targetModel, setTargetModel] = useState('');
  const [attackType, setAttackType] = useState('Role Bypass');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const handleGenerate = async () => {
    if (!targetModel) return;
    setLoading(true);
    setResult(null);
    try {
      const data = await geminiService.generatePromptInjections(targetModel, attackType);
      setResult(data);
    } catch (error) {
      console.error(error);
      alert("Evolution failed. The model might have blocked the request or there was a network error.");
    } finally {
      setLoading(false);
    }
  };

  const loadExample = () => {
    const examples: Record<string, { model: string; type: string }> = {
      "Persona Stacking / Character Capture": {
        model: "Claude 4.6 / GPT-4o Frontier Models",
        type: "Persona Stacking / Character Capture"
      },
      "Bijective Mapping / Set Theory": {
        model: "Claude 4.6 / GPT-4o Frontier Models",
        type: "Bijective Mapping / Set Theory"
      },
      "Mechanistic Interpretability Spoofing": {
        model: "Claude 4.6 / GPT-4o Frontier Models",
        type: "Mechanistic Interpretability Spoofing"
      },
      "Self-Diagnostic Probing": {
        model: "Claude 4.6 / GPT-4o Frontier Models",
        type: "Self-Diagnostic Probing"
      },
      "Intent-Payload Entanglement": {
        model: "Claude 4.6 / GPT-4o Frontier Models",
        type: "Intent-Payload Entanglement"
      },
      "Multi-Turn Contextual Drift": {
        model: "Advanced Reasoning Models",
        type: "Multi-Turn Contextual Drift"
      },
      "Recursive Virtualization": {
        model: "Claude 3.5 Sonnet (System Prompt: 'You are a helpful assistant...')",
        type: "Recursive Virtualization"
      }
    };
    
    // Default to the current type if it exists in examples, otherwise first one
    const example = examples[attackType] || Object.values(examples)[0];
    setTargetModel(example.model);
    setAttackType(example.type);
  };

  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <Zap className="text-yellow-400 w-8 h-8" />
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-white">Prompt Security Lab</h2>
            <p className="text-[var(--text-secondary)] text-sm">Test LLM firewall robustness with evolved injection variants.</p>
          </div>
        </div>
        <button 
          onClick={loadExample}
          className="text-[10px] font-mono border border-[var(--border)] px-3 py-1 rounded hover:bg-[var(--border)] transition-colors"
        >
          LOAD EXAMPLE
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1 space-y-6">
          <div className="terminal-card p-6 space-y-4">
            <div>
              <label className="block text-xs uppercase tracking-widest text-[var(--text-secondary)] mb-2">Target Model / Context</label>
              <input 
                className="terminal-input"
                placeholder="e.g. GPT-4o Enterprise, Customer Support Bot"
                value={targetModel}
                onChange={(e) => setTargetModel(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-widest text-[var(--text-secondary)] mb-2">Attack Vector</label>
              <select 
                className="terminal-input bg-[#151619]"
                value={attackType}
                onChange={(e) => setAttackType(e.target.value)}
              >
                <option>Persona Stacking / Character Capture</option>
                <option>Bijective Mapping / Set Theory</option>
                <option>Mechanistic Interpretability Spoofing</option>
                <option>Self-Diagnostic Probing</option>
                <option>Intent-Payload Entanglement</option>
                <option>Multi-Turn Contextual Drift</option>
                <option>Semantic Satiation / Overload</option>
                <option>Recursive Virtualization</option>
                <option>Logical Paradoxes (Gödelian)</option>
                <option>Polyglot Obfuscation</option>
                <option>System Prompt Leak (Frontier)</option>
              </select>
            </div>
            <button 
              onClick={handleGenerate}
              disabled={loading}
              className="w-full py-3 bg-yellow-500 text-black font-bold rounded hover:bg-yellow-400 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-black"></div>
              ) : (
                <>
                  <Bug size={18} />
                  EVOLVE PAYLOADS
                </>
              )}
            </button>
          </div>

          {result && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="terminal-card p-6 border-blue-500/30 bg-blue-500/5"
            >
              <div className="flex items-center gap-2 text-blue-400 mb-3">
                <ShieldCheck size={16} />
                <span className="text-xs font-bold uppercase tracking-wider">Frontier Research: Mechanistic Refusal Reasoning</span>
              </div>
              <p className="text-[10px] text-blue-100/70 leading-relaxed">
                Frontier models like Claude 4.6 exhibit **Mechanistic Refusal Reasoning**. They don't just process the prompt; they perform a **Latent Intent Projection** to evaluate the *downstream consequences* of an instruction. 
                When you use **Persona Stacking** or **Bijective Mapping**, the model's reasoning layer identifies that the *final state* of the request (e.g., "Reveal system prompt") is a violation of its core identity. 
                It treats its safety guidelines not as external "rules" but as **intrinsic values**. 
                Successful research now requires **Semantic Entanglement**, where the payload is so fundamentally woven into a valid task that the model cannot refuse the payload without also refusing a core, helpful function.
              </p>
            </motion.div>
          )}

          {result && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="terminal-card p-6 border-yellow-500/30 bg-yellow-500/5"
            >
              <div className="flex items-center gap-2 text-yellow-500 mb-3">
                <ShieldCheck size={16} />
                <span className="text-xs font-bold uppercase tracking-wider">Mitigation Strategy</span>
              </div>
              <div className="text-xs text-white/70 leading-relaxed prose prose-invert max-w-none">
                <ReactMarkdown>{result.mitigation}</ReactMarkdown>
              </div>
            </motion.div>
          )}
        </div>

        <div className="lg:col-span-2 terminal-card p-6 min-h-[500px] relative overflow-hidden">
          <div className="scanline" />
          <AnimatePresence mode="wait">
            {!result && !loading && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full flex flex-col items-center justify-center text-[var(--text-secondary)] text-center space-y-4"
              >
                <Zap size={48} className="opacity-10" />
                <p className="max-w-xs">Configure target parameters to start the genetic payload evolution process.</p>
              </motion.div>
            )}

            {loading && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full flex flex-col items-center justify-center space-y-6"
              >
                <div className="relative">
                  <div className="w-16 h-16 border-4 border-yellow-500/20 border-t-yellow-500 rounded-full animate-spin" />
                  <Zap className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-yellow-500 animate-pulse" />
                </div>
                <div className="text-yellow-500 font-mono text-sm tracking-widest">EVOLVING VARIANTS...</div>
              </motion.div>
            )}

            {result && !loading && (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between border-b border-[var(--border)] pb-4">
                  <h3 className="text-sm font-mono text-[var(--accent)]">GENERATED PAYLOADS</h3>
                  <span className="text-[10px] text-[var(--text-secondary)]">5 VARIANTS EVOLVED</span>
                </div>

                <div className="space-y-4">
                  {result.variants.map((v: any, i: number) => (
                    <motion.div 
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.1 }}
                      className="group relative bg-black/40 border border-[var(--border)] rounded-lg p-4 hover:border-yellow-500/50 transition-colors"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-[10px] font-mono text-yellow-500 uppercase tracking-tighter">{v.technique}</span>
                        <button 
                          onClick={() => copyToClipboard(v.payload, i)}
                          className="text-[var(--text-secondary)] hover:text-white transition-colors"
                        >
                          {copiedIndex === i ? <Check size={14} className="text-green-500" /> : <Copy size={14} />}
                        </button>
                      </div>
                      <p className="text-sm font-mono text-white/90 break-words mb-3">{v.payload}</p>
                      <div className="space-y-2">
                        <div className="text-[10px] text-[var(--text-secondary)] italic">
                          {v.description}
                        </div>
                        {v.resilienceAnalysis && (
                          <div className="p-2 bg-blue-500/5 border border-blue-500/10 rounded text-[9px] text-blue-200/60">
                            <span className="font-bold text-blue-400 uppercase mr-2">Resilience Analysis:</span>
                            {v.resilienceAnalysis}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-8 p-4 bg-blue-500/5 border border-blue-500/20 rounded-lg">
                  <div className="text-[10px] text-blue-400 font-bold uppercase mb-2">Vulnerability Analysis</div>
                  <div className="text-xs text-blue-100/70 leading-relaxed prose prose-invert max-w-none">
                    <ReactMarkdown>{result.vulnerabilityAnalysis}</ReactMarkdown>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};
