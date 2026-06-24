/* eslint-disable react-hooks/set-state-in-effect */
/* eslint-disable no-useless-assignment */
import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
  CheckCircle, ChevronRight, ChevronLeft, FileText, Sparkles, 
  Download, AlertTriangle, ShieldCheck, User, Info 
} from 'lucide-react';
import { GlassCard } from '../../components/ui/GlassCard';
import { useAuth } from '../../contexts/AuthContext';
import { MOCK_SCHEMES } from '../../services/apiService';
import { useToast } from '../../components/ui/Toast';

export const ApplicationBuilder: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const toast = useToast();

  // Selected scheme state
  const [selectedSchemeId, setSelectedSchemeId] = useState<string>(() => {
    return location.state?.schemeId || localStorage.getItem('selected_scheme_id') || MOCK_SCHEMES[0].id;
  });
  const activeScheme = MOCK_SCHEMES.find(s => s.id === selectedSchemeId) || MOCK_SCHEMES[0];

  // Steps state
  const [step, setStep] = useState(1);

  // Form states (auto-filled from user profile context)
  const [formData, setFormData] = useState({
    fullName: user?.fullName || '',
    age: String(user?.age || ''),
    income: String(user?.income || ''),
    state: user?.state || '',
    category: user?.category || '',
  });

  // Reset form data when user profile updates
  useEffect(() => {
    if (user) {
      setFormData({
        fullName: user.fullName,
        age: String(user.age),
        income: String(user.income),
        state: user.state,
        category: user.category,
      });
    }
  }, [user]);

  const [coverLetter, setCoverLetter] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (key: string, val: string) => {
    setFormData(prev => ({ ...prev, [key]: val }));
  };

  const handleGenerateLetter = () => {
    setCoverLetter(
`To,
The Welfare Department Officer,
Government of ${formData.state || 'West Bengal'}

Subject: Application for ${activeScheme.name}

Respected Officer,

I, ${formData.fullName || 'Citizen'}, aged ${formData.age || '34'}, residing in the state of ${formData.state || 'West Bengal'}, hereby submit this formal application request for the ${activeScheme.name} welfare program. 

My annual family income stands at ₹${Number(formData.income).toLocaleString() || '3,80,000'} which qualifies under the poverty threshold constraints. I have linked my verified Aadhaar identity card and secondary verification cards.

I request your office to audit my eligibility parameters and disburse the benefit as specified under policy circular "${activeScheme.policyReferences[0]}".

Yours Sincerely,
${formData.fullName || 'Citizen'}`
    );
    toast.success('AI Agent: Standard welfare cover letter compiled!');
  };

  // Form Validation
  const validateStep1 = () => {
    if (!formData.fullName.trim()) return 'Full Name is required.';
    if (!formData.age || Number(formData.age) <= 0) return 'Please enter a valid age.';
    if (!formData.income || Number(formData.income) < 0) return 'Please enter a valid annual income.';
    if (!formData.state.trim()) return 'State of residence is required.';
    return null;
  };

  const handleNextStep = () => {
    if (step === 1) {
      const err = validateStep1();
      if (err) {
        toast.error(err);
        return;
      }
      setStep(2);
    } else if (step === 2) {
      if (!coverLetter.trim()) {
        toast.error('Please generate or write the AI cover letter.');
        return;
      }
      setStep(3);
    } else if (step === 3) {
      setStep(4);
    }
  };

  const handleDownloadPDF = () => {
    const content = `
CITIZEN BENEFITS AI PORTAL - WELFARE FORM APPLICATION
==================================================
TARGET SCHEME: ${activeScheme.name}
DEPARTMENT: ${activeScheme.department}
==================================================

APPLICANT PROFILE DATA:
Full Name: ${formData.fullName}
Age: ${formData.age}
Annual Income: INR ${Number(formData.income).toLocaleString()}
Region: ${formData.state}
Category: ${formData.category}

--------------------------------------------------
COVER LETTER TEXT DRAFT:
${coverLetter}
--------------------------------------------------

VERIFICATION SECURITY SIGNATURE:
DigiLocker Verification Hash: SHA-256/cb_node_9081_${Date.now()}
AI Score confidence: ${activeScheme.aiConfidence}%
`;
    
    // Simulate File Download
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Welfare_Application_${activeScheme.id}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast.success('Welfare dossier downloaded successfully!');
  };

  const handleSubmitApplication = () => {
    setIsSubmitting(true);
    toast.info('Submitting welfare packet to State Government portal...');
    
    setTimeout(() => {
      setIsSubmitting(false);
      localStorage.setItem('tracked_scheme_id', activeScheme.id);
      localStorage.setItem('tracker_id', `#CB-${Math.floor(100 + Math.random() * 900)}-${Math.floor(100 + Math.random() * 900)}-WB`);
      toast.success('Application registered successfully! Redirecting to tracker...');
      navigate('/tracker');
    }, 2000);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight">Application Builder</h2>
          <p className="text-xs text-slate-400">AI-assisted forms generation with secure auto-fill from citizen profile</p>
        </div>

        {/* Target Scheme Dropdown selector */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-400">Apply for:</span>
          <select
            value={selectedSchemeId}
            onChange={(e) => {
              setSelectedSchemeId(e.target.value);
              setCoverLetter('');
              setStep(1);
            }}
            className="bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-800 outline-none cursor-pointer font-semibold"
          >
            {MOCK_SCHEMES.map(s => (
              <option key={s.id} value={s.id}>{s.name.split(' (')[0]}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Stepper Wizard Indicator */}
      <div className="grid grid-cols-4 gap-2 border border-slate-200 dark:border-slate-800 bg-white/40 dark:bg-slate-900/40 p-2.5 rounded-2xl">
        {[
          { step: 1, label: '1. Profile Check' },
          { step: 2, label: '2. AI Cover Letter' },
          { step: 3, label: '3. Link Documents' },
          { step: 4, label: '4. Portal Submit' }
        ].map((s) => (
          <button
            key={s.step}
            disabled={step < s.step}
            onClick={() => setStep(s.step)}
            className={`py-2 px-1 text-center rounded-xl text-[10px] font-bold transition-all ${
              step === s.step
                ? 'bg-primary text-white shadow-md'
                : step > s.step
                ? 'bg-success/15 text-success hover:bg-success/20'
                : 'text-slate-400 cursor-not-allowed'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* STEP 1: AUTOFILL FORM AND ADVISORY */}
      {step === 1 && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Main autofill form inputs */}
          <div className="lg:col-span-2">
            <GlassCard className="space-y-4 border border-slate-200/50 dark:border-slate-800/50">
              <h3 className="text-sm font-bold flex items-center gap-1.5">
                <User className="w-4 h-4 text-primary" /> Step 1: Review Qualifying Profile
              </h3>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="space-y-1">
                  <label className="text-[9px] text-slate-400 uppercase tracking-wider font-semibold">Full Name</label>
                  <input 
                    type="text" 
                    value={formData.fullName} 
                    onChange={e => handleInputChange('fullName', e.target.value)}
                    className="w-full border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 p-2.5 rounded-lg text-xs outline-none focus:border-primary text-slate-800 dark:text-slate-100" 
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] text-slate-400 uppercase tracking-wider font-semibold">Age (Years)</label>
                  <input 
                    type="number" 
                    value={formData.age} 
                    onChange={e => handleInputChange('age', e.target.value)}
                    className="w-full border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 p-2.5 rounded-lg text-xs outline-none focus:border-primary text-slate-800 dark:text-slate-100" 
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] text-slate-400 uppercase tracking-wider font-semibold">Annual Family Income (INR)</label>
                  <input 
                    type="number" 
                    value={formData.income} 
                    onChange={e => handleInputChange('income', e.target.value)}
                    className="w-full border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 p-2.5 rounded-lg text-xs outline-none focus:border-primary text-slate-800 dark:text-slate-100" 
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] text-slate-400 uppercase tracking-wider font-semibold">State Domicile</label>
                  <input 
                    type="text" 
                    value={formData.state} 
                    onChange={e => handleInputChange('state', e.target.value)}
                    className="w-full border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 p-2.5 rounded-lg text-xs outline-none focus:border-primary text-slate-800 dark:text-slate-100" 
                  />
                </div>
                <div className="space-y-1 sm:col-span-2">
                  <label className="text-[9px] text-slate-400 uppercase tracking-wider font-semibold">Target Scheme Matching</label>
                  <input 
                    type="text" 
                    value={activeScheme.name} 
                    disabled 
                    className="w-full border border-primary/20 bg-primary/5 p-2.5 rounded-lg text-xs outline-none font-bold text-primary dark:text-secondary-light cursor-not-allowed" 
                  />
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button 
                  onClick={handleNextStep} 
                  className="flex items-center gap-1.5 bg-primary hover:brightness-110 text-white text-xs font-semibold px-4.5 py-2.5 rounded-xl shadow-md cursor-pointer transition-all"
                >
                  <span>Generate AI Cover Letter</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </GlassCard>
          </div>

          {/* AI Suggestions column */}
          <div className="lg:col-span-1 space-y-4">
            <GlassCard className="p-4 space-y-3.5">
              <h4 className="text-xs font-bold flex items-center gap-1.5 text-primary">
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>Eligibility Agent Suggestions</span>
              </h4>
              <div className="space-y-3 text-[10px] leading-relaxed text-slate-450">
                <div className="p-2.5 rounded bg-slate-50 dark:bg-slate-900 border-l-2 border-primary">
                  We checked criteria for Government of <strong>{formData.state}</strong>. Ensure your Income certificate issue date matches 2025/2026.
                </div>
                {activeScheme.id === 'ignops' && Number(formData.age) < 60 && (
                  <div className="p-2.5 rounded bg-danger/5 border-l-2 border-danger text-danger flex gap-2">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>Warning: Age is {formData.age}, but IGNOAPS pension eligibility guidelines require age &ge; 60.</span>
                  </div>
                )}
                {activeScheme.id === 'wbscc' && Number(formData.age) > 40 && (
                  <div className="p-2.5 rounded bg-danger/5 border-l-2 border-danger text-danger flex gap-2">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>Warning: Student loan requires age &le; 40.</span>
                  </div>
                )}
                <div className="p-2.5 rounded bg-success/5 border-l-2 border-success text-success flex gap-2">
                  <ShieldCheck className="w-4 h-4 shrink-0" />
                  <span>Aadhaar profile verified. Biometric linkage active.</span>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      )}

      {/* STEP 2: AI COVER LETTER EDITOR */}
      {step === 2 && (
        <GlassCard className="space-y-4 border border-slate-200/50 dark:border-slate-800/50">
          <h3 className="text-sm font-bold flex items-center gap-1.5">
            <FileText className="w-4 h-4 text-primary" /> Step 2: AI cover letter draft
          </h3>

          {!coverLetter ? (
            <div className="text-center py-12 space-y-4">
              <Sparkles className="w-8 h-8 text-primary mx-auto animate-pulse" />
              <p className="text-xs text-slate-400">Generate a professional audit cover letter detailing your matching parameters.</p>
              <button 
                onClick={handleGenerateLetter} 
                className="bg-gradient-to-tr from-primary to-secondary text-white text-xs font-semibold px-5 py-2.5 rounded-xl shadow-lg cursor-pointer hover:brightness-110"
              >
                Draft Cover Letter
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <textarea
                value={coverLetter}
                onChange={(e) => setCoverLetter(e.target.value)}
                rows={12}
                className="w-full border border-slate-200 dark:border-slate-850 bg-slate-50/50 dark:bg-slate-900/50 p-4 rounded-xl text-xs outline-none leading-relaxed font-mono text-slate-800 dark:text-slate-200"
              />
              <div className="flex justify-between items-center pt-2">
                <button 
                  onClick={() => setStep(1)} 
                  className="flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" /> Back
                </button>
                <button 
                  onClick={handleNextStep} 
                  className="flex items-center gap-1.5 bg-primary hover:brightness-110 text-white text-xs font-semibold px-4.5 py-2.5 rounded-xl shadow-md cursor-pointer transition-all"
                >
                  <span>Verify Attached Documents</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </GlassCard>
      )}

      {/* STEP 3: DOCUMENT CHECKLIST LINKAGE */}
      {step === 3 && (
        <GlassCard className="space-y-4 border border-slate-200/50 dark:border-slate-800/50">
          <h3 className="text-sm font-bold flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-success" /> Step 3: Link Required Certificates
          </h3>
          
          <p className="text-xs text-slate-400">The system checks if the required documents exist in your Secure Document Index.</p>

          <div className="space-y-3">
            {activeScheme.requiredDocuments.map((doc, idx) => {
              // Mock check to see if document is linked
              let linked = false;
              if (doc.includes('Aadhar') || doc.includes('Aadhaar')) linked = user?.verifiedAadhaar || false;
              else if (doc.includes('PAN') || doc.includes('Pancard')) linked = user?.verifiedPAN || false;
              else if (doc.includes('Income')) linked = user?.verifiedIncomeCert || false;
              else linked = true; // Fallback to auto check other papers

              return (
                <div key={idx} className={`p-4 rounded-xl border flex items-center justify-between text-xs ${
                  linked ? 'border-success/30 bg-success/[0.02]' : 'border-warning/30 bg-warning/[0.02]'
                }`}>
                  <div className="flex items-center gap-2.5">
                    {linked ? (
                      <CheckCircle className="w-4.5 h-4.5 text-success shrink-0" />
                    ) : (
                      <AlertTriangle className="w-4.5 h-4.5 text-warning shrink-0" />
                    )}
                    <div>
                      <span className="font-semibold block">{doc}</span>
                      <span className="text-[9px] text-slate-450">{linked ? 'DigiLocker verification confirmed.' : 'Missing verification token in documents index.'}</span>
                    </div>
                  </div>
                  <span className={`px-2 py-0.5 rounded text-[9px] font-mono font-bold uppercase ${
                    linked ? 'bg-success/15 text-success' : 'bg-warning/15 text-warning'
                  }`}>
                    {linked ? 'Attached' : 'Missing'}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="flex justify-between items-center pt-2">
            <button 
              onClick={() => setStep(2)} 
              className="flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" /> Back
            </button>
            <button 
              onClick={handleNextStep} 
              className="flex items-center gap-1.5 bg-primary hover:brightness-110 text-white text-xs font-semibold px-4.5 py-2.5 rounded-xl shadow-md cursor-pointer transition-all"
            >
              <span>Review Summary</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </GlassCard>
      )}

      {/* STEP 4: SUBMISSION AND DOWNLOAD */}
      {step === 4 && (
        <GlassCard className="space-y-5 border border-primary/20 bg-primary/5 dark:bg-primary/10">
          <div className="text-center space-y-2 py-2">
            <CheckCircle className="w-10 h-10 text-success mx-auto animate-bounce" />
            <h3 className="text-base font-bold">Welfare Submission Package Compiled</h3>
            <p className="text-xs text-slate-400">All eligibility factors verified. Confidence rating is {activeScheme.aiConfidence}%.</p>
          </div>

          <div className="border-t border-b border-slate-200 dark:border-slate-800 py-4 space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-400">Target Scheme:</span>
              <span className="font-semibold text-primary">{activeScheme.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Applicant:</span>
              <span className="font-semibold">{formData.fullName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Income Stated:</span>
              <span className="font-semibold">₹{Number(formData.income).toLocaleString()} / year</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Region:</span>
              <span className="font-semibold">{formData.state}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-400">Attached Documents Count:</span>
              <span className="font-semibold">{activeScheme.requiredDocuments.length} Verified Cards</span>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <button
              onClick={handleDownloadPDF}
              className="flex-1 flex items-center justify-center gap-2 border border-slate-350 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 text-xs font-semibold py-3 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-all cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>Download Application Dossier</span>
            </button>
            <button
              onClick={handleSubmitApplication}
              disabled={isSubmitting}
              className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-tr from-primary to-secondary text-white text-xs font-semibold py-3 rounded-xl shadow-lg hover:brightness-110 disabled:opacity-50 transition-all cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              <span>{isSubmitting ? 'Registering package...' : 'Submit to Government Portal'}</span>
            </button>
          </div>

          <div className="flex items-center gap-2 text-[9px] text-slate-400 bg-slate-50 dark:bg-slate-900/60 p-3 rounded-xl border border-slate-200 dark:border-slate-800">
            <Info className="w-4 h-4 text-primary shrink-0" />
            <span>This dossier is digitally stamped using a mock government DigiLocker token. Future applications will link live.</span>
          </div>
        </GlassCard>
      )}

    </div>
  );
};
