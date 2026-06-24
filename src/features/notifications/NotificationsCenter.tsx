import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Bell, CheckCircle, Clock, ChevronRight, 
  Cpu, FileText, ShieldAlert, Check, Eye 
} from 'lucide-react';
import { GlassCard } from '../../components/ui/GlassCard';
import { useToast } from '../../components/ui/Toast';

interface NotificationAlert {
  id: string;
  type: 'deadline' | 'missing' | 'policy' | 'scheme' | 'approval' | 'fraud';
  title: string;
  desc: string;
  time: string;
  link: string;
  urgent: boolean;
  read: boolean;
}

export const NotificationsCenter: React.FC = () => {
  const navigate = useNavigate();
  const toast = useToast();
  const [filter, setFilter] = useState<'all' | 'urgent' | 'info' | 'policy'>('all');

  const [alerts, setAlerts] = useState<NotificationAlert[]>([
    { id: 'n-1', type: 'deadline', title: 'PMAY-U Application Deadline Approaching', desc: 'The Pradhan Mantri Awas Yojana Urban submission window closes on Sept 30, 2026. Complete your application now.', time: '2h ago', link: '/builder', urgent: true, read: false },
    { id: 'n-2', type: 'missing', title: 'Income Certificate Required', desc: 'Upload a BDO-verified Income Certificate to unlock full eligibility for IGNOAPS Pension. Current match: 88% → potential 95%.', time: '5h ago', link: '/documents', urgent: true, read: false },
    { id: 'n-3', type: 'policy', title: 'New Circular: Enhanced OBC Scholarship Quotas', desc: 'Ministry of Education issued Circular 210/D expanding scholarship coverage for OBC sub-categories in 12 states.', time: '1d ago', link: '/knowledge', urgent: false, read: false },
    { id: 'n-4', type: 'scheme', title: '2 New Matching Schemes Detected', desc: 'Based on your updated profile, the Eligibility Agent found matches for Mukhyamantri Kanya Suraksha Yojana and National Food Security Card.', time: '1d ago', link: '/schemes', urgent: false, read: true },
    { id: 'n-5', type: 'approval', title: 'Student Credit Card: Verification Complete', desc: 'Your WBSCC application passed document verification. Now under department review by District Education Officer.', time: '2d ago', link: '/tracker', urgent: false, read: false },
    { id: 'n-6', type: 'fraud', title: 'Fraud Alert: Suspicious SMS Flagged', desc: 'The Fraud Detection Agent intercepted a message claiming "PM Kisan lottery winner". Verified as SCAM with 98% confidence.', time: '3d ago', link: '/fraud', urgent: true, read: false },
  ]);

  const getIcon = (type: string) => {
    switch (type) {
      case 'deadline': return <Clock className="w-4.5 h-4.5 text-warning" />;
      case 'missing': return <FileText className="w-4.5 h-4.5 text-danger" />;
      case 'policy': return <Cpu className="w-4.5 h-4.5 text-primary" />;
      case 'scheme': return <CheckCircle className="w-4.5 h-4.5 text-success" />;
      case 'approval': return <CheckCircle className="w-4.5 h-4.5 text-secondary" />;
      case 'fraud': return <ShieldAlert className="w-4.5 h-4.5 text-danger animate-pulse" />;
      default: return <Bell className="w-4.5 h-4.5 text-slate-400" />;
    }
  };

  const handleMarkAsRead = (id: string) => {
    setAlerts(prev => prev.map(a => a.id === id ? { ...a, read: true } : a));
    toast.info('Notification marked as read.');
  };

  const handleMarkAllAsRead = () => {
    setAlerts(prev => prev.map(a => ({ ...a, read: true })));
    toast.success('All notifications marked as read.');
  };

  const handleAction = (alert: NotificationAlert) => {
    // Mark as read and navigate
    setAlerts(prev => prev.map(a => a.id === alert.id ? { ...a, read: true } : a));
    navigate(alert.link);
  };

  const unreadCount = alerts.filter(a => !a.read).length;

  const filteredAlerts = alerts.filter(a => {
    if (filter === 'urgent') return a.urgent;
    if (filter === 'policy') return a.type === 'policy';
    if (filter === 'info') return !a.urgent && a.type !== 'policy';
    return true;
  });

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight">AI Smart Notification Center</h2>
          <p className="text-xs text-slate-400">Proactive alerts for document renewals, deadlines, matches, and fraud sweeps</p>
        </div>

        {unreadCount > 0 && (
          <button
            onClick={handleMarkAllAsRead}
            className="flex items-center gap-1 bg-primary/10 text-primary text-xs font-semibold px-3 py-1.5 rounded-xl hover:bg-primary/20 transition-all cursor-pointer"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Mark all as read</span>
          </button>
        )}
      </div>

      {/* Grid: Filters and List */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Left Side: Priority Filters */}
        <div className="lg:col-span-1 space-y-4">
          <GlassCard className="p-4 space-y-3">
            <h3 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-200 dark:border-slate-800 pb-2">
              Priority Filters
            </h3>
            
            <div className="flex flex-col gap-1">
              {[
                { id: 'all' as const, label: 'All Notifications', count: alerts.length },
                { id: 'urgent' as const, label: 'Urgent Alerts', count: alerts.filter(a => a.urgent).length },
                { id: 'info' as const, label: 'General Updates', count: alerts.filter(a => !a.urgent && a.type !== 'policy').length },
                { id: 'policy' as const, label: 'Policy Changes', count: alerts.filter(a => a.type === 'policy').length },
              ].map((btn) => (
                <button
                  key={btn.id}
                  onClick={() => setFilter(btn.id)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                    filter === btn.id
                      ? 'bg-primary text-white shadow-md'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-900/50'
                  }`}
                >
                  <span>{btn.label}</span>
                  <span className={`px-1.5 py-0.5 rounded font-mono text-[9px] ${
                    filter === btn.id ? 'bg-white/20 text-white' : 'bg-slate-100 dark:bg-slate-850 text-slate-400'
                  }`}>
                    {btn.count}
                  </span>
                </button>
              ))}
            </div>
          </GlassCard>

          {/* Quick stats panel */}
          <GlassCard className="p-4 space-y-3 bg-gradient-to-tr from-primary/5 to-secondary/5 border border-primary/10">
            <h4 className="text-xs font-bold text-primary flex items-center gap-1.5">
              <Bell className="w-4 h-4" />
              <span>Unread Summary</span>
            </h4>
            <p className="text-[10px] text-slate-400 leading-relaxed">
              You have <strong>{unreadCount} unread</strong> notification packets requiring review.
            </p>
          </GlassCard>
        </div>

        {/* Right Side: Alerts index */}
        <div className="lg:col-span-3 space-y-3">
          {filteredAlerts.length === 0 ? (
            <div className="p-12 text-center text-xs text-slate-450 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl">
              No notifications matching selected priority filter.
            </div>
          ) : (
            filteredAlerts.map((alert) => (
              <GlassCard
                key={alert.id}
                className={`border transition-all duration-200 ${
                  alert.urgent
                    ? 'border-warning/30 bg-warning/[0.01] dark:bg-warning/[0.03]'
                    : 'border-slate-200/50 dark:border-slate-855'
                } ${!alert.read ? 'ring-1 ring-primary/10' : 'opacity-75'}`}
              >
                <div className="flex items-start gap-4">
                  <div className="mt-0.5 shrink-0">
                    {getIcon(alert.type)}
                  </div>
                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center justify-between gap-3">
                      <h4 className="text-xs font-bold text-slate-850 dark:text-white truncate">
                        {alert.title}
                      </h4>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="text-[8px] font-mono text-slate-450">{alert.time}</span>
                        {!alert.read && (
                          <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                        )}
                      </div>
                    </div>
                    <p className="text-[10px] text-slate-400 leading-relaxed">{alert.desc}</p>
                    
                    {/* Action Panel */}
                    <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-850/50 mt-2">
                      <button
                        onClick={() => handleAction(alert)}
                        className="text-[9px] text-primary font-bold inline-flex items-center gap-1 hover:underline"
                      >
                        Resolve issue / Take Action <ChevronRight className="w-3 h-3" />
                      </button>
                      
                      {!alert.read && (
                        <button
                          onClick={() => handleMarkAsRead(alert.id)}
                          className="text-[9px] text-slate-400 hover:text-primary flex items-center gap-0.5"
                          title="Mark as read"
                        >
                          <Eye className="w-3.5 h-3.5" /> Mark Read
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </GlassCard>
            ))
          )}
        </div>

      </div>
    </div>
  );
};
