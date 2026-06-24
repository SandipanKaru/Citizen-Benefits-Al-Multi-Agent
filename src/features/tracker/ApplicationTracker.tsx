/* eslint-disable react-hooks/set-state-in-effect */
import React, { useState, useEffect } from 'react';
import { CheckCircle, Clock, Loader, Circle, CalendarClock, HelpCircle } from 'lucide-react';
import { GlassCard } from '../../components/ui/GlassCard';
import { MOCK_SCHEMES } from '../../services/apiService';

export const ApplicationTracker: React.FC = () => {
  const [trackedSchemeId, setTrackedSchemeId] = useState<string>('ignops');
  const [trackerId, setTrackerId] = useState('#CB-482-901-WB');

  useEffect(() => {
    const savedSchemeId = localStorage.getItem('tracked_scheme_id');
    const savedTrackerId = localStorage.getItem('tracker_id');
    if (savedSchemeId) setTrackedSchemeId(savedSchemeId);
    if (savedTrackerId) setTrackerId(savedTrackerId);
  }, []);

  const scheme = MOCK_SCHEMES.find(s => s.id === trackedSchemeId) || MOCK_SCHEMES[0];

  // Tailored milestones based on scheme type
  const getMilestones = (schemeId: string) => {
    switch (schemeId) {
      case 'wbscc':
        return [
          { label: 'Application Submitted', date: '2026-06-20', status: 'completed' as const, desc: 'Education credit file pushed to Higher Education portal endpoint.' },
          { label: 'Document Verification', date: '2026-06-22', status: 'completed' as const, desc: 'Verified academic marks card transcript and co-borrower PAN.' },
          { label: 'Department Review', date: 'Estimated: 2026-06-25', status: 'active' as const, desc: 'Currently reviewed by District Higher Education Officer (DHEO).' },
          { label: 'Final Approval', date: 'Estimated: 2026-07-02', status: 'pending' as const, desc: 'State Education Board sign-off and interest subsidy mapping.' },
          { label: 'Benefit Released', date: 'Estimated: 2026-07-10', status: 'pending' as const, desc: 'Loan credit disbursement routed to linked Bank of India branch.' },
        ];
      case 'pmay':
        return [
          { label: 'Application Submitted', date: '2026-06-18', status: 'completed' as const, desc: 'Housing CLSS interest subsidy docket registered on Federal Awas API.' },
          { label: 'Document Verification', date: '2026-06-21', status: 'completed' as const, desc: 'Verified Non-Own Pucca House affidavit and land registry deed coordinates.' },
          { label: 'Department Review', date: 'Estimated: 2026-06-26', status: 'active' as const, desc: 'Under review by City Municipal Housing Commissioner.' },
          { label: 'Final Approval', date: 'Estimated: 2026-07-08', status: 'pending' as const, desc: 'Federal subsidy allocation pool confirmation check.' },
          { label: 'Benefit Released', date: 'Estimated: 2026-07-18', status: 'pending' as const, desc: 'Interest credit subsidy routed to housing loan account.' },
        ];
      case 'ab-pmjay':
        return [
          { label: 'Application Submitted', date: '2026-06-19', status: 'completed' as const, desc: 'Cashless medical registration package logged on Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (AB PM-JAY) server.' },
          { label: 'Document Verification', date: '2026-06-21', status: 'completed' as const, desc: 'Biometric Aadhaar linkage and Ration card validation complete.' },
          { label: 'Department Review', date: 'Estimated: 2026-06-24', status: 'active' as const, desc: 'Currently reviewed by District Chief Medical Officer (CMOH).' },
          { label: 'Final Approval', date: 'Estimated: 2026-06-29', status: 'pending' as const, desc: 'Approval signature and virtual smart health card token generation.' },
          { label: 'Benefit Released', date: 'Estimated: 2026-07-05', status: 'pending' as const, desc: 'Cashless card activated. Empowered limit of ₹5 Lakhs loaded.' },
        ];
      case 'ignops':
      default:
        return [
          { label: 'Application Submitted', date: '2026-06-15', status: 'completed' as const, desc: 'Pension package uploaded to WB Welfare API endpoint.' },
          { label: 'Document Verification', date: '2026-06-18', status: 'completed' as const, desc: 'Aadhaar and PAN cross-verified via DigiLocker integration.' },
          { label: 'Department Review', date: 'Estimated: 2026-06-24', status: 'active' as const, desc: 'Under review by Block Development Officer (BDO), Salt Lake.' },
          { label: 'Final Approval', date: 'Estimated: 2026-07-05', status: 'pending' as const, desc: 'District collector sign-off awaiting BDO clearance.' },
          { label: 'Benefit Released', date: 'Estimated: 2026-07-15', status: 'pending' as const, desc: 'DBT credited to linked bank account within 10 working days.' },
        ];
    }
  };

  const milestones = getMilestones(scheme.id);

  // Compute completion percent
  const completedCount = milestones.filter(m => m.status === 'completed').length;
  const progressPercent = Math.floor((completedCount / milestones.length) * 100);

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight">Application Tracker</h2>
          <p className="text-xs text-slate-400">Live milestones tracked and audited by the Tracking Agent</p>
        </div>
        
        {/* Toggle simulation tabs */}
        <div className="flex gap-1.5 overflow-x-auto bg-slate-100 dark:bg-slate-900 p-1 rounded-xl border border-slate-200 dark:border-slate-800">
          {MOCK_SCHEMES.map((s) => (
            <button
              key={s.id}
              onClick={() => {
                setTrackedSchemeId(s.id);
                setTrackerId(`#CB-${Math.floor(100 + Math.random() * 900)}-${Math.floor(100 + Math.random() * 900)}-WB`);
              }}
              className={`text-[9px] font-bold px-2 py-1.5 rounded-lg whitespace-nowrap transition-all ${
                trackedSchemeId === s.id
                  ? 'bg-primary text-white shadow-md'
                  : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'
              }`}
            >
              {s.id.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Tracker Header */}
      <GlassCard className="flex flex-col sm:flex-row sm:items-center justify-between border border-primary/20 bg-primary/5 dark:bg-primary/10 gap-6">
        <div className="space-y-1">
          <span className="text-[9px] font-mono text-primary font-bold uppercase tracking-wider block">Active Tracking Node</span>
          <h3 className="text-sm font-bold">{scheme.name}</h3>
          <span className="text-[10px] font-mono text-slate-450 block">Tracker ID Token: {trackerId}</span>
        </div>
        <div className="flex flex-col sm:items-end gap-1 shrink-0">
          <span className="text-[9px] text-slate-400 font-mono">Estimated Release:</span>
          <div className="flex items-center gap-1.5 text-xs text-primary font-semibold">
            <CalendarClock className="w-4 h-4 text-secondary" />
            <span>{milestones[milestones.length - 1].date.replace('Estimated: ', '')}</span>
          </div>
        </div>
      </GlassCard>

      {/* Progress bar visual indicator */}
      <GlassCard className="space-y-2 border border-slate-200/50 dark:border-slate-800/50">
        <div className="flex justify-between text-xs font-semibold">
          <span className="text-slate-400">Application Progress Matrix</span>
          <span className="text-primary">{progressPercent}% Completed</span>
        </div>
        <div className="w-full bg-slate-100 dark:bg-slate-900 h-2.5 rounded-full overflow-hidden">
          <div className="h-full bg-gradient-to-r from-primary to-secondary rounded-full transition-all duration-500" style={{ width: `${progressPercent}%` }} />
        </div>
      </GlassCard>

      {/* Timeline Milestones */}
      <div className="relative pl-8">
        {/* Vertical line indicator */}
        <div className="absolute left-[14px] top-2 bottom-2 w-[2px] bg-slate-200 dark:bg-slate-855 z-0" />

        <div className="space-y-4">
          {milestones.map((m, idx) => (
            <div key={idx} className="relative pb-2 last:pb-0 z-10">
              {/* Dot Icon */}
              <div className={`absolute -left-[23px] top-1 w-5.5 h-5.5 rounded-full flex items-center justify-center border-2 ${
                m.status === 'completed'
                  ? 'bg-success border-success text-white'
                  : m.status === 'active'
                  ? 'bg-primary border-primary text-white animate-pulse'
                  : 'bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-800 text-slate-400'
              }`}>
                {m.status === 'completed' && <CheckCircle className="w-3.5 h-3.5" />}
                {m.status === 'active' && <Loader className="w-3.5 h-3.5 animate-spin" />}
                {m.status === 'pending' && <Circle className="w-3 h-3" />}
              </div>

              <GlassCard className={`ml-4 p-4 border ${
                m.status === 'active'
                  ? 'border-primary/30 bg-primary/[0.02] dark:bg-primary/5 shadow-lg shadow-primary/5'
                  : 'border-slate-200/50 dark:border-slate-850'
              }`} hoverGlow={m.status === 'active'}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 mb-1.5">
                  <h4 className="text-xs font-bold text-slate-800 dark:text-white flex items-center gap-1.5">
                    {m.label} 
                    {m.status === 'active' && (
                      <span className="text-[8px] px-1.5 py-0.5 rounded-full bg-primary/10 text-primary uppercase font-bold animate-pulse">
                        In Progress
                      </span>
                    )}
                  </h4>
                  <span className="text-[9px] font-mono text-slate-400 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {m.date}
                  </span>
                </div>
                <p className="text-[10px] text-slate-400 leading-relaxed">{m.desc}</p>
              </GlassCard>
            </div>
          ))}
        </div>
      </div>

      {/* Helpful audit footer */}
      <GlassCard className="p-4 bg-slate-50 dark:bg-slate-900/60 border border-slate-250 dark:border-slate-800 flex gap-2.5 items-start">
        <HelpCircle className="w-4.5 h-4.5 text-primary shrink-0 mt-0.5" />
        <div className="space-y-1 text-[10px] leading-relaxed">
          <span className="font-bold text-slate-700 dark:text-slate-200 block">About DBT (Direct Benefit Transfer) Disbursements</span>
          <p className="text-slate-400">
            Once the tracker reaches "Benefit Released", funds are directly credited via Aadhaar Payments Bridge System (APBS) to your bank account linked in the Citizen Profile page. No physical cheques are issued.
          </p>
        </div>
      </GlassCard>
      
    </div>
  );
};
