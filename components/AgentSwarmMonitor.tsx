
import React, { useState, useEffect } from 'react';
import { Agent, AgentStatus } from '../types';

const INITIAL_AGENTS: Agent[] = [
  { id: 'us-eq', name: 'US Intake', role: 'Data Normalization', status: AgentStatus.IDLE, lastAction: 'Waiting for ticker...', specialization: 'Research', region: 'USA', mcpTool: 'SEC_EDGAR' },
  { id: 'in-uae-macro', name: 'EM Macro', role: 'Policy Indexer', status: AgentStatus.SCANNING, lastAction: 'Reading RBI Bulletin...', specialization: 'Research', region: 'India/UAE', mcpTool: 'RBI_GATEWAY' },
  { id: 'crypto-onchain', name: 'Chain Scan', role: 'Liquidity Hunter', status: AgentStatus.IDLE, lastAction: 'Pool monitoring active', specialization: 'Research', mcpTool: 'DEFI_LLAMA' },
  { id: 'thematic-scr', name: 'Theme Engine', role: 'Trend Screener', status: AgentStatus.PROCESSING, lastAction: 'Identifying AI infra tailwinds', specialization: 'Research' },
  { id: 'bull-bear', name: 'Variant Analyst', role: 'Scenario Architect', status: AgentStatus.IDLE, lastAction: 'Standing by', specialization: 'Research' },
  { id: 'risk-var', name: 'Risk Scorer', role: 'VaR Calculator', status: AgentStatus.SCANNING, lastAction: 'Computing factor beta', specialization: 'Risk', mcpTool: 'RISK_ENGINE' },
  { id: 'stress-test', name: 'Stress Agent', role: 'Crisis Simulator', status: AgentStatus.IDLE, lastAction: 'Shock parameters loaded', specialization: 'Risk' },
  { id: 'port-opt', name: 'Optimizer', role: 'Weight Manager', status: AgentStatus.IDLE, lastAction: 'Constraint check complete', specialization: 'Risk', mcpTool: 'ADVISOR_CRM' },
  { id: 'quant-bt', name: 'Quant Engine', role: 'Backtest Architect', status: AgentStatus.IDLE, lastAction: 'Simulating equity curve', specialization: 'Quant', mcpTool: 'QUANT_DATAFRAME' },
  { id: 'guardrail', name: 'Compliance', role: 'Safety Veto', status: AgentStatus.IDLE, lastAction: 'Ruleset updated', specialization: 'Risk', mcpTool: 'KYC_BRIDGE' },
  { id: 'momentum-pb', name: 'Momentum', role: 'Strategy Playbook', status: AgentStatus.IDLE, lastAction: 'Signal hunt active', specialization: 'Execution' },
  { id: 'exec-engine', name: 'Execution', role: 'Paper Trading', status: AgentStatus.IDLE, lastAction: 'Order bridge ready', specialization: 'Execution', mcpTool: 'BROKER_API' },
];

const AgentSwarmMonitor: React.FC = () => {
  const [agents, setAgents] = useState<Agent[]>(INITIAL_AGENTS);
  const [logs, setLogs] = useState<string[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      // Randomly update agent status to simulate life
      setAgents(prev => prev.map(a => {
        if (Math.random() > 0.8) {
          const statuses = [AgentStatus.SCANNING, AgentStatus.PROCESSING, AgentStatus.IDLE];
          const newStatus = statuses[Math.floor(Math.random() * statuses.length)];
          return { ...a, status: newStatus };
        }
        return a;
      }));

      // Add random logs including MCP tool calls
      if (Math.random() > 0.5) {
        const agent = INITIAL_AGENTS[Math.floor(Math.random() * INITIAL_AGENTS.length)];
        const actions = [
          "Indexing SEC 10-Q via MCP", 
          "Alert: UAE real estate surge detected in Policy Index", 
          "VaR breach on stress scenario 4", 
          "MCP Call: broker_limit_order(ticker='NVDA')", 
          "Quant: Executing strategy backtest on India Nifty-50",
          "Updating weights in Advisor CRM via MCP bridge",
          "KYC Compliance Check: Passed"
        ];
        const newLog = `[${new Date().toLocaleTimeString()}] ${agent.name} >> ${actions[Math.floor(Math.random() * actions.length)]}`;
        setLogs(prev => [newLog, ...prev].slice(0, 10));
      }
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-slate-950 border-t border-slate-800 p-4 h-64 overflow-hidden grid grid-cols-1 lg:grid-cols-4 gap-6">
      {/* Agent Grid */}
      <div className="lg:col-span-3 grid grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-3 overflow-y-auto pr-2">
        {agents.map(agent => (
          <div key={agent.id} className="bg-slate-900/50 border border-slate-800 rounded-lg p-3 flex flex-col gap-1 hover:border-blue-500/30 transition-all cursor-default group">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-slate-200 group-hover:text-blue-400 truncate">{agent.name}</span>
              <div className={`w-1.5 h-1.5 rounded-full ${
                agent.status === AgentStatus.SCANNING ? 'bg-blue-400 animate-pulse' :
                agent.status === AgentStatus.PROCESSING ? 'bg-yellow-400 animate-pulse' :
                'bg-slate-700'
              }`}></div>
            </div>
            <span className="text-[8px] text-slate-500 uppercase font-mono tracking-tighter">{agent.role}</span>
            <div className="mt-1 flex flex-wrap gap-1">
              <span className={`text-[7px] px-1 rounded font-mono ${
                agent.specialization === 'Research' ? 'bg-blue-900/40 text-blue-300' :
                agent.specialization === 'Risk' ? 'bg-purple-900/40 text-purple-300' :
                agent.specialization === 'Quant' ? 'bg-orange-900/40 text-orange-300' :
                'bg-green-900/40 text-green-300'
              }`}>
                {agent.specialization.toUpperCase()}
              </span>
              {agent.mcpTool && <span className="text-[7px] bg-slate-950 border border-slate-800 text-slate-600 px-1 rounded font-mono">MCP::{agent.mcpTool}</span>}
            </div>
          </div>
        ))}
      </div>

      {/* Real-time Log */}
      <div className="bg-slate-950 border border-slate-800 rounded-lg p-3 flex flex-col gap-2 shadow-inner">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">MCP Swarm Telemetry</span>
          <div className="flex gap-1">
            <div className="w-1 h-1 bg-green-500 rounded-full animate-ping"></div>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto space-y-1 scrollbar-hide">
          {logs.map((log, i) => (
            <div key={i} className="text-[9px] font-mono text-slate-500 truncate hover:text-slate-200 transition-colors border-l border-slate-800 pl-2">
              {log}
            </div>
          ))}
          {logs.length === 0 && <div className="text-[9px] font-mono text-slate-800 text-center mt-12">ESTABLISHING MCP BRIDGE...</div>}
        </div>
      </div>
    </div>
  );
};

export default AgentSwarmMonitor;
