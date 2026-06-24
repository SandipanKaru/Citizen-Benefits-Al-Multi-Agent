import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, ChevronRight, Clock, Layers, Filter } from 'lucide-react';
import { GlassCard } from '../../components/ui/GlassCard';
import { MOCK_SCHEMES } from '../../services/apiService';

export const GovernmentSchemes: React.FC = () => {
  const navigate = useNavigate();
  const [compareMode, setCompareMode] = useState(false);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [search, setSearch] = useState('');

  const filtered = MOCK_SCHEMES.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.department.toLowerCase().includes(search.toLowerCase())
  );

  const toggleSelect = (id: string) => {
    setSelected(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight">Government Schemes Explorer</h2>
          <p className="text-xs text-slate-400">AI-matched welfare programs ranked by eligibility confidence</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setCompareMode(!compareMode)}
            className={`flex items-center gap-2 text-xs font-semibold px-4 py-2 rounded-xl border transition-all ${
              compareMode
                ? 'bg-primary text-white border-primary'
                : 'border-slate-200 dark:border-slate-800 hover:border-primary/50'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>{compareMode ? 'Exit Compare' : 'Compare Mode'}</span>
          </button>
        </div>
      </div>

      {/* Search */}
      <div className="flex items-center gap-3 border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 px-4 py-2.5 rounded-xl">
        <Filter className="w-4 h-4 text-slate-400" />
        <input
          type="text"
          className="flex-1 bg-transparent text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 outline-none"
          placeholder="Search by scheme name or department..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Scheme Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((scheme) => {
          const isSelected = selected.has(scheme.id);
          return (
            <GlassCard
              key={scheme.id}
              className={`border space-y-4 transition-all ${
                isSelected
                  ? 'border-primary ring-2 ring-primary/20'
                  : 'border-slate-200/50 dark:border-slate-800/50'
              }`}
            >
              {/* Header */}
              <div className="flex items-start justify-between">
                <div className="space-y-1 flex-1 min-w-0">
                  <h3 className="text-sm font-bold text-slate-800 dark:text-white leading-snug">
                    {scheme.name}
                  </h3>
                  <span className="text-[10px] text-slate-400 font-mono block">{scheme.department}</span>
                </div>
                <div className={`shrink-0 ml-3 px-2.5 py-1 rounded-full text-[10px] font-bold ${
                  scheme.estimatedApprovalChance === 'High'
                    ? 'bg-success/15 text-success'
                    : scheme.estimatedApprovalChance === 'Medium'
                    ? 'bg-warning/15 text-warning'
                    : 'bg-danger/15 text-danger'
                }`}>
                  {scheme.estimatedApprovalChance} Approval
                </div>
              </div>

              <p className="text-xs text-slate-400 leading-relaxed">{scheme.description}</p>

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 gap-3 pt-2 border-t border-slate-200 dark:border-slate-800">
                <div>
                  <span className="text-[9px] text-slate-400 uppercase tracking-wider block">Benefit Amount</span>
                  <span className="text-xs font-bold text-primary">{scheme.benefitAmount}</span>
                </div>
                <div>
                  <span className="text-[9px] text-slate-400 uppercase tracking-wider block">Eligibility Score</span>
                  <span className="text-xs font-bold">{scheme.eligibilityScore}/100</span>
                </div>
                <div>
                  <span className="text-[9px] text-slate-400 uppercase tracking-wider block">AI Confidence</span>
                  <span className="text-xs font-bold text-success">{scheme.aiConfidence}%</span>
                </div>
                <div>
                  <span className="text-[9px] text-slate-400 uppercase tracking-wider block">Deadline</span>
                  <span className="text-xs font-bold flex items-center gap-1">
                    <Clock className="w-3 h-3 text-warning" />
                    {scheme.deadline}
                  </span>
                </div>
              </div>

              {/* Required Docs */}
              <div>
                <span className="text-[9px] text-slate-400 uppercase tracking-wider block mb-1.5">Required Documents</span>
                <div className="flex flex-wrap gap-1">
                  {scheme.requiredDocuments.map(doc => (
                    <span key={doc} className="text-[9px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500 font-mono">
                      {doc}
                    </span>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                {compareMode && (
                  <button
                    onClick={() => toggleSelect(scheme.id)}
                    className={`flex-1 text-xs font-semibold py-2 rounded-xl border transition-all ${
                      isSelected
                        ? 'bg-primary text-white border-primary'
                        : 'border-slate-200 dark:border-slate-800 hover:border-primary/50'
                    }`}
                  >
                    {isSelected ? 'Selected' : 'Select'}
                  </button>
                )}
                <button
                  onClick={() => navigate('/explainable-ai')}
                  className="flex-1 flex items-center justify-center gap-1.5 text-xs font-semibold py-2 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-primary/50 transition-all"
                >
                  <ShieldCheck className="w-3.5 h-3.5 text-success" />
                  <span>Explain AI</span>
                </button>
                <button
                  onClick={() => navigate('/builder')}
                  className="flex-1 flex items-center justify-center gap-1.5 text-xs font-semibold py-2 rounded-xl bg-gradient-to-tr from-primary to-secondary text-white shadow-md"
                >
                  <span>Apply</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </div>
  );
};
