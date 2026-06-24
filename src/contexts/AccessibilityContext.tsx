/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useEffect, useState } from 'react';

type TextScale = 'sm' | 'md' | 'lg' | 'xl';

interface AccessibilityContextType {
  textScale: TextScale;
  setTextScale: (scale: TextScale) => void;
  highContrast: boolean;
  setHighContrast: (val: boolean) => void;
  isSpeechEnabled: boolean;
  setIsSpeechEnabled: (val: boolean) => void;
  speak: (text: string) => void;
  stopSpeaking: () => void;
  announcement: string;
  announce: (msg: string) => void;
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

export const AccessibilityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [textScale, setTextScaleState] = useState<TextScale>(() => {
    return (localStorage.getItem('accessibility-text-scale') as TextScale) || 'md';
  });
  const [highContrast, setHighContrastState] = useState<boolean>(() => {
    return localStorage.getItem('accessibility-high-contrast') === 'true';
  });
  const [isSpeechEnabled, setIsSpeechEnabled] = useState<boolean>(false);
  const [announcement, setAnnouncement] = useState<string>('');

  useEffect(() => {
    localStorage.setItem('accessibility-text-scale', textScale);
    const html = document.documentElement;
    html.classList.remove('text-scale-sm', 'text-scale-md', 'text-scale-lg', 'text-scale-xl');
    html.classList.add(`text-scale-${textScale}`);
    // Also change font size base directly
    if (textScale === 'sm') html.style.fontSize = '14px';
    if (textScale === 'md') html.style.fontSize = '16px';
    if (textScale === 'lg') html.style.fontSize = '18px';
    if (textScale === 'xl') html.style.fontSize = '20px';
  }, [textScale]);

  useEffect(() => {
    localStorage.setItem('accessibility-high-contrast', String(highContrast));
    const body = document.body;
    if (highContrast) {
      body.classList.add('high-contrast');
    } else {
      body.classList.remove('high-contrast');
    }
  }, [highContrast]);

  const setTextScale = (scale: TextScale) => setTextScaleState(scale);
  const setHighContrast = (val: boolean) => setHighContrastState(val);

  const speak = (text: string) => {
    if (!isSpeechEnabled) return;
    window.speechSynthesis.cancel();
    const cleanText = text.replace(/[*#_`~]/g, ''); // strip markdown
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.rate = 1.0;
    window.speechSynthesis.speak(utterance);
    announce(`Reading aloud: ${cleanText.substring(0, 50)}...`);
  };

  const stopSpeaking = () => {
    window.speechSynthesis.cancel();
  };

  const announce = (msg: string) => {
    setAnnouncement(msg);
    // Clear after announcement to trigger aria-live updates properly
    setTimeout(() => setAnnouncement(''), 3000);
  };

  return (
    <AccessibilityContext.Provider
      value={{
        textScale,
        setTextScale,
        highContrast,
        setHighContrast,
        isSpeechEnabled,
        setIsSpeechEnabled,
        speak,
        stopSpeaking,
        announcement,
        announce,
      }}
    >
      {children}
      {/* Hidden announcer region for screen readers */}
      <div
        className="sr-only"
        aria-live="assertive"
        aria-atomic="true"
        style={{ position: 'absolute', width: '1px', height: '1px', padding: 0, margin: '-1px', overflow: 'hidden', clip: 'rect(0, 0, 0, 0)', whiteSpace: 'nowrap', border: '0' }}
      >
        {announcement}
      </div>
    </AccessibilityContext.Provider>
  );
};

export const useAccessibility = () => {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error('useAccessibility must be used within an AccessibilityProvider');
  }
  return context;
};
