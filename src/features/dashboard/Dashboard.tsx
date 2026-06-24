import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ChevronRight, Cpu, Activity, ShieldCheck, HeartHandshake, Layers
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useAgents } from '../../contexts/AgentContext';
import { GlassCard } from '../../components/ui/GlassCard';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { systemMetrics, agents } = useAgents();

  const appStats = [
    { label: 'Form Drafts', value: '2 Active', color: 'text-primary' },
    { label: 'Under Review', value: '1 Pending', color: 'text-warning' },
    { label: 'Completed Schemes', value: '1 Released', color: 'text-success' },
    { label: 'Overall Match Score', value: '92%', color: 'text-secondary' },
  ];

  const schemePopularity = [
    { name: 'Old Age Pension (IGNOAPS)', usage: 78, color: 'bg-primary' },
    { name: 'Student Credit Card (WBSCC)', usage: 62, color: 'bg-secondary' },
    { name: 'Housing Subsidy (PMAY)', usage: 45, color: 'bg-purple-500' },
    { name: 'Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (AB PM-JAY) Health Insurance', usage: 89, color: 'bg-emerald-500' },
  ];

  const agentStats = Object.values(agents).map(a => ({
    name: a.name,
    health: a.health,
    confidence: a.confidenceScore,
  })).slice(0, 4);

  return (
    <div className="space-y-6">

      {/* Welcome Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight">Citizen Dashboard</h2>
          <p className="text-xs text-slate-400">
            AI-orchestrated welfares operating cockpit for {user?.fullName}
          </p>
        </div>
        <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 text-xs font-semibold">
          <Activity className="w-4 h-4 text-success animate-pulse" />
          <span>System Status: Healthy &bull; Latency: {systemMetrics.latency}ms</span>
        </div>
      </div>

      {/* Grid Layout: Snapshot + Executive Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* LEFT COLUMN: CITIZEN SNAPSHOT PANEL */}
        <div className="lg:col-span-1 space-y-6">
          <GlassCard className="border border-primary/20 bg-primary/5 dark:bg-primary/10 space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center font-bold text-primary">
                {user?.fullName.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <h3 className="text-sm font-bold">{user?.fullName}</h3>
                <span className="text-[10px] text-slate-400 font-mono">Profile ID: CB-9081-WB</span>
              </div>
            </div>

            <div className="border-t border-slate-200 dark:border-slate-800 pt-4 space-y-3 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Income Status:</span>
                <span className="font-semibold">₹{user?.income.toLocaleString()} / year</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Education:</span>
                <span className="font-semibold">{user?.education}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Dependents:</span>
                <span className="font-semibold">{user?.dependents}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">State / Region:</span>
                <span className="font-semibold">{user?.state}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Security Risk:</span>
                <span className="text-success font-semibold flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5" /> Low Risk
                </span>
              </div>
            </div>

            <div className="border-t border-slate-200 dark:border-slate-800 pt-4 space-y-2">
              <h4 className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
                Identity Documents Linkage
              </h4>
              <div className="flex gap-2 flex-wrap">
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${user?.verifiedAadhaar ? 'bg-success/15 text-success' : 'bg-danger/15 text-danger'}`}>
                  Aadhaar Linked
                </span>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${user?.verifiedPAN ? 'bg-success/15 text-success' : 'bg-danger/15 text-danger'}`}>
                  PAN Verified
                </span>
                <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${user?.verifiedIncomeCert ? 'bg-success/15 text-success' : 'bg-danger/15 text-danger'}`}>
                  Income Cert
                </span>
              </div>
            </div>

            <button
              onClick={() => navigate('/profile')}
              className="w-full text-center text-xs font-semibold py-2 rounded-xl bg-primary text-white hover:brightness-110 shadow-md transition-all"
            >
              Update Citizen Profile Settings
            </button>
          </GlassCard>

          {/* Quick AI Advice Box */}
          <GlassCard className="p-4 space-y-3">
            <h4 className="text-xs font-bold flex items-center gap-1.5 text-primary">
              <Cpu className="w-4 h-4 animate-spin-slow" />
              <span>Orchestrator Advisory note</span>
            </h4>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              "We verified old age criteria in your state. Upload your latest income certificate to confirm Eligibility Agent qualification checks for IGNOAPS pension."
            </p>
            <button
              onClick={() => navigate('/workspace')}
              className="text-[10px] font-bold text-primary hover:underline"
            >
              Launch Assist Session &rarr;
            </button>
          </GlassCard>
        </div>

        {/* RIGHT COLUMN: EXECUTIVE INSIGHTS DASHBOARD */}
        <div className="lg:col-span-2 space-y-6">

          {/* Executive Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {appStats.map((stat, i) => (
              <GlassCard key={i} className="p-4 flex flex-col justify-between h-24">
                <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">{stat.label}</span>
                <span className={`text-xl font-extrabold ${stat.color}`}>{stat.value}</span>
              </GlassCard>
            ))}
          </div>

          {/* Core Analytics: Scheme popularity + Agent Health */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            {/* Scheme popularity graph */}
            <GlassCard className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                <h3 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Scheme Popularity Indexes</h3>
                <Layers className="w-4 h-4 text-slate-400" />
              </div>
              <div className="space-y-3">
                {schemePopularity.map((scheme) => (
                  <div key={scheme.name} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="font-semibold text-slate-700 dark:text-slate-300 truncate max-w-[80%]">
                        {scheme.name}
                      </span>
                      <span className="font-mono text-slate-400">{scheme.usage}%</span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-900 h-2 rounded-full overflow-hidden">
                      <div className={`h-full ${scheme.color} rounded-full`} style={{ width: `${scheme.usage}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* Agent Accuracy Scoreboard */}
            <GlassCard className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-2">
                <h3 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Agent Accuracy Matrix</h3>
                <ShieldCheck className="w-4 h-4 text-success animate-pulse" />
              </div>
              <div className="space-y-3">
                {agentStats.map((agent) => (
                  <div key={agent.name} className="flex items-center justify-between text-xs py-1">
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${agent.health === 'healthy' ? 'bg-success' : 'bg-warning'}`} />
                      <span className="font-semibold text-slate-700 dark:text-slate-300">{agent.name}</span>
                    </div>
                    <span className="font-mono font-bold text-success">
                      {agent.confidence}% Accuracy
                    </span>
                  </div>
                ))}
              </div>
            </GlassCard>

          </div>

          {/* Quick link actions */}
          <GlassCard className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-primary/10 rounded-xl flex items-center justify-center">
                <HeartHandshake className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h4 className="text-xs font-bold">Compare active schemes details</h4>
                <p className="text-[10px] text-slate-400">View qualifying criteria in West Bengal</p>
              </div>
            </div>
            <button
              onClick={() => navigate('/schemes')}
              className="p-1.5 bg-slate-100 dark:bg-slate-900 rounded-lg text-slate-400 hover:text-slate-200 transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </GlassCard>

        </div>

      </div>

    </div>
  );
};
