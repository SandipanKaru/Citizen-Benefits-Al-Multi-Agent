import React, { useState, useEffect } from 'react';
import {
  Search, BookOpen, Bookmark, BookMarked, Sparkles,
  Clock, ChevronDown, ChevronUp, Bell
} from 'lucide-react';
import { GlassCard } from '../../components/ui/GlassCard';
import { useToast } from '../../components/ui/Toast';

interface Policy {
  id: number;
  title: string;
  category: 'Central Policy' | 'Housing Policy' | 'Education Policy' | 'Health Policy' | 'Digital Gov';
  date: string;
  summary: string;
  fullAnalysis: {
    benefits: string[];
    actionItems: string[];
    applicability: string;
  };
}

const policies: Policy[] = [
  {
    id: 1,
    title: 'National Social Assistance Programme (NSAP) Guidelines 2025',
    category: 'Central Policy',
    date: '2025-04-12',
    summary: 'Central framework governing Indira Gandhi pension scales (IGNOAPS) across Below Poverty Line (BPL) Indian households.',
    fullAnalysis: {
      benefits: [
        'Central allocation of ₹200-₹500 augmented by mandatory state matching scales.',
        'Direct Benefit Transfer (DBT) routed to Aadhaar-linked accounts.'
      ],
      actionItems: [
        'Submit verified income certificate to local Block Development Officer.',
        'Verify bank biometric link status.'
      ],
      applicability: 'All BPL citizens aged 60 or above.'
    }
  },
  {
    id: 2,
    title: 'PMAY-U Credit Linked Subsidy Scheme (CLSS) Manual',
    category: 'Housing Policy',
    date: '2025-01-08',
    summary: 'Interest subsidy limits and property registration guidelines for urban housing loans for Economically Weaker Sections (EWS).',
    fullAnalysis: {
      benefits: [
        'Up to 6.5% interest subsidy on loan amounts up to ₹6 Lakhs.',
        'Total interest subsidy benefit capped at ₹2.67 Lakhs.'
      ],
      actionItems: [
        'File non-ownership of permanent housing affidavit.',
        'Verify property plans comply with municipal carpet area rules.'
      ],
      applicability: 'Urban families with household incomes under ₹6,00,000 yearly.'
    }
  },
  {
    id: 3,
    title: 'West Bengal Student Credit Card (WBSCC) Gazette',
    category: 'Education Policy',
    date: '2024-11-20',
    summary: 'Provisions for education loan up to ₹10 Lakhs at 4% simple interest for higher secondary and doctoral students in West Bengal.',
    fullAnalysis: {
      benefits: [
        'Collateral-free student loan up to ₹10 Lakhs at 4% simple interest.',
        'Repayment period extended up to 15 years after graduation moratorium.'
      ],
      actionItems: [
        'Ensure continuous state domicile history of 10 years.',
        'Upload verified university course admission receipt.'
      ],
      applicability: 'Students aged 40 or below studying in registered colleges.'
    }
  },
  {
    id: 4,
    title: 'Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (AB PM-JAY) Smart Health Card Regulations',
    category: 'Health Policy',
    date: '2025-06-01',
    summary: 'Guidelines for cashless secondary and tertiary medical insurance covering ₹5 Lakhs per family per year.',
    fullAnalysis: {
      benefits: [
        'Cashless coverage up to ₹5 Lakhs per year for pre-existing medical issues.',
        'Card issued in the name of the female head of the family.'
      ],
      actionItems: [
        'Complete family biometric biometric enrollment card logs.',
        'Verify hospital list inside empaneled network registry.'
      ],
      applicability: 'All families not covered under central insurance (PMJAY).'
    }
  },
  {
    id: 5,
    title: 'Digital India: Aadhaar-linked DBT Transfer Rules',
    category: 'Digital Gov',
    date: '2025-03-15',
    summary: 'Directive regarding direct benefits credit processing and mandatory linkage of national identity vectors.',
    fullAnalysis: {
      benefits: [
        'Zero administrative intermediaries, preventing funds leaks.',
        'Instant credit notification triggers within 15 minutes of release.'
      ],
      actionItems: [
        'Complete Aadhaar-seeding with active bank accounts.',
        'Submit mobile registration details to portal.'
      ],
      applicability: 'All welfare scheme applicants in India.'
    }
  },
];

const recentCirculars = [
  { id: 101, title: 'Circular 210/A: Revision of pension thresholds in Eastern states.', time: '2h ago', category: 'Central Policy' },
  { id: 102, title: 'Gazette Extra-92: Revised scholarship co-borrower credit templates.', time: '1d ago', category: 'Education Policy' },
  { id: 103, title: 'Dept Order 14-Health: Cashless claims empanelment terms revision.', time: '2d ago', category: 'Health Policy' }
];

export const KnowledgeCenter: React.FC = () => {
  const toast = useToast();
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [expandedId, setExpandedId] = useState<number | null>(null);

  // Bookmarks state with local storage persistence
  const [bookmarks, setBookmarks] = useState<number[]>(() => {
    const saved = localStorage.getItem('bookmarked_policies');
    return saved ? JSON.parse(saved) : [1, 3]; // Default values
  });

  useEffect(() => {
    localStorage.setItem('bookmarked_policies', JSON.stringify(bookmarks));
  }, [bookmarks]);

  const toggleBookmark = (id: number) => {
    setBookmarks(prev => {
      let next;
      if (prev.includes(id)) {
        next = prev.filter(bId => bId !== id);
        toast.info('Policy removed from bookmarks.');
      } else {
        next = [...prev, id];
        toast.success('Policy bookmarked successfully.');
      }
      return next;
    });
  };

  const filteredPolicies = policies.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase()) ||
      p.summary.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === 'All' || p.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">

      {/* Page Header */}
      <div>
        <h2 className="text-2xl font-extrabold tracking-tight">Knowledge Center</h2>
        <p className="text-xs text-slate-400">Search official government policy circulars, gazettes, and guidelines verified by AI Retrieval Agents</p>
      </div>

      {/* Main Workspace Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">

        {/* LEFT COLUMN: FILTER SEARCH AND LIST */}
        <div className="lg:col-span-3 space-y-6">

          {/* Search bar and Filters */}
          <div className="space-y-4">
            <div className="flex items-center gap-3 border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 px-4 py-2.5 rounded-xl">
              <Search className="w-4 h-4 text-slate-400" />
              <input
                type="text"
                className="flex-1 bg-transparent text-xs text-slate-800 dark:text-slate-100 placeholder-slate-400 outline-none"
                placeholder="Search gazette circulars, keywords, or topics..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {/* Category selection bar */}
            <div className="flex gap-1.5 overflow-x-auto pb-1">
              {['All', 'Central Policy', 'Housing Policy', 'Education Policy', 'Health Policy', 'Digital Gov'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`text-[9px] font-bold px-3 py-1.5 rounded-lg border whitespace-nowrap transition-all ${activeCategory === cat
                      ? 'bg-primary text-white border-primary shadow-sm'
                      : 'border-slate-200 dark:border-slate-800 text-slate-500 hover:text-slate-700 dark:hover:text-slate-350'
                    }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Policy index checklist */}
          <div className="space-y-4">
            {filteredPolicies.length === 0 ? (
              <div className="p-12 text-center text-xs text-slate-450 border border-dashed border-slate-200 dark:border-slate-800 rounded-2xl">
                No policy guidelines found matching search parameters.
              </div>
            ) : (
              filteredPolicies.map((policy) => {
                const isBookmarked = bookmarks.includes(policy.id);
                const isExpanded = expandedId === policy.id;

                return (
                  <GlassCard
                    key={policy.id}
                    className={`border transition-all duration-300 ${isExpanded
                        ? 'border-primary/30 ring-1 ring-primary/10'
                        : 'border-slate-200/50 dark:border-slate-850'
                      }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-lg bg-primary/10 shrink-0 flex items-center justify-center mt-0.5">
                          <BookOpen className="w-4 h-4 text-primary" />
                        </div>
                        <div className="min-w-0 space-y-1">
                          <h4 className="text-xs font-bold text-slate-800 dark:text-white leading-snug">
                            {policy.title}
                          </h4>
                          <div className="flex items-center gap-2">
                            <span className="text-[8px] px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-400 font-mono">
                              {policy.category}
                            </span>
                            <span className="text-[9px] text-slate-400 font-mono">Published: {policy.date}</span>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0 ml-3">
                        <button
                          onClick={() => toggleBookmark(policy.id)}
                          className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                        >
                          {isBookmarked
                            ? <BookMarked className="w-4 h-4 text-primary" />
                            : <Bookmark className="w-4 h-4 text-slate-400 hover:text-primary" />}
                        </button>
                        <button
                          onClick={() => setExpandedId(isExpanded ? null : policy.id)}
                          className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
                        >
                          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>

                    {/* AI vector Summary Block */}
                    <div className="mt-3 flex items-start gap-2.5 p-3 bg-slate-50 dark:bg-slate-900/60 rounded-xl border border-slate-205 dark:border-slate-800">
                      <Sparkles className="w-3.5 h-3.5 text-primary shrink-0 mt-0.5" />
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed">
                        {policy.summary}
                      </p>
                    </div>

                    {/* Expanded Detailed Analysis */}
                    {isExpanded && (
                      <div className="mt-4 border-t border-slate-250 dark:border-slate-800/80 pt-4 space-y-4 text-[10px] animate-in fade-in duration-200">
                        {/* Benefits list */}
                        <div className="space-y-1">
                          <span className="font-bold text-slate-700 dark:text-slate-200 block">AI Summary: Key Benefits</span>
                          <ul className="list-disc pl-4 space-y-1 text-slate-450 leading-relaxed">
                            {policy.fullAnalysis.benefits.map((b, idx) => (
                              <li key={idx}>{b}</li>
                            ))}
                          </ul>
                        </div>

                        {/* Action items list */}
                        <div className="space-y-1">
                          <span className="font-bold text-slate-700 dark:text-slate-200 block">Required Citizen Action Items</span>
                          <ul className="list-decimal pl-4 space-y-1 text-slate-450 leading-relaxed">
                            {policy.fullAnalysis.actionItems.map((a, idx) => (
                              <li key={idx}>{a}</li>
                            ))}
                          </ul>
                        </div>

                        {/* Scope applicability */}
                        <div className="space-y-1 p-2.5 rounded-lg bg-primary/[0.02] border border-primary/10">
                          <span className="font-bold text-primary block">Applicability Scope:</span>
                          <p className="text-slate-400 leading-relaxed">{policy.fullAnalysis.applicability}</p>
                        </div>
                      </div>
                    )}
                  </GlassCard>
                );
              })
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: RECENT CIRCULARS FEED */}
        <div className="lg:col-span-1 space-y-6">
          <GlassCard className="space-y-4 border border-slate-200/50 dark:border-slate-850 h-full flex flex-col">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-200 dark:border-slate-800 pb-2 flex items-center gap-1.5">
              <Bell className="w-4 h-4 text-warning" /> Recent Circulars Feed
            </h3>

            <div className="flex-1 flex flex-col gap-4 overflow-y-auto">
              {recentCirculars.map((circ) => (
                <div key={circ.id} className="space-y-2 border-b border-slate-100 dark:border-slate-850 pb-3 last:border-0">
                  <div className="flex items-center justify-between text-[8px] font-mono text-slate-400">
                    <span className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-900 font-bold">{circ.category.split(' ')[0]}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3 text-slate-400" />{circ.time}</span>
                  </div>
                  <h4 className="text-[10px] font-semibold text-slate-700 dark:text-slate-200 leading-relaxed hover:text-primary transition-colors cursor-pointer">
                    {circ.title}
                  </h4>
                </div>
              ))}
            </div>

            <div className="p-3 bg-primary/5 rounded-xl border border-primary/10 text-[9px] leading-relaxed text-slate-450">
              <span className="font-bold text-primary block mb-0.5">Vector Retrieval Note</span>
              The Knowledge Retrieval Agent syncs with the Central Gazette Registry every 6 hours.
            </div>
          </GlassCard>
        </div>

      </div>
    </div>
  );
};
