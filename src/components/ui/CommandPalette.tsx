/* eslint-disable react-hooks/set-state-in-effect */
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Terminal, Moon, Sun, Settings, User, ShieldAlert, Cpu, Eye, FileText, BookOpen } from 'lucide-react';
import { useTheme } from '../../contexts/ThemeContext';
import { useAccessibility } from '../../contexts/AccessibilityContext';
import { useAgents } from '../../contexts/AgentContext';

interface CommandItem {
  icon: React.ReactNode;
  label: string;
  category: string;
  action: () => void;
  keywords: string;
}

export const CommandPalette: React.FC<{ isOpen: boolean; onClose: () => void }> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const { toggleTheme, theme } = useTheme();
  const { setHighContrast, highContrast } = useAccessibility();
  const { startOrchestration } = useAgents();
  const [search, setSearch] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      setSearch('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  const commands: CommandItem[] = [
    {
      icon: <Cpu className="w-4 h-4 text-primary" />,
      label: 'Navigate to Dashboard',
      category: 'Navigation',
      action: () => { navigate('/dashboard'); onClose(); },
      keywords: 'dashboard home overview metrics',
    },
    {
      icon: <Terminal className="w-4 h-4 text-secondary" />,
      label: 'Navigate to AI Control Center',
      category: 'Navigation',
      action: () => { navigate('/control-center'); onClose(); },
      keywords: 'control center orchestration health load cpu memory queue',
    },
    {
      icon: <FileText className="w-4 h-4 text-purple-500" />,
      label: 'Navigate to AI Workspace',
      category: 'Navigation',
      action: () => { navigate('/workspace'); onClose(); },
      keywords: 'workspace collaborative chat panels reasoning memory',
    },
    {
      icon: <User className="w-4 h-4 text-teal-500" />,
      label: 'Navigate to Citizen Profile',
      category: 'Navigation',
      action: () => { navigate('/profile'); onClose(); },
      keywords: 'profile citizen age income settings dependents occupation',
    },
    {
      icon: <BookOpen className="w-4 h-4 text-amber-500" />,
      label: 'Navigate to Government Schemes Explorer',
      category: 'Navigation',
      action: () => { navigate('/schemes'); onClose(); },
      keywords: 'schemes eligibility explorer compare apply',
    },
    {
      icon: <ShieldAlert className="w-4 h-4 text-danger" />,
      label: 'Navigate to Fraud Detection Center',
      category: 'Navigation',
      action: () => { navigate('/fraud'); onClose(); },
      keywords: 'fraud scanner scam verification messages whatsapp sms audit',
    },
    {
      icon: <Settings className="w-4 h-4 text-slate-500" />,
      label: 'Navigate to Settings',
      category: 'Navigation',
      action: () => { navigate('/settings'); onClose(); },
      keywords: 'settings configurations key developer credentials api',
    },
    {
      icon: theme === 'dark' ? <Sun className="w-4 h-4 text-amber-500" /> : <Moon className="w-4 h-4 text-primary" />,
      label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`,
      category: 'System',
      action: () => { toggleTheme(); onClose(); },
      keywords: 'theme light dark mode appearance transitions',
    },
    {
      icon: <Eye className="w-4 h-4 text-emerald-500" />,
      label: `Toggle High Contrast Accessibility (${highContrast ? 'Off' : 'On'})`,
      category: 'Accessibility',
      action: () => { setHighContrast(!highContrast); onClose(); },
      keywords: 'high contrast accessibility visual visibility colors',
    },
    {
      icon: <Cpu className="w-4 h-4 text-purple-600 animate-pulse" />,
      label: 'Execute Pension Eligibility Workflow Pipeline',
      category: 'AI Orchestration',
      action: () => {
        startOrchestration('Pension Eligibility Verification');
        navigate('/control-center');
        onClose();
      },
      keywords: 'pension eligibility pipeline verification run execute agents',
    },
    {
      icon: <Cpu className="w-4 h-4 text-emerald-600 animate-pulse" />,
      label: 'Execute Student Credit Card pre-fill workflow',
      category: 'AI Orchestration',
      action: () => {
        startOrchestration('Student Credit Card Preparation');
        navigate('/control-center');
        onClose();
      },
      keywords: 'student loan credit card pipeline prefill builder verification',
    },
  ];

  const filtered = commands.filter((c) => {
    const s = search.toLowerCase();
    return c.label.toLowerCase().includes(s) || c.category.toLowerCase().includes(s) || c.keywords.includes(s);
  });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % filtered.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filtered[selectedIndex]) {
          filtered[selectedIndex].action();
        }
      } else if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filtered, selectedIndex, onClose]);

  // Adjust scroll when navigating via arrows
  useEffect(() => {
    if (scrollRef.current) {
      const selectedElement = scrollRef.current.children[selectedIndex] as HTMLElement;
      if (selectedElement) {
        selectedElement.scrollIntoView({ block: 'nearest' });
      }
    }
  }, [selectedIndex]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] px-4">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm" onClick={onClose} />

      {/* Dialog Box */}
      <div className="relative w-full max-w-xl overflow-hidden rounded-2xl border glass-panel shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        {/* Search Input */}
        <div className="flex items-center gap-3 border-b border-slate-200 dark:border-slate-800 px-4 py-3">
          <Search className="w-5 h-5 text-slate-400" />
          <input
            ref={inputRef}
            type="text"
            className="flex-1 bg-transparent text-slate-800 dark:text-slate-100 placeholder-slate-400 outline-none text-sm"
            placeholder="Type a command or page name..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setSelectedIndex(0);
            }}
          />
          <kbd className="hidden sm:inline-flex h-5 select-none items-center gap-0.5 rounded border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 px-1.5 font-mono text-[10px] font-medium text-slate-400 shadow-sm">
            ESC
          </kbd>
        </div>

        {/* Results Container */}
        <div
          ref={scrollRef}
          className="max-h-[320px] overflow-y-auto p-2 flex flex-col gap-0.5"
        >
          {filtered.length === 0 ? (
            <div className="py-6 text-center text-sm text-slate-400">
              No matching commands found.
            </div>
          ) : (
            filtered.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={item.label}
                  className={`w-full flex items-center justify-between text-left px-3 py-2.5 rounded-xl transition-colors ${isSelected
                      ? 'bg-primary/10 text-primary dark:bg-primary/20 dark:text-slate-100'
                      : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/50'
                    }`}
                  onClick={item.action}
                >
                  <div className="flex items-center gap-3">
                    <div className="shrink-0">{item.icon}</div>
                    <div>
                      <span className="text-sm font-medium">{item.label}</span>
                    </div>
                  </div>
                  <span className="text-xs text-slate-400 font-medium px-2 py-0.5 rounded border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900">
                    {item.category}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
