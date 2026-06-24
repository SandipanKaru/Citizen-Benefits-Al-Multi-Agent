import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { 
  ShieldCheck, CheckCircle, XCircle, AlertTriangle, BookOpen, 
  HelpCircle, Cpu, GitMerge, Clock, Activity, Info 
} from 'lucide-react';
import { GlassCard } from '../../components/ui/GlassCard';
import { MOCK_SCHEMES } from '../../services/apiService';

export const ExplainableAI: React.FC = () => {
  const location = useLocation();
  
  // Get active scheme based on navigation state or selection
  const [selectedSchemeId, setSelectedSchemeId] = useState<string>(() => {
    return location.state?.schemeId || localStorage.getItem('selected_scheme_id') || MOCK_SCHEMES[0].id;
  });

  const scheme = MOCK_SCHEMES.find(s => s.id === selectedSchemeId) || MOCK_SCHEMES[0];

  const handleSchemeChange = (id: string) => {
    setSelectedSchemeId(id);
    localStorage.setItem('selected_scheme_id', id);
  };

  // Mock Decision Steps
  const decisionSteps = [
    {
      agent: 'Translation Agent',
      desc: 'Query received and normalized. Formulated standard English semantic payload.',
      latency: '240ms',
      status: 'completed',
    },
    {
      agent: 'Knowledge Retrieval Agent',
      desc: 'Searched Federal Gazette database. Retrieved matching NSAP guidelines.',
      latency: '450ms',
      status: 'completed',
    },
    {
      agent: 'Document Intelligence Agent',
      desc: 'Scanned Aadhaar and PAN records. Confirmed name matching score is 99.4%.',
      latency: '310ms',
      status: 'completed',
    },
    {
      agent: 'Eligibility Agent',
      desc: 'Cross-referenced state residence constraints & category quotas.',
      latency: '180ms',
      status: 'completed',
    },
    {
      agent: 'Policy Intelligence Agent',
      desc: 'Validated yearly threshold rules and local municipal exclusions.',
      latency: '290ms',
      status: 'completed',
    },
  ];

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight">Explainable AI Center</h2>
          <p className="text-xs text-slate-400">Transparent neural path checks and policy constraints mapping for matching welfares</p>
        </div>

        {/* Scheme tabs */}
        <div className="flex gap-1.5 overflow-x-auto bg-slate-100 dark:bg-slate-900 p-1 rounded-xl border border-slate-200 dark:border-slate-800">
          {MOCK_SCHEMES.map((s) => (
            <button
              key={s.id}
              onClick={() => handleSchemeChange(s.id)}
              className={`text-[10px] font-bold px-3 py-1.5 rounded-lg whitespace-nowrap transition-all ${
                selectedSchemeId === s.id
                  ? 'bg-primary text-white shadow-md'
                  : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
              }`}
            >
              {s.id.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Main Stats Card */}
      <GlassCard className="border border-primary/20 bg-primary/5 dark:bg-primary/10 space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-2 flex-1">
            <div className="flex items-center gap-2">
              <span className="text-[10px] font-mono text-primary font-bold bg-primary/10 px-2 py-0.5 rounded">
                Active Audit
              </span>
              <span className="text-[10px] font-mono text-slate-400">
                {scheme.department}
              </span>
            </div>
            <h3 className="text-base md:text-lg font-bold">{scheme.name}</h3>
            <p className="text-xs text-slate-400 leading-relaxed max-w-3xl">
              {scheme.description}
            </p>
          </div>

          {/* Radial Confidence Indicator */}
          <div className="flex items-center gap-4 shrink-0 bg-white/40 dark:bg-slate-900/50 p-4 rounded-2xl border border-slate-200 dark:border-slate-800/80">
            <div className="relative w-16 h-16 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle cx="32" cy="32" r="28" className="stroke-slate-200 dark:stroke-slate-800" strokeWidth="6" fill="none" />
                <circle 
                  cx="32" 
                  cy="32" 
                  r="28" 
                  className="stroke-primary" 
                  strokeWidth="6" 
                  fill="none"
                  strokeDasharray={`${2 * Math.PI * 28}`}
                  strokeDashoffset={`${2 * Math.PI * 28 * (1 - scheme.aiConfidence / 100)}`}
                />
              </svg>
              <span className="absolute text-xs font-mono font-extrabold">{scheme.aiConfidence}%</span>
            </div>
            <div>
              <span className="text-[9px] text-slate-400 uppercase tracking-wider block">AI Confidence Score</span>
              <span className="text-xs font-bold text-success">Verified Match</span>
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Grid: Reasoning Graph & Factors Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Reasoning Graph Panel */}
        <GlassCard className="space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
            <GitMerge className="w-4 h-4 text-primary animate-pulse" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Cooperative Agent Logic Path</h3>
          </div>

          <div className="p-4 bg-slate-50 dark:bg-slate-900/40 rounded-2xl border border-slate-100 dark:border-slate-850 flex flex-col justify-center items-center relative overflow-hidden h-[320px]">
            {/* SVG Connecting Paths */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-0" xmlns="http://www.w3.org/2000/svg">
              <path d="M 60,160 Q 140,70 220,160 T 380,160" fill="none" className="stroke-slate-350 dark:stroke-slate-800" strokeWidth="2" strokeDasharray="5,5" />
              <path d="M 60,160 Q 140,250 220,160 T 380,160" fill="none" className="stroke-slate-350 dark:stroke-slate-800" strokeWidth="2" strokeDasharray="5,5" />
              <line x1="220" y1="160" x2="380" y2="160" className="stroke-primary/45" strokeWidth="2" />
            </svg>

            {/* Nodes */}
            <div className="relative z-10 w-full h-full flex flex-col justify-between p-4">
              <div className="flex justify-between items-center w-full">
                {/* Node 1 */}
                <div className="flex flex-col items-center gap-1.5 p-2 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl shadow-md w-28">
                  <Cpu className="w-4 h-4 text-primary" />
                  <span className="text-[9px] font-bold">Query Parse</span>
                  <span className="text-[7px] text-success uppercase">Active</span>
                </div>
                {/* Node 2 */}
                <div className="flex flex-col items-center gap-1.5 p-2 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl shadow-md w-28">
                  <BookOpen className="w-4 h-4 text-purple-500" />
                  <span className="text-[9px] font-bold">Policy Search</span>
                  <span className="text-[7px] text-success uppercase">Verified</span>
                </div>
              </div>

              <div className="flex justify-center items-center w-full my-auto">
                {/* Center Node */}
                <div className="flex flex-col items-center gap-1.5 p-3 bg-gradient-to-tr from-primary to-secondary text-white rounded-2xl shadow-xl w-32 animate-float">
                  <ShieldCheck className="w-5 h-5 animate-pulse" />
                  <span className="text-[10px] font-bold text-center">Eligibility Core</span>
                  <span className="text-[8px] opacity-80 font-mono">{scheme.eligibilityScore}/100 Match</span>
                </div>
              </div>

              <div className="flex justify-between items-center w-full">
                {/* Node 3 */}
                <div className="flex flex-col items-center gap-1.5 p-2 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl shadow-md w-28">
                  <Activity className="w-4 h-4 text-teal-500" />
                  <span className="text-[9px] font-bold">OCR Read check</span>
                  <span className="text-[7px] text-success uppercase">Complete</span>
                </div>
                {/* Node 4 */}
                <div className="flex flex-col items-center gap-1.5 p-2 bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-xl shadow-md w-28">
                  <Cpu className="w-4 h-4 text-amber-500" />
                  <span className="text-[9px] font-bold">App Builder</span>
                  <span className="text-[7px] text-slate-400 uppercase font-mono">Idle</span>
                </div>
              </div>
            </div>

            {/* Overlay hint */}
            <div className="absolute bottom-2 right-3 flex items-center gap-1 text-[8px] text-slate-400 font-mono">
              <Info className="w-3 h-3" /> Click nodes to check live variables in workspace
            </div>
          </div>
        </GlassCard>

        {/* Eligibility Factors */}
        <GlassCard className="space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
            <ShieldCheck className="w-4 h-4 text-success" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Eligibility Factor Analysis</h3>
          </div>
          <div className="space-y-3">
            {scheme.eligibilityFactors.map((factor, idx) => (
              <div key={idx} className="flex items-start gap-3 py-2.5 border-b border-slate-100 dark:border-slate-800/50 last:border-0">
                <div className="mt-0.5 shrink-0">
                  {factor.status === 'pass' && <CheckCircle className="w-4 h-4 text-success" />}
                  {factor.status === 'fail' && <XCircle className="w-4 h-4 text-danger" />}
                  {factor.status === 'warn' && <AlertTriangle className="w-4 h-4 text-warning" />}
                </div>
                <div className="flex-1 min-w-0">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300 block">{factor.factor}</span>
                  <span className="text-[9px] text-slate-400 font-mono">Weight Allocation: {factor.weight}</span>
                </div>
                <span className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded ${
                  factor.status === 'pass' ? 'bg-success/15 text-success' :
                  factor.status === 'fail' ? 'bg-danger/15 text-danger' :
                  'bg-warning/15 text-warning'
                }`}>
                  {factor.status.toUpperCase()}
                </span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Grid: Decision Timeline & References */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Timeline */}
        <GlassCard className="space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
            <Clock className="w-4 h-4 text-primary" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">AI Decision Trace timeline</h3>
          </div>
          <div className="relative pl-6 border-l border-slate-200 dark:border-slate-800 space-y-4 py-2">
            {decisionSteps.map((step, idx) => (
              <div key={idx} className="relative">
                <div className="absolute -left-[30px] top-1 w-2.5 h-2.5 rounded-full bg-primary border-2 border-white dark:border-slate-950" />
                <div className="space-y-0.5">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-slate-800 dark:text-white">{step.agent}</h4>
                    <span className="text-[8px] font-mono text-slate-400">{step.latency}</span>
                  </div>
                  <p className="text-[10px] text-slate-400 leading-relaxed">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* References */}
        <div className="space-y-6">
          <GlassCard className="space-y-4">
            <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
              <BookOpen className="w-4 h-4 text-primary" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Policy Gazette References</h3>
            </div>
            <div className="space-y-3">
              {scheme.policyReferences.map((ref, idx) => (
                <div key={idx} className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 flex gap-2.5 items-start">
                  <HelpCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <span className="text-[9px] text-slate-400 uppercase tracking-wider block">Official Citation</span>
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-200 leading-snug">{ref}</p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Visual matches overview card */}
          <GlassCard className="p-4 bg-gradient-to-tr from-primary/5 to-secondary/5 border border-primary/10 flex items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[10px] font-bold text-primary block">Welfare Recommendation Note</span>
              <p className="text-[10px] text-slate-400 leading-relaxed">
                The Eligibility Agent suggests proceeding with Application Builder. All primary document criteria match the state circular profiles.
              </p>
            </div>
            <button
              onClick={() => handleSchemeChange(scheme.id === 'ignops' ? 'wbscc' : 'ignops')}
              className="text-[9px] font-bold py-1.5 px-3 rounded-lg border border-slate-200 dark:border-slate-800 hover:border-primary/40 shrink-0"
            >
              Toggle Demo &rarr;
            </button>
          </GlassCard>
        </div>

      </div>
    </div>
  );
};
