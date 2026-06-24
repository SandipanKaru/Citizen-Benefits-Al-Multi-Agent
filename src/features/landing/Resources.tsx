import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, BookOpen, Download, Search } from 'lucide-react';
import { GlassCard } from '../../components/ui/GlassCard';

export const Resources: React.FC = () => {
  const documents = [
    { title: 'National Social Assistance Policy Manual (2025)', category: 'Central Policy', size: '2.4 MB' },
    { title: 'West Bengal Higher Education Gazette (WBSCC rules)', category: 'State Policy', size: '1.8 MB' },
    { title: 'PMAY affordability brackets and subsidies guide', category: 'Central Housing', size: '3.1 MB' },
    { title: 'Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (AB PM-JAY) Hospital Empanelment list', category: 'State Health', size: '4.7 MB' },
  ];

  return (
    <div className="min-h-screen bg-bg-light dark:bg-bg-dark text-slate-800 dark:text-slate-100 font-sans transition-colors duration-300 py-16 px-6 grid-bg">
      <div className="max-w-3xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-6">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-primary transition-colors font-medium">
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Landing Page</span>
          </Link>
          <span className="text-xs text-slate-400 font-mono">Citizen Library</span>
        </div>

        <div className="space-y-2">
          <h2 className="text-3xl font-extrabold tracking-tight">Government Welfare Manuals</h2>
          <p className="text-xs text-slate-400">Download active scheme documents and digital circular archives</p>
        </div>

        {/* Mock Search Bar */}
        <div className="flex items-center gap-3 border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 px-4 py-2.5 rounded-xl">
          <Search className="w-4 h-4 text-slate-400" />
          <input
            type="text"
            className="flex-1 bg-transparent text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 outline-none"
            placeholder="Search resources..."
          />
        </div>

        {/* Resources list */}
        <div className="flex flex-col gap-4">
          {documents.map((doc, idx) => (
            <GlassCard key={idx} className="flex items-center justify-between p-4 border border-slate-200/50 dark:border-slate-800/50">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center">
                  <BookOpen className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                    {doc.title}
                  </h4>
                  <span className="text-[10px] text-slate-400">
                    Category: {doc.category} &bull; Size: {doc.size}
                  </span>
                </div>
              </div>
              <button className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-500 hover:text-primary transition-colors">
                <Download className="w-4 h-4" />
              </button>
            </GlassCard>
          ))}
        </div>

      </div>
    </div>
  );
};
