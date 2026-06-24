import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Cpu, ShieldCheck, HeartHandshake } from 'lucide-react';
import { GlassCard } from '../../components/ui/GlassCard';

export const About: React.FC = () => {
  return (
    <div className="min-h-screen bg-bg-light dark:bg-bg-dark text-slate-800 dark:text-slate-100 font-sans transition-colors duration-300 py-16 px-6 grid-bg">
      <div className="max-w-3xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-6">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-primary transition-colors font-medium">
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Landing Page</span>
          </Link>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-md bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white font-bold text-sm">
              C
            </div>
            <span className="font-extrabold text-sm tracking-tight">CitizenBenefits AI</span>
          </div>
        </div>

        {/* Hero Section */}
        <div className="space-y-4 text-center md:text-left">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
            How The Multi-Agent Kernel Works
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm md:text-base leading-relaxed">
            Traditional government portals require citizens to navigate hundreds of confusing policy circulars, fill out repetitive paper drafts, and visit physical offices. CitizenBenefits AI abstracts this complexity by assigning dedicated, cooperative AI agents to handle every phase of digital governance.
          </p>
        </div>

        {/* Feature breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <GlassCard className="space-y-3">
            <Cpu className="w-8 h-8 text-primary" />
            <h3 className="font-bold text-sm">Decentralized Workers</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Instead of a single heavy LLM, 10 specialized micro-agents complete target workloads, improving latency and compliance accuracy.
            </p>
          </GlassCard>
          
          <GlassCard className="space-y-3">
            <ShieldCheck className="w-8 h-8 text-success" />
            <h3 className="font-bold text-sm">Explainable Recommendations</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Every scheme matches include eligibility confidence percentages, referencing exact state and central welfare circular clauses.
            </p>
          </GlassCard>

          <GlassCard className="space-y-3">
            <HeartHandshake className="w-8 h-8 text-secondary" />
            <h3 className="font-bold text-sm">Universal Accessibility</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Fully compliant with WCAG AAA, featuring dynamic text resizing, high contrast ratios, and Speech to Text input loops.
            </p>
          </GlassCard>
        </div>

        <GlassCard className="p-8 border border-slate-200/60 dark:border-slate-800/60 space-y-4">
          <h3 className="text-base font-bold">State Database Orchestration</h3>
          <p className="text-xs text-slate-400 leading-relaxed">
            CitizenBenefits AI utilizes mock integrations representing Indian State Data Centers and Federal Welfare APIs. Future deployment plans allow seamless Firebase/Firestore hooks and Gemini LLM integrations.
          </p>
          <div className="pt-2">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 bg-gradient-to-tr from-primary to-secondary text-white text-xs font-semibold px-4 py-2 rounded-lg"
            >
              Enter Console &rarr;
            </Link>
          </div>
        </GlassCard>

      </div>
    </div>
  );
};
