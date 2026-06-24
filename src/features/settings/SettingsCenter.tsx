import React, { useState } from 'react';
import {
  Sun, Moon, LogOut, Key, Globe, Eye,
  ShieldCheck, Trash2, Copy, Check
} from 'lucide-react';
import { GlassCard } from '../../components/ui/GlassCard';
import { useTheme } from '../../contexts/ThemeContext';
import { useLanguage, type LanguageCode } from '../../contexts/LanguageContext';
import { useAuth } from '../../contexts/AuthContext';
import { useAccessibility } from '../../contexts/AccessibilityContext';
import { useToast } from '../../components/ui/Toast';

export const SettingsCenter: React.FC = () => {
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage } = useLanguage();
  const { logout, updateProfile } = useAuth();
  const {
    textScale, setTextScale,
    highContrast, setHighContrast,
    isSpeechEnabled, setIsSpeechEnabled,
    announce
  } = useAccessibility();
  const toast = useToast();

  // Developer states
  const [apiKey, setApiKey] = useState('');
  const [webhookUrl, setWebhookUrl] = useState('https://api.citizenportal.org/webhooks/benefits');
  const [isCopied, setIsCopied] = useState(false);
  const [testingWebhook, setTestingWebhook] = useState(false);

  // Preference states
  const [pushNotifs, setPushNotifs] = useState(true);
  const [biometricEnabled, setBiometricEnabled] = useState(false);

  const languages = [
    { code: 'en' as const, label: 'English' },
    { code: 'hi' as const, label: 'हिन्दी (Hindi)' },
    { code: 'bn' as const, label: 'বাংলা (Bengali)' },
    { code: 'ta' as const, label: 'தமிழ் (Tamil)' },
    { code: 'te' as const, label: 'తెలుగు (Telugu)' },
    { code: 'kn' as const, label: 'ಕನ್ನಡ (Kannada)' },
    { code: 'ml' as const, label: 'മലയാളം (Malayalam)' },
    { code: 'gu' as const, label: 'ગુજરાતી (Gujarati)' },
    { code: 'mr' as const, label: 'मराठी (Marathi)' },
    { code: 'pa' as const, label: 'ਪੰਜਾਬੀ (Punjabi)' },
    { code: 'or' as const, label: 'ଓଡ଼ିଆ (Odia)' },
    { code: 'ur' as const, label: 'اردو (Urdu)' },
  ];

  const handleGenerateKey = () => {
    const randomKey = `cb_live_${Array.from({ length: 32 }, () =>
      Math.floor(Math.random() * 16).toString(16)).join('')}`;
    setApiKey(randomKey);
    toast.success('Developer API Key generated successfully!');
    announce('A new developer API key has been generated.');
  };

  const handleCopyKey = () => {
    if (!apiKey) return;
    navigator.clipboard.writeText(apiKey);
    setIsCopied(true);
    toast.success('API Key copied to clipboard.');
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleTestWebhook = () => {
    if (!webhookUrl.trim()) {
      toast.error('Please enter a valid webhook URL.');
      return;
    }
    setTestingWebhook(true);
    setTimeout(() => {
      setTestingWebhook(false);
      toast.success('Test payload delivered! Status code: 200 OK');
    }, 1500);
  };

  const handleResetData = () => {
    if (window.confirm('Are you sure you want to reset your local profile data? This will revert to default settings.')) {
      updateProfile({
        fullName: 'Sandipan Karu',
        age: 34,
        income: 380000,
        state: 'West Bengal',
        category: 'OBC',
        disabilityStatus: 'None',
        dependents: 2,
        education: 'Graduate',
        occupation: 'Self-Employed',
        verifiedAadhaar: true,
        verifiedPAN: true,
        verifiedIncomeCert: false,
      });
      toast.success('Citizen profile reset to default configuration.');
      announce('Your profile data has been reset.');
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-extrabold tracking-tight">Settings Center</h2>
        <p className="text-xs text-slate-400">Configure your Citizen OS portal interface, regional preferences, and developer tools</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* Localization & Theme */}
        <div className="space-y-6">
          <GlassCard className="space-y-4 border border-slate-200/50 dark:border-slate-800/50">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-200 dark:border-slate-800 pb-2 flex items-center gap-1.5">
              <Globe className="w-4 h-4 text-primary" /> Appearance & Localization
            </h3>

            {/* Theme selector */}
            <div className="flex items-center justify-between py-1">
              <div>
                <span className="text-xs font-semibold block">Visual Theme</span>
                <span className="text-[10px] text-slate-400">Toggle dark and light styles</span>
              </div>
              <button
                onClick={() => {
                  toggleTheme();
                  announce(`Theme toggled to ${theme === 'dark' ? 'light' : 'dark'} mode`);
                }}
                className="flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-xl bg-primary/10 text-primary hover:bg-primary/20 transition-all"
              >
                {theme === 'light' ? (
                  <><Sun className="w-3.5 h-3.5" /> Light</>
                ) : (
                  <><Moon className="w-3.5 h-3.5" /> Dark</>
                )}
              </button>
            </div>

            {/* Language Selector */}
            <div className="flex items-center justify-between py-1 border-t border-slate-100 dark:border-slate-800/50 pt-3">
              <div>
                <span className="text-xs font-semibold block">Preferred Language</span>
                <span className="text-[10px] text-slate-400">12 native options supported</span>
              </div>
              <select
                value={language}
                onChange={e => {
                  const lang = e.target.value as LanguageCode;
                  setLanguage(lang);
                  announce(`System language set to ${e.target.selectedOptions[0].text}`);
                  toast.success(`Language set to ${languages.find(l => l.code === lang)?.label}`);
                }}
                className="bg-slate-100 dark:bg-slate-900 text-slate-800 dark:text-slate-100 text-xs px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-slate-800 outline-none cursor-pointer"
              >
                {languages.map(l => (
                  <option key={l.code} value={l.code}>{l.label}</option>
                ))}
              </select>
            </div>
          </GlassCard>

          {/* Accessibility Settings */}
          <GlassCard className="space-y-4 border border-slate-200/50 dark:border-slate-800/50">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-200 dark:border-slate-800 pb-2 flex items-center gap-1.5">
              <Eye className="w-4 h-4 text-secondary" /> Accessibility Controls (WCAG AAA)
            </h3>

            {/* Text scaling */}
            <div className="space-y-1.5">
              <span className="text-xs font-semibold block">Global Text Scaling</span>
              <div className="grid grid-cols-4 gap-1 bg-slate-100 dark:bg-slate-900 p-0.5 rounded-lg">
                {(['sm', 'md', 'lg', 'xl'] as const).map((sz) => (
                  <button
                    key={sz}
                    onClick={() => {
                      setTextScale(sz);
                      announce(`Text scaling changed to ${sz}`);
                    }}
                    className={`text-xs py-1 rounded capitalize font-semibold transition-all ${textScale === sz
                        ? 'bg-primary text-white shadow-xs'
                        : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
                      }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* High Contrast */}
            <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800/50 pt-3">
              <div>
                <span className="text-xs font-semibold block">High Contrast Mode</span>
                <span className="text-[10px] text-slate-400">Increase visual legibility</span>
              </div>
              <button
                onClick={() => {
                  setHighContrast(!highContrast);
                  announce(`High contrast toggled ${!highContrast ? 'on' : 'off'}`);
                }}
                className={`w-10 h-5 rounded-full p-0.5 transition-colors duration-200 ${highContrast ? 'bg-success' : 'bg-slate-300 dark:bg-slate-800'
                  }`}
              >
                <div className={`w-4 h-4 rounded-full bg-white transition-transform duration-200 ${highContrast ? 'translate-x-5' : 'translate-x-0'}`} />
              </button>
            </div>

            {/* Screen Reader Voice synthesis */}
            <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800/50 pt-3">
              <div>
                <span className="text-xs font-semibold block">Text-to-Speech Voice Guide</span>
                <span className="text-[10px] text-slate-400">System speaks active results aloud</span>
              </div>
              <button
                onClick={() => {
                  setIsSpeechEnabled(!isSpeechEnabled);
                  announce(`Speech assistance set to ${!isSpeechEnabled}`);
                }}
                className={`w-10 h-5 rounded-full p-0.5 transition-colors duration-200 ${isSpeechEnabled ? 'bg-primary' : 'bg-slate-300 dark:bg-slate-800'
                  }`}
              >
                <div className={`w-4 h-4 rounded-full bg-white transition-transform duration-200 ${isSpeechEnabled ? 'translate-x-5' : 'translate-x-0'}`} />
              </button>
            </div>
          </GlassCard>
        </div>

        {/* Developer API Setup */}
        <div className="space-y-6">
          <GlassCard className="space-y-4 border border-slate-200/50 dark:border-slate-800/50">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-200 dark:border-slate-800 pb-2 flex items-center gap-1.5">
              <Key className="w-4 h-4 text-amber-500" /> Developer Integrations
            </h3>

            {/* API Key Generation */}
            <div className="space-y-2">
              <div>
                <span className="text-xs font-semibold block">Government SDK API Token</span>
                <span className="text-[10px] text-slate-400">Generate credentials for direct data integrations</span>
              </div>

              {apiKey ? (
                <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-850 p-2 rounded-xl">
                  <span className="font-mono text-[9px] text-slate-400 truncate flex-1">{apiKey}</span>
                  <button
                    onClick={handleCopyKey}
                    className="p-1 hover:bg-slate-200 dark:hover:bg-slate-800 rounded text-slate-400 hover:text-slate-200"
                    title="Copy API Token"
                  >
                    {isCopied ? <Check className="w-3.5 h-3.5 text-success" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              ) : (
                <button
                  onClick={handleGenerateKey}
                  className="bg-primary hover:brightness-110 text-white text-xs font-semibold px-4 py-2 rounded-xl shadow-md transition-all cursor-pointer"
                >
                  Generate Private API Token
                </button>
              )}
            </div>

            {/* Webhook Endpoint */}
            <div className="space-y-2 border-t border-slate-100 dark:border-slate-800/50 pt-3">
              <div>
                <span className="text-xs font-semibold block">Welfare Event Webhook Endpoint</span>
                <span className="text-[10px] text-slate-400">Receive JSON alerts on scheme state transitions</span>
              </div>
              <input
                type="text"
                value={webhookUrl}
                onChange={e => setWebhookUrl(e.target.value)}
                className="w-full bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-2.5 rounded-xl text-xs outline-none text-slate-800 dark:text-slate-100 font-mono"
              />
              <button
                onClick={handleTestWebhook}
                disabled={testingWebhook}
                className="text-[10px] font-semibold text-secondary hover:underline disabled:opacity-50"
              >
                {testingWebhook ? 'Delivering test request...' : 'Test Webhook Connection'}
              </button>
            </div>
          </GlassCard>

          {/* Account Settings & Privacy Controls */}
          <GlassCard className="space-y-4 border border-slate-200/50 dark:border-slate-800/50">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-200 dark:border-slate-800 pb-2 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-500" /> Account Settings & Privacy
            </h3>

            {/* Push Notifications */}
            <div className="flex items-center justify-between py-1">
              <div>
                <span className="text-xs font-semibold block">Push Scheme Updates</span>
                <span className="text-[10px] text-slate-400">Receive instant browser updates</span>
              </div>
              <button
                onClick={() => setPushNotifs(!pushNotifs)}
                className={`w-10 h-5 rounded-full p-0.5 transition-colors duration-200 ${pushNotifs ? 'bg-primary' : 'bg-slate-300 dark:bg-slate-800'
                  }`}
              >
                <div className={`w-4 h-4 rounded-full bg-white transition-transform duration-200 ${pushNotifs ? 'translate-x-5' : 'translate-x-0'}`} />
              </button>
            </div>

            {/* Biometric Sign-In */}
            <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800/50 pt-3">
              <div>
                <span className="text-xs font-semibold block">Biometric Authentication</span>
                <span className="text-[10px] text-slate-400">Unlock with biometric sensors</span>
              </div>
              <button
                onClick={() => setBiometricEnabled(!biometricEnabled)}
                className={`w-10 h-5 rounded-full p-0.5 transition-colors duration-200 ${biometricEnabled ? 'bg-primary' : 'bg-slate-300 dark:bg-slate-800'
                  }`}
              >
                <div className={`w-4 h-4 rounded-full bg-white transition-transform duration-200 ${biometricEnabled ? 'translate-x-5' : 'translate-x-0'}`} />
              </button>
            </div>

            {/* Reset / Data Deletion */}
            <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800/50 pt-3">
              <div>
                <span className="text-xs font-semibold block">Clear Local Sandbox Caches</span>
                <span className="text-[10px] text-slate-400">Revert profile data back to Sandipan Karu</span>
              </div>
              <button
                onClick={handleResetData}
                className="flex items-center gap-1 bg-danger/10 hover:bg-danger/25 text-danger text-xs font-semibold px-3.5 py-1.5 rounded-xl transition-all cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" /> Clear Profile
              </button>
            </div>

            {/* Logout */}
            <div className="flex items-center justify-between border-t border-slate-100 dark:border-slate-800/50 pt-3">
              <div>
                <span className="text-xs font-semibold block">End Operating Session</span>
                <span className="text-[10px] text-slate-400">Securely sign out of current node</span>
              </div>
              <button
                onClick={logout}
                className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold px-4 py-1.5 rounded-xl hover:brightness-95 hover:text-danger hover:border-danger/30 transition-all cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5 text-danger" /> Sign Out
              </button>
            </div>
          </GlassCard>
        </div>

      </div>
    </div>
  );
};
