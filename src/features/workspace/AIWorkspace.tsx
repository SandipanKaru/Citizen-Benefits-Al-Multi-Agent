/* eslint-disable @typescript-eslint/no-explicit-any */
/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { useState, useRef, useEffect } from 'react';
import {
  Mic, MicOff, Volume2, UploadCloud, Send, Cpu, ShieldCheck,
  Layers, User, FileText
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useAgents } from '../../contexts/AgentContext';
import { useAccessibility } from '../../contexts/AccessibilityContext';
import { GlassCard } from '../../components/ui/GlassCard';
import { mockGeminiResponse } from '../../services/apiService';
import { useToast } from '../../components/ui/Toast';

interface Message {
  sender: 'citizen' | 'orchestrator';
  text: string;
}

export const AIWorkspace: React.FC = () => {
  const { user } = useAuth();
  const { agents, startOrchestration } = useAgents();
  const { speak, isSpeechEnabled, setIsSpeechEnabled } = useAccessibility();
  const toast = useToast();

  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { sender: 'orchestrator', text: '### CitizenBenefits AI Kernel Booted\nI am the orchestrator. I coordinate 10 AI Agents to assist you. Ask a query about pensions, health cards, student loans, or document checks.' }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  
  // Right panel details
  const [reasoning, setReasoning] = useState<any>({
    participatingAgents: ['KnowledgeRetrievalAgent', 'EligibilityAgent'],
    executionOrder: ['KnowledgeRetrievalAgent', 'EligibilityAgent', 'AccessibilityAgent'],
    confidenceScore: 98,
    processingTime: 420,
    knowledgeSources: ['Welfare Schemes Core Index'],
    policyReferences: ['National Benefits Act Sec 2'],
  });

  const [activeMemoryAgent, setActiveMemoryAgent] = useState('EligibilityAgent');

  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    // Add citizen query
    setMessages((prev) => [...prev, { sender: 'citizen', text: textToSend }]);
    setInput('');
    setIsTyping(true);

    // If query matches pension, trigger Agent orchestrator visual flow!
    if (textToSend.toLowerCase().includes('pension') || textToSend.toLowerCase().includes('eligibility')) {
      startOrchestration('Pension Eligibility Verification');
    }

    try {
      const res = await mockGeminiResponse(textToSend, user, 'en');
      setMessages((prev) => [...prev, { sender: 'orchestrator', text: res.text }]);
      setReasoning(res.reasoning);
      
      // Speak response if accessibility speaker is active
      if (isSpeechEnabled) {
        speak(res.text);
      }
    } catch (err) {
      toast.error('Failed to get AI response.');
    } finally {
      setIsTyping(false);
    }
  };

  const triggerMic = () => {
    if (isRecording) {
      setIsRecording(false);
      toast.info('Microphone deactivated.');
    } else {
      setIsRecording(true);
      toast.success('Microphone activated. Simulating Speech-to-Text...');
      // Auto submit simulated query after 3 seconds
      setTimeout(() => {
        setIsRecording(false);
        const query = 'Am I eligible for pension schemes in West Bengal?';
        setInput(query);
        handleSend(query);
      }, 3000);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-8.5rem)] overflow-hidden">
      
      {/* PANEL 1: LEFT SIDEBAR (Citizen Snapshot & Attachments) */}
      <div className="lg:col-span-1 flex flex-col gap-4 overflow-y-auto pr-1">
        
        {/* Snapshot Panel */}
        <GlassCard className="p-4 space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-200 dark:border-slate-800">
            <User className="w-4 h-4 text-primary" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Citizen Snapshot</h3>
          </div>
          <div className="space-y-2 text-xs">
            <div>
              <span className="text-slate-400 block text-[10px]">Full Name</span>
              <span className="font-semibold">{user?.fullName}</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px]">Income Brackets</span>
              <span className="font-semibold">₹{user?.income.toLocaleString()} / year</span>
            </div>
            <div>
              <span className="text-slate-400 block text-[10px]">Category & Region</span>
              <span className="font-semibold">{user?.category} &bull; {user?.state}</span>
            </div>
          </div>
        </GlassCard>

        {/* Uploaded Documents checklists */}
        <GlassCard className="p-4 space-y-4 flex-1">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-200 dark:border-slate-800">
            <FileText className="w-4 h-4 text-secondary" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Linked Documents</h3>
          </div>
          
          <div className="space-y-3">
            {[
              { name: 'Aadhaar Identity Card', linked: user?.verifiedAadhaar },
              { name: 'PAN Taxpayer card', linked: user?.verifiedPAN },
              { name: 'Income Certificate BDO', linked: user?.verifiedIncomeCert },
            ].map((doc, idx) => (
              <div key={idx} className="flex items-center justify-between text-xs py-1">
                <span className="text-slate-700 dark:text-slate-300 truncate max-w-[70%]">{doc.name}</span>
                <span className={`px-2 py-0.5 rounded text-[9px] font-mono ${
                  doc.linked ? 'bg-success/15 text-success' : 'bg-warning/15 text-warning'
                }`}>
                  {doc.linked ? 'Verified' : 'Missing'}
                </span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* PANEL 2: CENTER (Interactive AI Conversation Interface) */}
      <div className="lg:col-span-2 flex flex-col justify-between border border-slate-200 dark:border-slate-800 rounded-2xl bg-white/40 dark:bg-slate-900/10 backdrop-blur-md overflow-hidden">
        
        {/* Chat Header */}
        <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
              <Cpu className="w-4 h-4 text-primary animate-pulse" />
            </div>
            <div>
              <h3 className="text-sm font-bold">Orchestrator Workspace</h3>
              <span className="block text-[10px] text-slate-400">10 active agents listening</span>
            </div>
          </div>
          
          {/* TTS Toggle */}
          <button
            onClick={() => setIsSpeechEnabled(!isSpeechEnabled)}
            className={`p-2 rounded-lg transition-colors ${
              isSpeechEnabled
                ? 'bg-primary/20 text-primary'
                : 'text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
            title={isSpeechEnabled ? 'Disable TTS Speech Aloud' : 'Enable TTS Speech Aloud'}
          >
            <Volume2 className="w-4 h-4" />
          </button>
        </div>

        {/* Message Log viewport */}
        <div className="flex-1 p-6 overflow-y-auto space-y-4">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex ${msg.sender === 'citizen' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] p-4 rounded-2xl text-xs leading-relaxed ${
                  msg.sender === 'citizen'
                    ? 'bg-primary text-white rounded-tr-none'
                    : 'glass-panel text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-800 rounded-tl-none whitespace-pre-wrap'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start">
              <div className="glass-panel border border-slate-200 dark:border-slate-800 p-4 rounded-2xl rounded-tl-none flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
                <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Suggested Prompt tags */}
        <div className="px-6 py-2 flex gap-2 overflow-x-auto border-t border-slate-100 dark:border-slate-800/50">
          {[
            'Check Old Age Pension Eligibility',
            'Check Student Credit Card rules',
            'Validate message for scams'
          ].map((prompt) => (
            <button
              key={prompt}
              onClick={() => handleSend(prompt)}
              className="shrink-0 text-[10px] font-semibold px-2.5 py-1 rounded-full border border-slate-200 dark:border-slate-800 bg-slate-50 hover:bg-slate-100 dark:bg-slate-900 dark:hover:bg-slate-850 transition-colors"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Chat input controls */}
        <div className="p-4 border-t border-slate-200 dark:border-slate-800 flex items-center gap-3">
          {/* File Upload Trigger */}
          <button className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-primary/50 text-slate-400 transition-colors">
            <UploadCloud className="w-5 h-5" />
          </button>

          {/* Voice input */}
          <div className="relative">
            <button
              onClick={triggerMic}
              className={`p-2.5 rounded-xl border transition-all ${
                isRecording
                  ? 'bg-danger/25 border-danger text-danger scale-105 animate-pulse'
                  : 'border-slate-200 dark:border-slate-800 text-slate-400 hover:border-primary/50'
              }`}
            >
              {isRecording ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
            </button>
            {isRecording && (
              <span className="absolute bottom-12 left-1/2 -translate-x-1/2 flex items-center gap-0.5 bg-danger text-white text-[9px] font-bold px-2 py-0.5 rounded">
                Listening...
              </span>
            )}
          </div>

          {/* Text Input */}
          <input
            type="text"
            className="flex-1 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-2.5 rounded-xl text-xs outline-none text-slate-800 dark:text-slate-100"
            placeholder="Type welfare query or click prompts..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend(input)}
          />

          {/* Submit */}
          <button
            onClick={() => handleSend(input)}
            className="p-2.5 bg-primary text-white rounded-xl shadow-lg hover:brightness-110 cursor-pointer"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* PANEL 3: RIGHT SIDEBAR (AI Reasoning & Memory panels) */}
      <div className="lg:col-span-1 flex flex-col gap-4 overflow-y-auto pr-1">
        
        {/* Reasoning panel */}
        <GlassCard className="p-4 space-y-4">
          <div className="flex items-center gap-2 pb-2 border-b border-slate-200 dark:border-slate-800">
            <ShieldCheck className="w-4 h-4 text-success" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">AI Reasoning Panel</h3>
          </div>

          <div className="space-y-3 text-[11px]">
            <div>
              <span className="text-slate-400 block text-[9px]">Participating Agents</span>
              <div className="flex flex-wrap gap-1 mt-1">
                {reasoning.participatingAgents.map((agent: string) => (
                  <span key={agent} className="px-1.5 py-0.5 rounded bg-slate-100 dark:bg-slate-800 font-mono text-[9px]">
                    {agent.replace('Agent', '')}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <span className="text-slate-400 block text-[9px]">Confidence Matrix</span>
              <span className="font-bold text-success text-xs">{reasoning.confidenceScore}% Score</span>
            </div>

            <div>
              <span className="text-slate-400 block text-[9px]">Vector Knowledge Bases</span>
              <p className="font-semibold truncate text-[10px]">{reasoning.knowledgeSources.join(', ')}</p>
            </div>

            <div>
              <span className="text-slate-400 block text-[9px]">Government Policies Verified</span>
              <p className="font-semibold text-[10px] text-primary">{reasoning.policyReferences.join(', ')}</p>
            </div>
          </div>
        </GlassCard>

        {/* Agent memory panel */}
        <GlassCard className="p-4 space-y-4 flex-1">
          <div className="flex items-center justify-between pb-2 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <Layers className="w-4 h-4 text-primary" />
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Agent Memory</h3>
            </div>
            
            <select
              value={activeMemoryAgent}
              onChange={(e) => setActiveMemoryAgent(e.target.value)}
              className="bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[10px] px-1.5 py-0.5 rounded outline-none"
            >
              {Object.keys(agents).map(k => (
                <option key={k} value={k}>{agents[k].name.split(' ')[0]}</option>
              ))}
            </select>
          </div>

          {agents[activeMemoryAgent] && (
            <div className="space-y-3.5 text-[10px] leading-relaxed">
              <div>
                <span className="text-slate-400 block text-[9px]">Active Task context</span>
                <p className="font-medium">{agents[activeMemoryAgent].memory.conversationContext}</p>
              </div>
              
              <div>
                <span className="text-slate-400 block text-[9px]">Previous Task completed</span>
                <p className="font-medium text-slate-400">{agents[activeMemoryAgent].memory.previousTask}</p>
              </div>

              <div>
                <span className="text-slate-400 block text-[9px]">Next Queue Task</span>
                <p className="font-semibold text-primary">{agents[activeMemoryAgent].memory.nextTask}</p>
              </div>

              <div>
                <span className="text-slate-400 block text-[9px]">Active Memory State Cache</span>
                <p className="font-mono text-[9px] bg-slate-100 dark:bg-slate-900 p-1.5 rounded text-slate-400 leading-snug">
                  {agents[activeMemoryAgent].memory.memoryState}
                </p>
              </div>
            </div>
          )}
        </GlassCard>
      </div>

    </div>
  );
};
