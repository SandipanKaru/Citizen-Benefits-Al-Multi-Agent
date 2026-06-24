import React from 'react';
import { Link } from 'react-router-dom';
import { HelpCircle, ArrowLeft } from 'lucide-react';
import { GlassCard } from '../../components/ui/GlassCard';

export const NotFound: React.FC = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-bg-light dark:bg-bg-dark px-4 py-12 relative overflow-hidden grid-bg">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="w-full max-w-md relative z-10 text-center space-y-6">
        <GlassCard className="p-8 border border-slate-200/50 dark:border-slate-800/50 space-y-4">
          <HelpCircle className="w-12 h-12 text-warning mx-auto animate-bounce" />
          <h2 className="text-3xl font-extrabold tracking-tight">404 - Node Lost</h2>
          <p className="text-xs text-slate-400 leading-relaxed">
            The page or workspace segment you requested is not indexed in the Benefits OS. Check the spelling or navigate back to safety.
          </p>
          <div className="pt-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 bg-gradient-to-tr from-primary to-secondary text-white text-xs font-semibold px-4 py-2.5 rounded-lg shadow-md"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Safe Port</span>
            </Link>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};
