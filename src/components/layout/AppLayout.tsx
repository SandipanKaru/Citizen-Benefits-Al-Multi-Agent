import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link, Outlet } from 'react-router-dom';
import {
  Menu, X, Sun, Moon, Search, Cpu, User, FileText, BookOpen,
  Briefcase, CheckCircle, ShieldAlert, BookMarked, Bell, Settings,
  LogOut, Accessibility, Sparkles, AlertTriangle, CheckSquare
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { useLanguage, type LanguageCode } from '../../contexts/LanguageContext';
import { useAccessibility } from '../../contexts/AccessibilityContext';
import { CommandPalette } from '../ui/CommandPalette';

interface AppLayoutProps {
  children?: React.ReactNode;
}

export const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const {
    textScale, setTextScale,
    highContrast, setHighContrast,
    isSpeechEnabled, setIsSpeechEnabled,
    announce
  } = useAccessibility();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [cmdPaletteOpen, setCmdPaletteOpen] = useState(false);
  const [accessMenuOpen, setAccessMenuOpen] = useState(false);

  // Ctrl+K key listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        setCmdPaletteOpen(true);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const navItems = [
    { path: '/dashboard', label: t('dashboard'), icon: <Cpu className="w-5 h-5" /> },
    { path: '/control-center', label: t('controlCenter'), icon: <Sparkles className="w-5 h-5 text-amber-500 animate-pulse" /> },
    { path: '/workspace', label: t('workspace'), icon: <Briefcase className="w-5 h-5 text-primary" /> },
    { path: '/profile', label: t('profile'), icon: <User className="w-5 h-5" /> },
    { path: '/schemes', label: t('schemes'), icon: <BookOpen className="w-5 h-5" /> },
    { path: '/documents', label: t('documents'), icon: <FileText className="w-5 h-5" /> },
    { path: '/builder', label: t('builder'), icon: <CheckSquare className="w-5 h-5" /> },
    { path: '/tracker', label: t('tracker'), icon: <CheckCircle className="w-5 h-5" /> },
    { path: '/fraud', label: t('fraud'), icon: <ShieldAlert className="w-5 h-5 text-danger" /> },
    { path: '/knowledge', label: t('knowledge'), icon: <BookMarked className="w-5 h-5" /> },
    { path: '/settings', label: t('settings'), icon: <Settings className="w-5 h-5" /> },
  ];

  const mockNotifications = [
    {
      id: 1,
      type: 'warning',
      title: 'Missing Document Required',
      desc: 'Income Certificate is required to complete eligibility check for Old Age Pension Scheme.',
      actionLink: '/documents',
      time: '12m ago',
    },
    {
      id: 2,
      type: 'success',
      title: 'New Scheme Matches Found',
      desc: 'Based on your recent profile updates, 2 new welfare programs matching SC/ST quotas are open.',
      actionLink: '/schemes',
      time: '1h ago',
    },
    {
      id: 3,
      type: 'info',
      title: 'Application Status Update',
      desc: 'Your Student Credit Card verification file was forwarded to the District Higher Education Officer.',
      actionLink: '/tracker',
      time: '3h ago',
    },
    {
      id: 4,
      type: 'danger',
      title: 'Renewal Warning',
      desc: 'Your State Health Ayushman Bharat Pradhan Mantri Jan Arogya Yojana (AB PM-JAY) eligibility token will lapse in 24 days. Resubmit income cert.',
      actionLink: '/documents',
      time: '1d ago',
    },
  ];

  return (
    <div className="min-h-screen flex bg-bg-light dark:bg-bg-dark text-slate-800 dark:text-slate-100 font-sans transition-colors duration-300">

      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* SIDEBAR */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-40 w-64 border-r border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/60 backdrop-blur-md flex flex-col justify-between transform transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
      >
        <div>
          {/* Logo */}
          <div className="h-16 flex items-center justify-between px-6 border-b border-slate-200 dark:border-slate-800">
            <Link to="/dashboard" className="flex items-center gap-2" onClick={() => setSidebarOpen(false)}>
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-primary to-secondary flex items-center justify-center text-white font-bold text-lg shadow-md shadow-primary/20">
                C
              </div>
              <div>
                <h1 className="font-extrabold text-sm tracking-tight bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  CitizenBenefits AI
                </h1>
                <span className="block text-[8px] font-mono text-slate-400 -mt-1">
                  Multi-Agent OS v4.3
                </span>
              </div>
            </Link>
            <button className="lg:hidden p-1 text-slate-400 hover:text-slate-200" onClick={() => setSidebarOpen(false)}>
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="p-4 flex flex-col gap-1 overflow-y-auto max-h-[calc(100vh-10rem)]">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={() => setSidebarOpen(false)}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${isActive
                      ? 'bg-primary text-white shadow-lg shadow-primary/20'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50'
                    }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        {/* User profile actions */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-2">
          <div className="flex items-center gap-3 px-2 py-1.5 rounded-xl">
            <div className="w-9 h-9 rounded-full bg-primary/20 flex items-center justify-center text-primary font-semibold text-sm">
              {user?.fullName.split(' ').map((n) => n[0]).join('')}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold truncate text-slate-700 dark:text-slate-200">
                {user?.fullName}
              </p>
              <p className="text-[10px] text-slate-400 truncate font-mono">
                {user?.state} Citizen
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              logout();
              navigate('/');
            }}
            className="w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm text-danger hover:bg-danger/10 transition-colors"
          >
            <LogOut className="w-5 h-5" />
            <span>{t('logout')}</span>
          </button>
        </div>
      </aside>

      {/* MAIN CONTAINER */}
      <div className="flex-1 flex flex-col lg:pl-64 min-w-0">

        {/* HEADER */}
        <header className="h-16 border-b border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-[#0F172A]/70 backdrop-blur-md sticky top-0 z-30 flex items-center justify-between px-6">

          {/* Header left */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Ctrl+K Search button */}
            <button
              onClick={() => setCmdPaletteOpen(true)}
              className="hidden sm:flex items-center gap-3 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-primary/50 text-slate-400 px-4 py-1.5 rounded-full text-xs transition-colors"
            >
              <Search className="w-4 h-4" />
              <span>Search dashboard (Ctrl+K)...</span>
              <kbd className="font-mono text-[9px] bg-slate-200 dark:bg-slate-800 px-1 py-0.5 rounded text-slate-500">
                Ctrl+K
              </kbd>
            </button>
          </div>

          {/* Header right */}
          <div className="flex items-center gap-2">

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all"
              title="Toggle Light/Dark Theme"
            >
              {theme === 'dark' ? <Sun className="w-5 h-5 text-amber-500" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Language Selector */}
            <select
              value={language}
              onChange={(e) => {
                setLanguage(e.target.value as LanguageCode);
                announce(`Language changed to ${e.target.selectedOptions[0].text}`);
              }}
              className="bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 text-xs px-2 py-1.5 rounded-xl outline-none cursor-pointer"
            >
              <option value="en">English</option>
              <option value="hi">हिन्दी (Hindi)</option>
              <option value="bn">বাংলা (Bengali)</option>
              <option value="ta">தமிழ் (Tamil)</option>
              <option value="te">తెలుగు (Telugu)</option>
              <option value="mr">मराठी (Marathi)</option>
              <option value="gu">ગુજરાતી (Gujarati)</option>
              <option value="kn">ಕನ್ನಡ (Kannada)</option>
              <option value="ml">മലയാളം (Malayalam)</option>
              <option value="pa">ਪੰਜਾਬੀ (Punjabi)</option>
              <option value="or">ଓଡ଼ିଆ (Odia)</option>
              <option value="ur">اردو (Urdu)</option>
            </select>

            {/* Accessibility Quick Menu */}
            <div className="relative">
              <button
                onClick={() => setAccessMenuOpen(!accessMenuOpen)}
                className={`p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition-all ${accessMenuOpen ? 'bg-slate-100 dark:bg-slate-800' : ''
                  }`}
                title="Accessibility Panel"
              >
                <Accessibility className="w-5 h-5 text-primary" />
              </button>

              {accessMenuOpen && (
                <>
                  <div className="fixed inset-0 z-40" onClick={() => setAccessMenuOpen(false)} />
                  <div className="absolute right-0 mt-2 w-56 rounded-xl border glass-panel-heavy shadow-2xl p-4 z-50 flex flex-col gap-3">
                    <h3 className="font-semibold text-xs text-slate-400 uppercase tracking-wider">
                      Accessibility Tools
                    </h3>

                    {/* Text Scaling */}
                    <div className="flex flex-col gap-1.5">
                      <span className="text-xs font-semibold">Text Scaling:</span>
                      <div className="grid grid-cols-4 gap-1 bg-slate-100 dark:bg-slate-900 p-0.5 rounded-lg">
                        {(['sm', 'md', 'lg', 'xl'] as const).map((sz) => (
                          <button
                            key={sz}
                            onClick={() => {
                              setTextScale(sz);
                              announce(`Text size set to ${sz}`);
                            }}
                            className={`text-xs py-1 rounded capitalize font-medium ${textScale === sz
                                ? 'bg-primary text-white shadow-xs'
                                : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-100'
                              }`}
                          >
                            {sz}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* High Contrast */}
                    <div className="flex items-center justify-between border-t border-slate-200 dark:border-slate-800 pt-2.5">
                      <span className="text-xs font-semibold">High Contrast:</span>
                      <button
                        onClick={() => {
                          setHighContrast(!highContrast);
                          announce(`High contrast set to ${!highContrast}`);
                        }}
                        className={`w-10 h-5 rounded-full p-0.5 transition-colors duration-200 ${highContrast ? 'bg-success' : 'bg-slate-300 dark:bg-slate-800'
                          }`}
                      >
                        <div
                          className={`w-4 h-4 rounded-full bg-white transition-transform duration-200 ${highContrast ? 'translate-x-5' : 'translate-x-0'
                            }`}
                        />
                      </button>
                    </div>

                    {/* Speech Reader */}
                    <div className="flex items-center justify-between border-t border-slate-200 dark:border-slate-800 pt-2.5">
                      <span className="text-xs font-semibold">Voice Assistance:</span>
                      <button
                        onClick={() => {
                          setIsSpeechEnabled(!isSpeechEnabled);
                          announce(`Speech assistance set to ${!isSpeechEnabled}`);
                        }}
                        className={`w-10 h-5 rounded-full p-0.5 transition-colors duration-200 ${isSpeechEnabled ? 'bg-primary' : 'bg-slate-300 dark:bg-slate-800'
                          }`}
                      >
                        <div
                          className={`w-4 h-4 rounded-full bg-white transition-transform duration-200 ${isSpeechEnabled ? 'translate-x-5' : 'translate-x-0'
                            }`}
                        />
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Smart Notification Trigger */}
            <button
              onClick={() => setNotifOpen(true)}
              className="p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl relative transition-all"
              title="Notifications"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-danger rounded-full animate-pulse" />
            </button>
          </div>
        </header>

        {/* PAGE CONTENT CONTAINER */}
        <main className="flex-1 p-6 overflow-y-auto">
          <div className="max-w-6xl mx-auto space-y-6">
            {children || <Outlet />}
          </div>
        </main>
      </div>

      {/* NOTIFICATIONS DRAWER */}
      {notifOpen && (
        <>
          <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-50" onClick={() => setNotifOpen(false)} />
          <aside className="fixed top-0 bottom-0 right-0 z-50 w-96 border-l border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-950/80 backdrop-blur-lg flex flex-col justify-between shadow-2xl p-6 animate-in slide-in-from-right duration-300">
            <div className="space-y-6 flex-1 overflow-y-auto pr-1">
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
                <div className="flex items-center gap-2">
                  <Bell className="w-5 h-5 text-primary" />
                  <h2 className="text-lg font-bold">AI Smart Notifications</h2>
                </div>
                <button
                  onClick={() => setNotifOpen(false)}
                  className="p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-100"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Alert list */}
              <div className="flex flex-col gap-4">
                {mockNotifications.map((notif) => (
                  <div
                    key={notif.id}
                    className={`p-4 rounded-xl border text-sm flex gap-3 cursor-pointer hover:scale-[1.01] transition-transform ${notif.type === 'warning'
                        ? 'border-warning/30 bg-warning/5 dark:bg-warning/10'
                        : notif.type === 'success'
                          ? 'border-success/30 bg-success/5 dark:bg-success/10'
                          : notif.type === 'danger'
                            ? 'border-danger/30 bg-danger/5 dark:bg-danger/10'
                            : 'border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50'
                      }`}
                    onClick={() => {
                      navigate(notif.actionLink);
                      setNotifOpen(false);
                    }}
                  >
                    <div className="mt-0.5">
                      {notif.type === 'warning' && <AlertTriangle className="w-5 h-5 text-warning" />}
                      {notif.type === 'success' && <CheckCircle className="w-5 h-5 text-success" />}
                      {notif.type === 'danger' && <AlertTriangle className="w-5 h-5 text-danger" />}
                      {notif.type === 'info' && <Cpu className="w-5 h-5 text-primary" />}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-slate-800 dark:text-slate-200">
                          {notif.title}
                        </span>
                        <span className="text-[10px] text-slate-400 font-mono">
                          {notif.time}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                        {notif.desc}
                      </p>
                      <span className="text-[10px] text-primary dark:text-secondary font-semibold block mt-2">
                        Resolve issue &rarr;
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="border-t border-slate-200 dark:border-slate-800 pt-4 mt-4">
              <button
                onClick={() => {
                  navigate('/notifications');
                  setNotifOpen(false);
                }}
                className="w-full text-center text-xs font-semibold py-2.5 rounded-xl bg-slate-100 dark:bg-slate-950 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-900 transition-colors"
              >
                View all notifications settings
              </button>
            </div>
          </aside>
        </>
      )}

      {/* Global Command Palette dialog */}
      <CommandPalette isOpen={cmdPaletteOpen} onClose={() => setCmdPaletteOpen(false)} />
    </div>
  );
};
