/* eslint-disable react-refresh/only-export-components */
/* eslint-disable react-hooks/set-state-in-effect */
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';

export type AgentStatus = 'idle' | 'running' | 'completed' | 'failed';
export type AgentHealth = 'healthy' | 'warning' | 'degraded';

export interface AgentMemory {
  conversationContext: string;
  previousTask: string;
  nextTask: string;
  dependencies: string[];
  memoryState: string;
}

export interface AgentTimelineItem {
  timestamp: string;
  action: string;
}

export interface AIAgent {
  id: string;
  name: string;
  status: AgentStatus;
  currentTask: string;
  confidenceScore: number;
  executionTime: number; // in ms
  health: AgentHealth;
  queuePosition: number;
  recentLogs: string[];
  timeline: AgentTimelineItem[];
  memory: AgentMemory;
}

export interface SystemMetrics {
  cpuUsage: number;
  memoryUsage: number; // in GB
  memoryMax: number; // in GB
  latency: number; // in ms
  requestCount: number;
  activeQueries: number;
}

interface AgentContextType {
  agents: Record<string, AIAgent>;
  systemMetrics: SystemMetrics;
  isOrchestrating: boolean;
  orchestrationStep: number;
  activePipelineId: string | null;
  logsFeed: string[];
  startOrchestration: (pipelineType: string) => void;
  stopOrchestration: () => void;
  resetAgents: () => void;
}

const AgentContext = createContext<AgentContextType | undefined>(undefined);

const AGENT_IDS = [
  'EligibilityAgent',
  'DocumentIntelligenceAgent',
  'ApplicationGeneratorAgent',
  'TranslationAgent',
  'PolicyIntelligenceAgent',
  'TrackingAgent',
  'FraudDetectionAgent',
  'ReminderAgent',
  'AccessibilityAgent',
  'KnowledgeRetrievalAgent',
];

const AGENT_NAMES: Record<string, string> = {
  EligibilityAgent: 'Eligibility Agent',
  DocumentIntelligenceAgent: 'Document Intelligence Agent',
  ApplicationGeneratorAgent: 'Application Generator Agent',
  TranslationAgent: 'Translation Agent',
  PolicyIntelligenceAgent: 'Policy Intelligence Agent',
  TrackingAgent: 'Tracking Agent',
  FraudDetectionAgent: 'Fraud Detection Agent',
  ReminderAgent: 'Reminder Agent',
  AccessibilityAgent: 'Accessibility Agent',
  KnowledgeRetrievalAgent: 'Knowledge Retrieval Agent',
};

const INITIAL_MEMORIES: Record<string, AgentMemory> = {
  EligibilityAgent: {
    conversationContext: 'Checking old age pension eligibility criteria in West Bengal.',
    previousTask: 'Fetched citizen age and category from Profile.',
    nextTask: 'Assess income certificate guidelines.',
    dependencies: ['KnowledgeRetrievalAgent'],
    memoryState: 'Loaded pension scheme threshold: ₹4,00,000 yearly income, Age > 60.',
  },
  DocumentIntelligenceAgent: {
    conversationContext: 'Scanning Aadhar and PAN cards.',
    previousTask: 'Image enhancement filter applied.',
    nextTask: 'Extract OCR fields (Name, Date of Birth).',
    dependencies: [],
    memoryState: 'Verified Aadhaar checksum. Expired check: Permanent card.',
  },
  ApplicationGeneratorAgent: {
    conversationContext: 'Drafting pension application cover letter.',
    previousTask: 'Drafted introduction paragraph in English.',
    nextTask: 'Embed verified Aadhaar certificate number.',
    dependencies: ['EligibilityAgent', 'DocumentIntelligenceAgent'],
    memoryState: 'Template loaded: WestBengalPensionForm_V3.pdf.',
  },
  TranslationAgent: {
    conversationContext: 'Translating form fields from Bengali to English.',
    previousTask: 'Translated address text.',
    nextTask: 'Localize submission guidelines for village offices.',
    dependencies: [],
    memoryState: 'Active translation engines: Bengali, Hindi, English.',
  },
  PolicyIntelligenceAgent: {
    conversationContext: 'Auditing West Bengal Social Security circulars (2025).',
    previousTask: 'Compared circular 102/B with 105/C.',
    nextTask: 'Assess if OBC sub-classification impacts subsidy.',
    dependencies: ['KnowledgeRetrievalAgent'],
    memoryState: 'Policy note: 3% extra points allocated to rural OBC artisans.',
  },
  TrackingAgent: {
    conversationContext: 'Checking submission server logs.',
    previousTask: 'Updated milestone checklist.',
    nextTask: 'Fetch tracking token from State Data Hub.',
    dependencies: ['ApplicationGeneratorAgent'],
    memoryState: 'API endpoint: wb.gov.in/benefits/v2/track.',
  },
  FraudDetectionAgent: {
    conversationContext: 'Cross-checking income statement with tax data.',
    previousTask: 'Scanned bank statement PDF structure.',
    nextTask: 'Calculate tamper risk probability score.',
    dependencies: ['DocumentIntelligenceAgent'],
    memoryState: 'No font alterations or document editing markers detected.',
  },
  ReminderAgent: {
    conversationContext: 'Scheduling renewal notifications.',
    previousTask: 'Calculated pension renewal date (March 2027).',
    nextTask: 'Queue daily SMS notification alert.',
    dependencies: [],
    memoryState: 'Reminder scheduled for: 2026-12-01.',
  },
  AccessibilityAgent: {
    conversationContext: 'Optimizing screen contrast and audio guidelines.',
    previousTask: 'Set high contrast CSS rules for modal inputs.',
    nextTask: 'Initiate text-to-speech audio render queue.',
    dependencies: [],
    memoryState: 'Accessibility tags checked: 100% WCAG 2.1 AAA passing.',
  },
  KnowledgeRetrievalAgent: {
    conversationContext: 'Fetching national benefits policy database.',
    previousTask: 'Indexed 47 central welfare schemes.',
    nextTask: 'Index local municipal scholarship criteria.',
    dependencies: [],
    memoryState: 'Active vectors index size: 10,240 tokens.',
  },
};

const makeInitialAgentState = (id: string): AIAgent => ({
  id,
  name: AGENT_NAMES[id],
  status: 'idle',
  currentTask: 'Waiting for task instruction...',
  confidenceScore: 98,
  executionTime: 0,
  health: 'healthy',
  queuePosition: 0,
  recentLogs: [`Agent system online. ID: ${id}. Initialized memory state successfully.`],
  timeline: [
    { timestamp: new Date().toLocaleTimeString(), action: 'System boots up.' },
  ],
  memory: INITIAL_MEMORIES[id] || {
    conversationContext: 'General service operations.',
    previousTask: 'None',
    nextTask: 'Awaiting instructions',
    dependencies: [],
    memoryState: 'Ready',
  },
});

export const AgentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [agents, setAgents] = useState<Record<string, AIAgent>>(() => {
    const states: Record<string, AIAgent> = {};
    AGENT_IDS.forEach((id) => {
      states[id] = makeInitialAgentState(id);
    });
    return states;
  });

  const [systemMetrics, setSystemMetrics] = useState<SystemMetrics>({
    cpuUsage: 18,
    memoryUsage: 1.4,
    memoryMax: 8.0,
    latency: 12,
    requestCount: 42,
    activeQueries: 0,
  });

  const [isOrchestrating, setIsOrchestrating] = useState<boolean>(false);
  const [orchestrationStep, setOrchestrationStep] = useState<number>(0);
  const [activePipelineId, setActivePipelineId] = useState<string | null>(null);
  const [logsFeed, setLogsFeed] = useState<string[]>(['[OS Kernel] CitizenBenefits AI Multi-Agent kernel v4.3 ready.']);

  // Simulate system telemetry fluctuations
  useEffect(() => {
    const timer = setInterval(() => {
      setSystemMetrics((prev) => {
        const offset = isOrchestrating ? 15 : 0;
        const targetCpu = Math.floor(Math.random() * 15) + 12 + offset;
        const targetMem = Number((1.2 + Math.random() * 0.4 + (isOrchestrating ? 0.8 : 0)).toFixed(2));
        const targetLat = Math.floor(Math.random() * 8) + 8 + (isOrchestrating ? 22 : 0);
        return {
          cpuUsage: Math.min(targetCpu, 99),
          memoryUsage: targetMem,
          memoryMax: 8.0,
          latency: targetLat,
          requestCount: prev.requestCount + (Math.random() > 0.6 ? 1 : 0),
          activeQueries: isOrchestrating ? 3 : 0,
        };
      });
    }, 3000);
    return () => clearInterval(timer);
  }, [isOrchestrating]);

  const addLog = useCallback((msg: string) => {
    setLogsFeed((prev) => [msg, ...prev].slice(0, 50));
  }, []);

  const resetAgents = useCallback(() => {
    const states: Record<string, AIAgent> = {};
    AGENT_IDS.forEach((id) => {
      states[id] = makeInitialAgentState(id);
    });
    setAgents(states);
    setIsOrchestrating(false);
    setOrchestrationStep(0);
    setActivePipelineId(null);
    setLogsFeed(['[OS Kernel] Agent kernel reset successfully.']);
  }, []);

  const stopOrchestration = useCallback(() => {
    setIsOrchestrating(false);
    setActivePipelineId(null);
    addLog('[OS Kernel] Active pipeline execution aborted by user.');
    setAgents((prev) => {
      const next = { ...prev };
      Object.keys(next).forEach((id) => {
        if (next[id].status === 'running') {
          next[id].status = 'idle';
          next[id].currentTask = 'Pipeline aborted.';
        }
      });
      return next;
    });
  }, [addLog]);

  // Orchestrator loop simulating:
  // Citizen Query -> EligibilityAgent -> DocumentIntelligenceAgent -> PolicyIntelligenceAgent -> TranslationAgent -> ApplicationGeneratorAgent -> TrackingAgent -> Final Response
  const startOrchestration = useCallback((pipelineType: string) => {
    resetAgents();
    setIsOrchestrating(true);
    setOrchestrationStep(1);
    setActivePipelineId(pipelineType);
    addLog(`[OS Kernel] Launching pipeline: "${pipelineType}"`);
  }, [resetAgents, addLog]);

  useEffect(() => {
    if (!isOrchestrating || !activePipelineId) return;

    const pipelineSteps = [
      {
        step: 1,
        agent: 'EligibilityAgent',
        task: 'Checking citizen age and yearly income brackets.',
        log: 'Eligibility criteria matches Pension Scheme Section 4(a). Passing criteria list to Document Agent.',
      },
      {
        step: 2,
        agent: 'DocumentIntelligenceAgent',
        task: 'Validating uploaded Aadhaar identity card.',
        log: 'Aadhaar validated. OCR match confidence: 99.4%. Pancard verified. Checked for expired stamps.',
      },
      {
        step: 3,
        agent: 'PolicyIntelligenceAgent',
        task: 'Scrutinizing recent social welfare guidelines.',
        log: 'West Bengal Social Security guidelines matching SC/ST subclauses checked. Expiry check passed.',
      },
      {
        step: 4,
        agent: 'TranslationAgent',
        task: 'Translating application fields to regional Bengali.',
        log: 'Successfully translated cover form to Bengali. Validation matching checks ok.',
      },
      {
        step: 5,
        agent: 'ApplicationGeneratorAgent',
        task: 'Formatting final application form and PDF generation.',
        log: 'Application package generated. Added PDF structures. Size: 1.4MB.',
      },
      {
        step: 6,
        agent: 'TrackingAgent',
        task: 'Registering tracker code on government server.',
        log: 'Milestone generated: Tracker token #CB-482-901-WB. Active trackers connected.',
      },
    ];

    if (orchestrationStep > pipelineSteps.length) {
      setIsOrchestrating(false);
      addLog('[OS Kernel] Pipeline execution completed successfully. final response ready.');
      return;
    }

    const currentStepConfig = pipelineSteps.find(s => s.step === orchestrationStep);
    if (!currentStepConfig) return;

    const timer = setTimeout(() => {
      setAgents((prev) => {
        const next = { ...prev };
        
        // Mark previous agent as completed
        if (orchestrationStep > 1) {
          const prevStep = pipelineSteps.find(s => s.step === orchestrationStep - 1);
          if (prevStep) {
            next[prevStep.agent] = {
              ...next[prevStep.agent],
              status: 'completed',
              currentTask: 'Completed task successfully.',
              executionTime: Math.floor(Math.random() * 800) + 400,
              confidenceScore: Math.floor(Math.random() * 6) + 94,
              recentLogs: [...next[prevStep.agent].recentLogs, `[Execution] Task done. Results pushed to pipeline queue.`],
            };
          }
        }

        // Mark current agent as running
        const targetAgent = currentStepConfig.agent;
        next[targetAgent] = {
          ...next[targetAgent],
          status: 'running',
          currentTask: currentStepConfig.task,
          queuePosition: 1,
          recentLogs: [...next[targetAgent].recentLogs, `[Orchestration] Step ${orchestrationStep} started.`, currentStepConfig.log],
          timeline: [
            ...next[targetAgent].timeline,
            { timestamp: new Date().toLocaleTimeString(), action: `Pipeline step ${orchestrationStep} activated.` },
          ],
        };

        return next;
      });

      addLog(`[Orchestration Core] Agent "${AGENT_NAMES[currentStepConfig.agent]}" is running: ${currentStepConfig.task}`);
      setOrchestrationStep((prev) => prev + 1);

    }, 2500); // 2.5 seconds per agent step

    return () => clearTimeout(timer);

  }, [isOrchestrating, orchestrationStep, activePipelineId, addLog]);

  return (
    <AgentContext.Provider
      value={{
        agents,
        systemMetrics,
        isOrchestrating,
        orchestrationStep,
        activePipelineId,
        logsFeed,
        startOrchestration,
        stopOrchestration,
        resetAgents,
      }}
    >
      {children}
    </AgentContext.Provider>
  );
};

export const useAgents = () => {
  const context = useContext(AgentContext);
  if (!context) {
    throw new Error('useAgents must be used within an AgentProvider');
  }
  return context;
};
