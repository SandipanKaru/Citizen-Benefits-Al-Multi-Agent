/* eslint-disable @typescript-eslint/no-explicit-any */
import React from 'react';
import {
  Activity, Play, Square, RefreshCw, CheckCircle2
} from 'lucide-react';
import { useAgents } from '../../contexts/AgentContext';
import { GlassCard } from '../../components/ui/GlassCard';

export const AIControlCenter: React.FC = () => {
  const {
    agents,
    systemMetrics,
    isOrchestrating,
    orchestrationStep,
    logsFeed,
    startOrchestration,
    stopOrchestration,
    resetAgents
  } = useAgents();

  const pipelineNodes = [
    { label: 'Query', id: 'Query' },
    { label: 'Eligibility', id: 'EligibilityAgent' },
    { label: 'Doc Intel', id: 'DocumentIntelligenceAgent' },
    { label: 'Policy Intel', id: 'PolicyIntelligenceAgent' },
    { label: 'Translation', id: 'TranslationAgent' },
    { label: 'App Gen', id: 'ApplicationGeneratorAgent' },
    { label: 'Tracker', id: 'TrackingAgent' },
  ];

  return (
    <div className="space-y-6">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tight">AI Control Center</h2>
          <p className="text-xs text-slate-400">
            Live multi-agent operating system telemetry & workflow controller
          </p>
        </div>
        <div className="flex gap-2">
          {!isOrchestrating ? (
            <button
              onClick={() => startOrchestration('Pension Eligibility Verification')}
              className="flex items-center gap-2 bg-gradient-to-tr from-primary to-secondary text-white text-xs font-semibold px-4 py-2 rounded-xl shadow-lg cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" />
              <span>Run Pension Pipeline</span>
            </button>
          ) : (
            <button
              onClick={stopOrchestration}
              className="flex items-center gap-2 bg-danger text-white text-xs font-semibold px-4 py-2 rounded-xl shadow-lg cursor-pointer"
            >
              <Square className="w-3.5 h-3.5" />
              <span>Stop execution</span>
            </button>
          )}
          <button
            onClick={resetAgents}
            className="p-2 border border-slate-200 dark:border-slate-800 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-900 transition-colors"
            title="Reset telemetry"
          >
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Telemetry Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
        <GlassCard className="p-4 flex flex-col justify-between h-24">
          <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">CPU Kernel Load</span>
          <div className="flex items-end gap-1.5">
            <span className="text-xl font-extrabold">{systemMetrics.cpuUsage}%</span>
            <Activity className="w-4 h-4 text-primary animate-pulse pb-1" />
          </div>
        </GlassCard>

        <GlassCard className="p-4 flex flex-col justify-between h-24">
          <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Active Memory</span>
          <span className="text-xl font-extrabold">{systemMetrics.memoryUsage} GB</span>
        </GlassCard>

        <GlassCard className="p-4 flex flex-col justify-between h-24">
          <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">System Latency</span>
          <span className="text-xl font-extrabold">{systemMetrics.latency} ms</span>
        </GlassCard>

        <GlassCard className="p-4 flex flex-col justify-between h-24">
          <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Request Rate</span>
          <span className="text-xl font-extrabold">{systemMetrics.requestCount} Q/m</span>
        </GlassCard>

        <GlassCard className="p-4 flex flex-col justify-between h-24">
          <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Active Queues</span>
          <span className="text-xl font-extrabold">{systemMetrics.activeQueries} Jobs</span>
        </GlassCard>

        <GlassCard className="p-4 flex flex-col justify-between h-24">
          <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Kernel Status</span>
          <span className="text-xl font-extrabold text-success">ONLINE</span>
        </GlassCard>
      </div>

      {/* PIPELINE LIVE WORKFLOW GRAPH */}
      <GlassCard className="p-6 space-y-6">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Live Execution Pipeline Graph</h3>
          {isOrchestrating && (
            <span className="text-[10px] text-primary animate-pulse font-mono font-semibold">
              Pipeline Active: Step {orchestrationStep - 1} / 6
            </span>
          )}
        </div>

        {/* Workflow Diagram */}
        <div className="w-full overflow-x-auto pb-4 pt-2">
          <div className="min-w-[800px] flex items-center justify-between relative py-6 px-4">
            
            {/* Connection background line */}
            <div className="absolute left-10 right-10 top-1/2 -translate-y-1/2 h-[2px] bg-slate-200 dark:bg-slate-800 z-0" />
            
            {pipelineNodes.map((node, index) => {
              // Determine status of node
              let nodeStatus: 'idle' | 'running' | 'completed' = 'idle';
              if (node.id === 'Query') {
                nodeStatus = isOrchestrating ? 'completed' : 'idle';
              } else {
                const agent = agents[node.id];
                if (agent) {
                  nodeStatus = agent.status as any;
                }
              }

              const isRunning = nodeStatus === 'running';
              const isCompleted = nodeStatus === 'completed';

              return (
                <div key={node.id} className="relative z-10 flex flex-col items-center gap-3">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-xs shadow-lg transition-all duration-300 border ${
                      isRunning
                        ? 'bg-primary/20 border-primary text-primary scale-110 shadow-primary/30 ring-2 ring-primary/40 animate-pulse'
                        : isCompleted
                        ? 'bg-success/20 border-success text-success'
                        : 'bg-slate-100 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-400'
                    }`}
                  >
                    {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : <span>{index + 1}</span>}
                  </div>
                  <span className={`text-[10px] font-bold text-center max-w-[90px] leading-tight ${isRunning ? 'text-primary' : 'text-slate-400'}`}>
                    {node.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </GlassCard>

      {/* AGENT REGISTRY TELEMETRY LIST */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Side: System Logs Feed */}
        <div className="lg:col-span-1 space-y-4">
          <GlassCard className="h-[450px] flex flex-col justify-between p-4">
            <div className="border-b border-slate-200 dark:border-slate-800 pb-2 mb-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Kernel Logs Stream</h3>
            </div>
            <div className="flex-1 overflow-y-auto font-mono text-[10px] space-y-2.5 text-slate-400">
              {logsFeed.map((log, idx) => (
                <div key={idx} className="leading-relaxed border-l-2 border-primary/20 pl-2">
                  <span className="text-slate-500 mr-2">{new Date().toLocaleTimeString()}</span>
                  <span>{log}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Right Side: Agents Telemetry Table */}
        <div className="lg:col-span-2 space-y-4">
          <GlassCard className="p-0 overflow-hidden border border-slate-200 dark:border-slate-800">
            <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex justify-between items-center">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">Agent Telemetry Manifest</h3>
              <span className="text-[10px] text-slate-400 font-mono">10 Nodes monitored</span>
            </div>
            
            <div className="overflow-x-auto max-h-[380px] overflow-y-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-800 text-slate-400 font-semibold uppercase tracking-wider">
                    <th className="p-3">Agent Name</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Health</th>
                    <th className="p-3 text-right">Confidence</th>
                    <th className="p-3 text-right">Latency</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {Object.values(agents).map((agent) => (
                    <tr key={agent.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/30">
                      <td className="p-3 font-semibold text-slate-800 dark:text-slate-200">{agent.name}</td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                          agent.status === 'running'
                            ? 'bg-primary/20 text-primary animate-pulse'
                            : agent.status === 'completed'
                            ? 'bg-success/20 text-success'
                            : 'bg-slate-100 dark:bg-slate-800 text-slate-400'
                        }`}>
                          {agent.status}
                        </span>
                      </td>
                      <td className="p-3">
                        <span className="flex items-center gap-1.5">
                          <span className={`w-2 h-2 rounded-full ${agent.health === 'healthy' ? 'bg-success' : 'bg-warning animate-ping'}`} />
                          <span className="capitalize text-[10px] text-slate-400">{agent.health}</span>
                        </span>
                      </td>
                      <td className="p-3 text-right font-mono font-semibold text-slate-700 dark:text-slate-300">
                        {agent.confidenceScore}%
                      </td>
                      <td className="p-3 text-right font-mono text-slate-400">
                        {agent.status === 'completed' ? `${agent.executionTime}ms` : '-'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>
        </div>

      </div>

    </div>
  );
};
