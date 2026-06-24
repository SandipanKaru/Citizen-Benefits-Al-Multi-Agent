import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Mail, Phone, MapPin } from 'lucide-react';
import { GlassCard } from '../../components/ui/GlassCard';
import { useToast } from '../../components/ui/Toast';

export const Contact: React.FC = () => {
  const toast = useToast();

  const handleMessage = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Simulation: Support ticket submitted. Our system admin will email you.');
  };

  return (
    <div className="min-h-screen bg-bg-light dark:bg-bg-dark text-slate-800 dark:text-slate-100 font-sans transition-colors duration-300 py-16 px-6 grid-bg">
      <div className="max-w-3xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-6">
          <Link to="/" className="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-primary transition-colors font-medium">
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Landing Page</span>
          </Link>
          <span className="text-xs text-slate-400 font-mono">Support Hub</span>
        </div>

        <div className="space-y-2">
          <h2 className="text-3xl font-extrabold tracking-tight">Technical Support</h2>
          <p className="text-xs text-slate-400">Contact the digital governance admin team</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <GlassCard className="p-4 text-center space-y-2">
            <Mail className="w-6 h-6 text-primary mx-auto" />
            <h4 className="text-xs font-semibold">Email Us</h4>
            <p className="text-[10px] text-slate-400">support@citizenbenefits.ai</p>
          </GlassCard>
          
          <GlassCard className="p-4 text-center space-y-2">
            <Phone className="w-6 h-6 text-secondary mx-auto" />
            <h4 className="text-xs font-semibold">Call Center</h4>
            <p className="text-[10px] text-slate-400">1800-419-0901 (Toll Free)</p>
          </GlassCard>

          <GlassCard className="p-4 text-center space-y-2">
            <MapPin className="w-6 h-6 text-purple-500 mx-auto" />
            <h4 className="text-xs font-semibold">Data HQ</h4>
            <p className="text-[10px] text-slate-400">Salt Lake, Sector V, Kolkata</p>
          </GlassCard>
        </div>

        {/* Contact Form */}
        <GlassCard className="border border-slate-200/50 dark:border-slate-800/50 p-6">
          <form onSubmit={handleMessage} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-slate-400">Your Name</label>
                <input
                  type="text"
                  required
                  className="w-full border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 p-2.5 rounded-lg text-xs outline-none"
                  placeholder="Enter name"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-slate-400">Email Address</label>
                <input
                  type="email"
                  required
                  className="w-full border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 p-2.5 rounded-lg text-xs outline-none"
                  placeholder="name@domain.com"
                />
              </div>
            </div>
            
            <div className="space-y-1">
              <label className="text-[10px] font-semibold text-slate-400">Query Message</label>
              <textarea
                required
                rows={4}
                className="w-full border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 p-2.5 rounded-lg text-xs outline-none"
                placeholder="Detail your request or bug..."
              />
            </div>

            <button
              type="submit"
              className="bg-gradient-to-tr from-primary to-secondary text-white text-xs font-semibold px-4 py-2.5 rounded-lg hover:brightness-110 shadow-md"
            >
              Submit Ticket
            </button>
          </form>
        </GlassCard>

      </div>
    </div>
  );
};
