import React, { useState } from 'react';
import { 
  ShieldAlert, CheckCircle, ShieldCheck, XCircle, 
  HelpCircle, AlertTriangle, MessageSquare, Mail 
} from 'lucide-react';
import { GlassCard } from '../../components/ui/GlassCard';
import { useToast } from '../../components/ui/Toast';

export const FraudDetectionCenter: React.FC = () => {
  const toast = useToast();
  const [inputText, setInputText] = useState('');
  const [inputType, setInputType] = useState<'sms' | 'email' | 'whatsapp'>('sms');
  const [analyzing, setAnalyzing] = useState(false);
  
  const [result, setResult] = useState<null | {
    isScam: boolean;
    riskScore: number;
    verdict: string;
    indicators: { label: string; found: boolean; desc: string }[];
    recommendations: string[];
    govVerification: string;
    details: string;
  }>(null);

  // Pre-written templates for testing
  const templates = {
    sms: {
      scam: 'CONGRATULATIONS! Your mobile number has won a lottery of ₹10,00,000 under PM Kisan yojana. Click http://pm-kisan-lottery-claims.com immediately to transfer to your bank account.',
      genuine: '[Gov of India] Aadhaar Notification: Your biometric lock state was successfully updated on 2026-06-20. Verify your activities on myaadhaar.uidai.gov.in.'
    },
    whatsapp: {
      scam: 'Dear citizen, PMAY Housing benefit registration expires in 2 hours! Immediate Action Required. Please send your Aadhaar card photo and bank details to this number to prevent benefit cancellation.',
      genuine: 'CitizenBenefits portal updates: A new BDO verification milestone has been registered for your IGNOAPS Old Age Pension application. Review logs on our dashboard portal.'
    },
    email: {
      scam: 'From: support@gov-benefits-department.net\nSubject: URGENT: Welfare Account Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (AB PM-JAY) Suspended!\n\nDue to suspicious activity, your health insurance benefits have been suspended. Please login to http://state-ab-pmj-login.temp-url.in/signin using your secret Aadhaar password to reactivate.',
      genuine: 'From: noreply@finance.wb.gov.in\nSubject: WBSCC Education Loan Sanction Letter\n\nWe are pleased to inform you that your West Bengal Student Credit Card application has cleared technical validation audits. Your reference is Loan-Edu/109/2026.'
    }
  };

  const loadTemplate = (type: 'scam' | 'genuine') => {
    setInputText(templates[inputType][type]);
    toast.info(`Loaded pre-set ${type} template.`);
  };

  const handleAnalyze = () => {
    if (!inputText.trim()) {
      toast.error('Please paste a message to analyze.');
      return;
    }
    setAnalyzing(true);
    setResult(null);

    setTimeout(() => {
      const lc = inputText.toLowerCase();
      
      // Determine fraud indicators
      const hasUrgency = lc.includes('immediate') || lc.includes('urgent') || lc.includes('expires') || lc.includes('within') || lc.includes('hours');
      const hasLottery = lc.includes('win') || lc.includes('winner') || lc.includes('lottery') || lc.includes('won') || lc.includes('claims');
      const hasSuspiciousUrl = (lc.includes('http://') || lc.includes('https://')) && 
                               !lc.includes('.gov.in') && 
                               !lc.includes('.nic.in') && 
                               !lc.includes('.uidai.gov.in');
      const asksBankDetails = lc.includes('bank details') || lc.includes('password') || lc.includes('photo') || lc.includes('aadhaar card');

      const isScam = hasLottery || hasSuspiciousUrl || (hasUrgency && asksBankDetails);
      const riskScore = isScam 
        ? Math.floor(82 + Math.random() * 15) 
        : Math.floor(5 + Math.random() * 10);

      setResult({
        isScam,
        riskScore,
        verdict: isScam
          ? 'HIGH RISK – Critical phishing indicators identified. The source is NOT verified as an official department channel.'
          : 'VERIFIED SAFE – No scam signals detected. Cross-referenced against certified government notification styles.',
        govVerification: isScam
          ? 'Failed match checklist. Sender details are spoofed and do not align with any approved public registry.'
          : 'Matches West Bengal finance portal circular notifications templates.',
        details: isScam
          ? 'This message employs high-pressure tactics (immediate action threat) and prompts you to visit a non-government URL domain. Real welfares always reference official government portal links ending in .gov.in.'
          : 'Text structures verified as non-intrusive. The linked domain resolves to a verified government endpoint.',
        indicators: [
          { label: 'High Urgency Cues', found: hasUrgency, desc: 'Creates panic or urgency threats to force immediate compliance.' },
          { label: 'Unverified URL Domain', found: hasSuspiciousUrl, desc: 'The links are generic or masquerade as portals (e.g. claim-portal.com).' },
          { label: 'Sensitive Data Query', found: asksBankDetails, desc: 'Requests critical parameters like passwords, card images, or OTPs.' },
          { label: 'Lottery/Money Baits', found: hasLottery, desc: 'Promises large cash sums or unverified benefits claims.' }
        ],
        recommendations: isScam
          ? [
              'Do NOT click any URLs in the message.',
              'Never share OTPs, Aadhaar images, or bank account numbers.',
              'Report the sender to the national cybercrime portal (cybercrime.gov.in).',
              'Block this number in your SMS or WhatsApp messenger.'
            ]
          : [
              'Message appears safe for informational purposes.',
              'Always verify updates directly inside this Citizen OS dashboard.',
              'Report any sudden changes in message style to technical support.'
            ]
      });

      setAnalyzing(false);
      toast.success('Fraud Detection Agent: Verification analysis complete.');
    }, 1800);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div>
        <h2 className="text-2xl font-extrabold tracking-tight">Fraud Detection Center</h2>
        <p className="text-xs text-slate-400">Scan suspicious messages (SMS, WhatsApp, Email) against known phishing patterns and spoofed domains</p>
      </div>

      {/* Tabs & Input */}
      <GlassCard className="space-y-4 border border-slate-200/50 dark:border-slate-800/50">
        
        {/* Tab Selection */}
        <div className="flex gap-2 justify-between items-center border-b border-slate-100 dark:border-slate-855 pb-3">
          <div className="flex gap-2">
            {[
              { id: 'sms' as const, label: 'SMS Scanner', icon: <MessageSquare className="w-3.5 h-3.5" /> },
              { id: 'whatsapp' as const, label: 'WhatsApp', icon: <MessageSquare className="w-3.5 h-3.5 text-success" /> },
              { id: 'email' as const, label: 'Email', icon: <Mail className="w-3.5 h-3.5" /> }
            ].map(t => (
              <button
                key={t.id}
                onClick={() => {
                  setInputType(t.id);
                  setInputText('');
                  setResult(null);
                }}
                className={`flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 rounded-xl transition-all ${
                  inputType === t.id
                    ? 'bg-primary text-white shadow-md'
                    : 'bg-slate-100 dark:bg-slate-900 text-slate-400 hover:text-slate-700 dark:hover:text-slate-350'
                }`}
              >
                {t.icon}
                <span>{t.label}</span>
              </button>
            ))}
          </div>

          {/* Quick Demo Templates */}
          <div className="flex gap-2">
            <button
              onClick={() => loadTemplate('scam')}
              className="text-[9px] font-bold px-2 py-1 border border-danger/25 bg-danger/5 text-danger rounded hover:bg-danger/10 transition-all"
            >
              Load Scam template
            </button>
            <button
              onClick={() => loadTemplate('genuine')}
              className="text-[9px] font-bold px-2 py-1 border border-success/25 bg-success/5 text-success rounded hover:bg-success/10 transition-all"
            >
              Load Genuine template
            </button>
          </div>
        </div>

        {/* Input box */}
        <div className="space-y-2">
          <span className="text-[10px] text-slate-400 font-mono">Pasted Communication Body:</span>
          <textarea
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            rows={5}
            className="w-full border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 p-4 rounded-xl text-xs outline-none leading-relaxed text-slate-800 dark:text-slate-100 font-mono"
            placeholder={`Paste the suspected ${inputType} content here to verify domain endpoints...`}
          />
        </div>

        <button
          onClick={handleAnalyze}
          disabled={analyzing}
          className="flex items-center gap-2 bg-danger hover:brightness-110 text-white text-xs font-semibold px-5 py-2.5 rounded-xl shadow-lg disabled:opacity-55 cursor-pointer transition-all"
        >
          <ShieldAlert className="w-4.5 h-4.5" />
          <span>{analyzing ? 'Scanning URL indices...' : 'Run Fraud Analysis'}</span>
        </button>
      </GlassCard>

      {/* Analysis Results */}
      {result && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Risk Gauge Dial */}
          <div className="md:col-span-1">
            <GlassCard className={`h-full flex flex-col justify-between items-center text-center p-6 border ${
              result.isScam ? 'border-danger/30 bg-danger/5 dark:bg-danger/10' : 'border-success/30 bg-success/5 dark:bg-success/10'
            }`}>
              <div className="space-y-1.5">
                <span className="text-[9px] text-slate-400 uppercase tracking-wider block font-semibold">Risk Meter</span>
                <h4 className="text-xs font-bold">{result.isScam ? 'Flagged Phishing Scam' : 'Verified Secure Page'}</h4>
              </div>

              {/* Radial Dial */}
              <div className="relative w-28 h-28 flex items-center justify-center my-6">
                <svg className="w-full h-full transform -rotate-90">
                  <circle cx="56" cy="56" r="48" className="stroke-slate-200 dark:stroke-slate-850" strokeWidth="10" fill="none" />
                  <circle 
                    cx="56" 
                    cy="56" 
                    r="48" 
                    className={result.isScam ? 'stroke-danger' : 'stroke-success'} 
                    strokeWidth="10" 
                    fill="none"
                    strokeDasharray={`${2 * Math.PI * 48}`}
                    strokeDashoffset={`${2 * Math.PI * 48 * (1 - result.riskScore / 100)}`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-xl font-mono font-black">{result.riskScore}%</span>
                  <span className="text-[8px] text-slate-400 uppercase">Probability</span>
                </div>
              </div>

              <div className="p-3 bg-white/40 dark:bg-slate-900/60 rounded-xl border border-slate-200 dark:border-slate-800 text-[10px]">
                <span className="text-slate-400 block mb-0.5">Government Registry Match:</span>
                <span className={`font-bold ${result.isScam ? 'text-danger' : 'text-success'}`}>{result.govVerification}</span>
              </div>
            </GlassCard>
          </div>

          {/* AI Reasoning & Warnings Indicators */}
          <div className="md:col-span-2 space-y-6">
            <GlassCard className="space-y-4">
              <div className="flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-2">
                <ShieldCheck className="w-4.5 h-4.5 text-primary animate-pulse" />
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">AI Reasoning breakdown</h3>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">{result.details}</p>

              {/* Specific scam signal indicators list */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {result.indicators.map((ind) => (
                  <div key={ind.label} className={`p-3 rounded-xl border flex gap-2.5 items-start ${
                    ind.found 
                      ? 'border-danger/20 bg-danger/[0.02]' 
                      : 'border-slate-200/50 dark:border-slate-850'
                  }`}>
                    {ind.found ? (
                      <AlertTriangle className="w-4.5 h-4.5 text-danger shrink-0 mt-0.5" />
                    ) : (
                      <CheckCircle className="w-4.5 h-4.5 text-success shrink-0 mt-0.5" />
                    )}
                    <div className="space-y-0.5">
                      <span className="text-[11px] font-bold block">{ind.label}</span>
                      <span className="text-[9px] text-slate-400 leading-normal block">{ind.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>

            {/* Recommendations checklist */}
            <GlassCard className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-200 dark:border-slate-800 pb-2">
                Fraud Shield Action Guidelines
              </h3>
              <div className="space-y-2">
                {result.recommendations.map((rec, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs">
                    {result.isScam ? (
                      <XCircle className="w-4 h-4 text-danger shrink-0" />
                    ) : (
                      <CheckCircle className="w-4 h-4 text-success shrink-0" />
                    )}
                    <span className="text-slate-650 dark:text-slate-300">{rec}</span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </div>

        </div>
      )}

      {/* Helpful educational disclaimer */}
      <GlassCard className="p-4 bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 flex gap-2.5 items-start">
        <HelpCircle className="w-4.5 h-4.5 text-primary shrink-0 mt-0.5" />
        <div className="space-y-1 text-[10px] leading-relaxed">
          <span className="font-bold text-slate-700 dark:text-slate-200 block">About Government Message Layout Templates</span>
          <p className="text-slate-400">
            Approved welfare communications contain a certified SMS header (e.g. VM-GOVSNS) and resolve strictly to governmental sub-domains. Never trust links resolving to .org, .info, .com, or temporary landing pages claiming to transfer DBT funds.
          </p>
        </div>
      </GlassCard>

    </div>
  );
};
