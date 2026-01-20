
import React, { useState, useEffect } from 'react';
import { geminiService } from '../services/geminiService';
import { FinOpsTelemetry, MCPConnection } from '../types';

const MOCK_CONNECTIONS: MCPConnection[] = [
  { id: 'md-1', name: 'Brokerage_Bridge', status: 'Connected', type: 'Broker' },
  { id: 'md-2', name: 'SEC_EDGAR_RAG', status: 'Connected', type: 'MarketData' },
  { id: 'md-3', name: 'OnChain_Monitor', status: 'Standby', type: 'OnChain' },
];

const FinOpsWidget: React.FC = () => {
  const [telemetry, setTelemetry] = useState<FinOpsTelemetry>(geminiService.getTelemetry());

  useEffect(() => {
    const interval = setInterval(() => {
      setTelemetry(geminiService.getTelemetry());
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center gap-6 px-4 py-2 bg-slate-900/50 border border-slate-800 rounded-full backdrop-blur-sm">
      {/* MCP Status */}
      <div className="flex -space-x-1.5 overflow-hidden">
        {MOCK_CONNECTIONS.map(conn => (
          <div 
            key={conn.id} 
            title={`${conn.name}: ${conn.status}`}
            className={`w-2.5 h-2.5 rounded-full border border-slate-900 cursor-help ${
              conn.status === 'Connected' ? 'bg-green-500' : 'bg-yellow-500'
            }`}
          ></div>
        ))}
      </div>

      <div className="flex items-center gap-4 font-mono text-[10px] uppercase tracking-tighter">
        <div className="flex flex-col">
          <span className="text-slate-500">Telemetry</span>
          <span className="text-blue-400 font-bold">{telemetry.totalTokens.toLocaleString()} TKN</span>
        </div>
        <div className="w-px h-6 bg-slate-800"></div>
        <div className="flex flex-col">
          <span className="text-slate-500">Cost</span>
          <span className="text-green-400 font-bold">${telemetry.estimatedCost.toFixed(4)}</span>
        </div>
        <div className="w-px h-6 bg-slate-800"></div>
        <div className="flex flex-col">
          <span className="text-slate-500">Latency</span>
          <span className="text-slate-300">{telemetry.avgLatency.toFixed(0)}ms</span>
        </div>
      </div>
    </div>
  );
};

export default FinOpsWidget;
