import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Sparkles, ShieldCheck, ChevronRight, ArrowRight,
  TrendingUp, Clock, Globe
} from 'lucide-react';
import { GlassCard } from '../../components/ui/GlassCard';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const stats = [
    { label: 'Time Saved discovering schemes', value: '98%', icon: <Clock className="w-5 h-5 text-secondary" /> },
    { label: 'Application Accuracy Rate', value: '99.4%', icon: <ShieldCheck className="w-5 h-5 text-success" /> },
    { label: 'Welfare Funds Disbursed via OS', value: '₹4.2 Cr+', icon: <TrendingUp className="w-5 h-5 text-primary" /> },
    { label: 'Languages Officially Supported', value: '12 Native', icon: <Globe className="w-5 h-5 text-purple-500" /> },
  ];

  const agentPreviews = [
    { name: 'Eligibility Agent', task: 'Validating pension age constraints', confidence: 99.4, load: 'Low', status: 'Processing' },
    { name: 'Document Intelligence Agent', task: 'Extracting Aadhaar DOB via OCR', confidence: 98.7, load: 'Medium', status: 'Completed' },
    { name: 'Fraud Detection Agent', task: 'Verifying SMS circular validation', confidence: 100, load: 'Low', status: 'Active' },
    { name: 'Application Generator Agent', task: 'Writing WBSCC support letters', confidence: 96.2, load: 'High', status: 'Idle' },
  ];

  const comparisons = [
    { feature: 'Discovery Time', traditional: 'Hours / Days of reading circulars', cbAi: 'Under 30 Seconds via Retrieval Agent' },
    { feature: 'Document Check', traditional: 'Manual verification at queue lines', cbAi: 'Instant OCR & Expiry check before submit' },
    { feature: 'Form Submission', traditional: 'Manual print, write, and sign', cbAi: 'AI Auto-Fill & Generator Agent drafts' },
    { feature: 'Language Inclusivity', traditional: 'Only English & Hindi static pages', cbAi: '12 Regional Indian Languages (Live)' },
    { feature: 'Accessibility Compliance', traditional: 'Standard HTML only, poor contrast', cbAi: 'WCAG AAA, Text-to-Speech & Speech-to-Text' },
  ];

  const faqs = [
    {
      q: 'Is CitizenBenefits AI a government website?',
      a: 'No. CitizenBenefits AI is a private enterprise-grade AI Multi-Agent Operating System designed to sit on top of government databases and welfare APIs. It guides citizens through discovery, qualification, and submission workflows.'
    },
    {
      q: 'How do the 10 collaborative AI agents work together?',
      a: 'Each agent is a specialized micro-service. When you query the system, the Knowledge Retrieval Agent pulls the scheme rules, the Eligibility Agent reviews your profile, the Fraud Agent scans the details for safety, and the Application Generator writes the paperwork.'
    },
    {
      q: 'Does it support regional Indian languages?',
      a: 'Yes, it features high-fidelity translation, localized terminology, and speech services across 12 languages: English, Hindi, Bengali, Tamil, Telugu, Marathi, Gujarati, Kannada, Malayalam, Punjabi, Odia, and Urdu.'
    }
  ];

  return (
    <div className="min-h-screen bg-bg-light dark:bg-bg-dark text-slate-800 dark:text-slate-100 font-sans transition-colors duration-300">
      
      {/* NAVBAR */}
      <header className="border-b border-slate-200 dark:border-slate-800 bg-white/40 dark:bg-slate-950/40 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white font-bold text-lg shadow-md shadow-primary/20">
              C
            </div>
            <div>
              <h1 className="font-extrabold text-sm tracking-tight bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                CitizenBenefits AI
              </h1>
              <span className="block text-[8px] font-mono text-slate-400 -mt-1">
                Multi-Agent OS
              </span>
            </div>
          </Link>
          
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
            <Link to="/about" className="hover:text-primary transition-colors">About</Link>
            <Link to="/resources" className="hover:text-primary transition-colors">Resources</Link>
            <Link to="/contact" className="hover:text-primary transition-colors">Contact</Link>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/login"
              className="text-xs font-semibold px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-900 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 transition-all"
            >
              Sign In
            </Link>
            <Link
              to="/register"
              className="text-xs font-semibold px-4 py-2 rounded-xl bg-gradient-to-tr from-primary to-secondary text-white hover:brightness-110 shadow-lg shadow-primary/10 transition-all"
            >
              Register Portal
            </Link>
          </div>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative py-20 md:py-32 overflow-hidden grid-bg">
        {/* Glow Spheres */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 dark:bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
        <div className="absolute top-1/3 left-1/4 w-[300px] h-[300px] bg-secondary/15 dark:bg-secondary/5 rounded-full blur-[100px] pointer-events-none" />

        <div className="max-w-5xl mx-auto px-6 text-center space-y-8 relative z-10">
          <div className="inline-flex items-center gap-2 bg-primary/10 dark:bg-primary/20 border border-primary/20 dark:border-primary/30 px-3.5 py-1.5 rounded-full text-xs font-semibold text-primary dark:text-secondary-light">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Digital Governance Redefined</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight max-w-4xl mx-auto leading-tight md:leading-none text-slate-900 dark:text-white">
            The AI Multi-Agent Operating System for <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Government Services</span>
          </h2>

          <p className="text-base md:text-lg text-slate-500 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Discover schemes, check eligibility, parse identity documents, and draft applications. Powered by 10 collaborative AI agents orchestrating local and federal policy compliance.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            <button
              onClick={() => navigate('/login')}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-gradient-to-tr from-primary to-secondary text-white text-sm font-semibold px-6 py-3.5 rounded-xl shadow-xl shadow-primary/25 hover:brightness-110 hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <span>Launch Citizen Console</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <Link
              to="/about"
              className="w-full sm:w-auto text-center text-sm font-semibold px-6 py-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white/50 dark:bg-slate-900/50 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
            >
              Read Architecture Whitepaper
            </Link>
          </div>
        </div>
      </section>

      {/* MULTI-AGENT PIPELINE VISUALIZATION */}
      <section className="py-12 max-w-6xl mx-auto px-6">
        <GlassCard className="p-8 relative overflow-hidden">
          <div className="text-center space-y-2 mb-8">
            <h3 className="text-lg md:text-xl font-bold">AI Multi-Agent Architecture</h3>
            <p className="text-xs text-slate-400">Watch the chronological pipeline resolve a citizen welfare query</p>
          </div>

          {/* SVG Diagram */}
          <div className="w-full overflow-x-auto pb-4">
            <div className="min-w-[800px] flex items-center justify-between relative py-6">
              {/* Connecting line */}
              <div className="absolute left-6 right-6 top-1/2 -translate-y-1/2 h-[2px] bg-slate-200 dark:bg-slate-800 z-0">
                <div className="h-full bg-gradient-to-r from-primary to-secondary w-2/3 animate-pulse" />
              </div>

              {[
                { label: 'Citizen Query', col: 'bg-primary text-white' },
                { label: 'Eligibility Agent', col: 'bg-secondary text-white' },
                { label: 'Doc Intelligence', col: 'bg-purple-500 text-white' },
                { label: 'Policy Intelligence', col: 'bg-indigo-500 text-white' },
                { label: 'Translation Agent', col: 'bg-teal-500 text-white' },
                { label: 'Application Gen', col: 'bg-amber-500 text-white' },
                { label: 'Tracking Agent', col: 'bg-emerald-500 text-white' },
                { label: 'Final Approval', col: 'bg-success text-white' },
              ].map((node, i) => (
                <div key={node.label} className="relative z-10 flex flex-col items-center gap-2">
                  <div className={`w-10 h-10 rounded-full ${node.col} flex items-center justify-center font-bold text-xs shadow-lg animate-float`} style={{ animationDelay: `${i * 0.4}s` }}>
                    {i + 1}
                  </div>
                  <span className="text-[10px] font-semibold text-center max-w-[80px] leading-tight text-slate-500 dark:text-slate-400">
                    {node.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>
      </section>

      {/* LIVE AGENT PREVIEW */}
      <section className="py-16 max-w-6xl mx-auto px-6 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h3 className="text-2xl md:text-3xl font-extrabold">Active AI Orchestrators</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">Live preview of background operating system daemon states</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {agentPreviews.map((agent) => (
            <GlassCard key={agent.name} className="flex flex-col justify-between h-48 border border-slate-200/50 dark:border-slate-800/50">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400">
                    Active
                  </span>
                  <div className="w-2 h-2 rounded-full bg-success animate-ping" />
                </div>
                <h4 className="font-bold text-sm text-slate-800 dark:text-white truncate">{agent.name}</h4>
                <p className="text-xs text-slate-400 leading-relaxed truncate">{agent.task}</p>
              </div>

              <div className="border-t border-slate-200 dark:border-slate-800 pt-3 flex items-center justify-between text-[10px] font-mono text-slate-400">
                <span>Confidence: <strong className="text-success">{agent.confidence}%</strong></span>
                <span>Load: {agent.load}</span>
              </div>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* STATISTICS */}
      <section className="py-16 bg-white/40 dark:bg-slate-900/20 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center space-y-2">
                <div className="mx-auto w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  {stat.icon}
                </div>
                <div className="text-2xl md:text-3xl font-extrabold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <p className="text-xs text-slate-400 font-medium">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PORTAL COMPARISON */}
      <section className="py-16 max-w-6xl mx-auto px-6 space-y-8">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h3 className="text-2xl md:text-3xl font-extrabold">Operating System Advantage</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">How CitizenBenefits AI compares to traditional welfare portal queries</p>
        </div>

        <GlassCard className="overflow-hidden p-0 border border-slate-200 dark:border-slate-800">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-400 uppercase tracking-wider">
                  <th className="py-4 px-6">Core Capabilities</th>
                  <th className="py-4 px-6">Traditional Portals</th>
                  <th className="py-4 px-6 text-primary dark:text-secondary-light">CitizenBenefits AI OS</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-sm">
                {comparisons.map((row, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/30">
                    <td className="py-4 px-6 font-semibold">{row.feature}</td>
                    <td className="py-4 px-6 text-slate-400">{row.traditional}</td>
                    <td className="py-4 px-6 font-medium text-primary dark:text-secondary-light">{row.cbAi}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      </section>

      {/* HOW IT WORKS TIMELINE */}
      <section className="py-16 max-w-6xl mx-auto px-6 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <h3 className="text-2xl md:text-3xl font-extrabold">Three Simple Steps</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">Discover benefits and auto-generate forms in seconds</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { step: '01', title: 'Upload Profile & Docs', desc: 'Scan files like Aadhaar/Income papers. Mock OCR extracts birth details and incomes instantly.' },
            { step: '02', title: 'Orchestrate Eligibility Check', desc: 'Agents match constraints against rules libraries. View exact match percentages and approval chances.' },
            { step: '03', title: 'Auto-Generate & Track', desc: 'Generate cover letters and auto-fill government forms. The tracking agent registers your file ID.' }
          ].map((item) => (
            <GlassCard key={item.step} className="relative pt-12 border border-slate-200/50 dark:border-slate-800/50">
              <span className="absolute top-6 left-6 font-mono font-black text-4xl text-primary/10 dark:text-primary/20">
                {item.step}
              </span>
              <h4 className="font-bold text-base text-slate-800 dark:text-white mb-2">{item.title}</h4>
              <p className="text-xs text-slate-400 leading-relaxed">{item.desc}</p>
            </GlassCard>
          ))}
        </div>
      </section>

      {/* FAQs ACCORDION */}
      <section className="py-16 max-w-3xl mx-auto px-6 space-y-8">
        <div className="text-center space-y-2">
          <h3 className="text-2xl font-extrabold">Frequently Asked Questions</h3>
          <p className="text-sm text-slate-400">Find quick answers about the multi-agent system</p>
        </div>

        <div className="flex flex-col gap-3">
          {faqs.map((faq, idx) => {
            const isOpen = activeFaq === idx;
            return (
              <GlassCard key={idx} className="p-4 border border-slate-200 dark:border-slate-800">
                <button
                  onClick={() => setActiveFaq(isOpen ? null : idx)}
                  className="w-full flex items-center justify-between text-left text-sm font-semibold"
                >
                  <span>{faq.q}</span>
                  <ChevronRight className={`w-4 h-4 text-slate-400 transition-transform ${isOpen ? 'rotate-90 text-primary' : ''}`} />
                </button>
                {isOpen && (
                  <p className="text-xs text-slate-400 leading-relaxed mt-3 border-t border-slate-200 dark:border-slate-800 pt-3">
                    {faq.a}
                  </p>
                )}
              </GlassCard>
            );
          })}
        </div>
      </section>

      {/* CALL TO ACTION */}
      <section className="py-20 relative overflow-hidden bg-gradient-to-tr from-primary/10 to-secondary/15 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-4xl mx-auto px-6 text-center space-y-8 relative z-10">
          <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white">
            Unlock Matched Government Benefits Today
          </h3>
          <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xl mx-auto leading-relaxed">
            Get instant explanation on scheme policies, analyze document criteria, and submit forms without lines or delays.
          </p>
          <button
            onClick={() => navigate('/login')}
            className="inline-flex items-center gap-2 bg-gradient-to-tr from-primary to-secondary text-white text-sm font-semibold px-6 py-3.5 rounded-xl shadow-xl shadow-primary/25 hover:brightness-110 hover:-translate-y-0.5 transition-all cursor-pointer"
          >
            <span>Enter Citizen Console</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 py-12 text-xs text-slate-400">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-md bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white font-bold text-sm">
                C
              </div>
              <h4 className="font-extrabold text-slate-800 dark:text-white">CitizenBenefits AI</h4>
            </div>
            <p className="leading-relaxed">
              An enterprise AI operating system simplifying public welfare matching, document analysis, and filing.
            </p>
          </div>
          <div>
            <h5 className="font-bold text-slate-800 dark:text-white mb-3">Public Portal</h5>
            <ul className="space-y-2">
              <li><Link to="/about" className="hover:text-primary transition-colors">About System</Link></li>
              <li><Link to="/resources" className="hover:text-primary transition-colors">Welfare Catalogs</Link></li>
              <li><Link to="/contact" className="hover:text-primary transition-colors">Technical Support</Link></li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-slate-800 dark:text-white mb-3">AI Agents</h5>
            <ul className="space-y-2">
              <li>Eligibility verification</li>
              <li>Document Intelligence</li>
              <li>Translation Services</li>
              <li>Fraud Shield Analysis</li>
            </ul>
          </div>
          <div>
            <h5 className="font-bold text-slate-800 dark:text-white mb-3">Disclaimer</h5>
            <p className="leading-relaxed">
              This portal demonstrates multi-agent AI architecture. It operates using mock data models and local schema guidelines.
            </p>
          </div>
        </div>
        <div className="max-w-6xl mx-auto px-6 border-t border-slate-200 dark:border-slate-800 mt-8 pt-8 text-center flex flex-col md:flex-row justify-between items-center gap-4">
          <p>&copy; {new Date().getFullYear()} CitizenBenefits AI OS Inc. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
          </div>
        </div>
      </footer>

    </div>
  );
};
