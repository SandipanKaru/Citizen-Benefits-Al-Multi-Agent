import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, Send } from 'lucide-react';
import { GlassCard } from '../../components/ui/GlassCard';
import { useToast } from '../../components/ui/Toast';

export const ForgotPassword: React.FC = () => {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);
  const toast = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast.error('Please enter your email address.');
      return;
    }
    setSent(true);
    toast.success('Simulation: Password reset email dispatched to ' + email);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-bg-light dark:bg-bg-dark px-4 py-12 relative overflow-hidden grid-bg">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="w-full max-w-md relative z-10 space-y-6">
        <div className="text-center space-y-2">
          <Link to="/" className="inline-flex items-center gap-2 mb-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white font-bold text-lg shadow-md">
              C
            </div>
            <span className="font-extrabold text-sm tracking-tight text-slate-900 dark:text-white">
              CitizenBenefits AI
            </span>
          </Link>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Reset Secret Key
          </h2>
          <p className="text-xs text-slate-400">
            Recover access to your multi-agent OS profile
          </p>
        </div>

        <GlassCard className="border border-slate-200/60 dark:border-slate-800/60">
          {!sent ? (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Registered Email Address
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
                    <Mail className="w-4 h-4" />
                  </span>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 text-sm focus:outline-none focus:border-primary transition-colors text-slate-800 dark:text-slate-100"
                    placeholder="citizen@domain.com"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full flex items-center justify-center gap-2 bg-gradient-to-tr from-primary to-secondary text-white text-sm font-semibold py-3 rounded-xl hover:brightness-110 shadow-lg shadow-primary/20 transition-all cursor-pointer"
              >
                <span>Dispatch Recovery Link</span>
                <Send className="w-4 h-4" />
              </button>
            </form>
          ) : (
            <div className="text-center space-y-4 py-4">
              <p className="text-sm text-slate-500 dark:text-slate-400">
                Check your inbox! We have dispatched instructions to **{email}**.
              </p>
              <button
                onClick={() => setSent(false)}
                className="text-xs text-primary font-semibold hover:underline"
              >
                Try a different email address
              </button>
            </div>
          )}
        </GlassCard>

        <div className="text-center">
          <Link to="/login" className="inline-flex items-center gap-2 text-xs text-slate-500 hover:text-primary transition-colors font-medium">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Sign In</span>
          </Link>
        </div>
      </div>
    </div>
  );
};
