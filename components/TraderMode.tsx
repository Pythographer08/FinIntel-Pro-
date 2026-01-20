
import React, { useState } from 'react';
import { geminiService } from '../services/geminiService';
import { TradeScenario, UserContext } from '../types';

interface TraderModeProps {
  context: UserContext;
}

export default function TraderMode({ context }: TraderModeProps) {
  const [asset, setAsset] = useState('Bitcoin');
  const [horizon, setHorizon] = useState('Weekly');
  const [loading, setLoading] = useState(false);
  const [scenarios, setScenarios] = useState<TradeScenario[]>([]);

  const handleSimulate = async () => {
    setLoading(true);
    try {
      const res = await geminiService.analyzeTradeScenario(asset, horizon, context);
      setScenarios(res);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 p-8 rounded-2xl border border-slate-800 shadow-2xl relative overflow-hidden group">
        <div className="absolute inset-0 bg-blue-600/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"></div>
        <div className="max-w-3xl space-y-6 relative z-10">
          <h2 className="text-2xl font-bold text-white tracking-tight flex items-center gap-3">
            Multi-Agent Playbook Generator
            <span className="text-[10px] font-mono bg-blue-500/10 text-blue-400 px-2 py-1 rounded border border-blue-500/20">MCP_SYNC_V4</span>
          </h2>
          <p className="text-slate-400 text-sm">Personalizing strategies for your <span className="text-blue-400 font-bold">{context.riskProfile}</span> risk profile.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Asset Target</label>
              <input 
                type="text" 
                value={asset}
                onChange={(e) => setAsset(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-all font-mono"
              />
            </div>
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Playbook Index</label>
              <select 
                value={horizon}
                onChange={(e) => setHorizon(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-all appearance-none cursor-pointer font-mono"
              >
                <option>Momentum / Carry</option>
                <option>Mean Reversion</option>
                <option>Event Driven</option>
                <option>Tail Risk Hedge</option>
              </select>
            </div>
          </div>

          <button 
            onClick={handleSimulate}
            disabled={loading}
            className="w-full md:w-auto bg-slate-100 hover:bg-white text-slate-900 px-10 py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-3 active:scale-95 shadow-xl uppercase tracking-tighter"
          >
            {loading ? 'Consulting Broker MCP...' : 'Generate Personalized Trade List'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {scenarios.map((s, i) => (
          <div key={i} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl hover:border-slate-700 transition-all group flex flex-col h-full shadow-lg relative">
            <div className="absolute top-2 right-2 flex gap-1">
               <span className="text-[8px] bg-slate-950 border border-slate-800 text-blue-500 px-1.5 py-0.5 rounded font-mono">AGENT::{s.agentRef?.toUpperCase() || 'SWARM'}</span>
            </div>
            <div className="flex justify-between items-start mb-4">
              <h3 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors pr-12">{s.name}</h3>
            </div>
            
            <div className="flex-1 space-y-4">
              <div className="p-3 bg-slate-950 rounded-lg border border-slate-800">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Execution Score</span>
                  <span className="text-xs font-mono text-green-400">{(s.confidence * 100).toFixed(0)}%</span>
                </div>
                <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500" style={{ width: `${s.confidence * 100}%` }}></div>
                </div>
              </div>

              <div>
                <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">Playbook Action</span>
                <p className="text-slate-300 text-sm mt-1 leading-tight">{s.expectedOutcome}</p>
              </div>

              <div className="pt-2 border-t border-slate-800">
                <span className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">MCP Call Context</span>
                <p className="text-slate-500 text-[10px] font-mono mt-1 mb-2">CALL::broker_limit_order(asset='{asset}', risk='{context.riskProfile}')</p>
                <p className="text-slate-400 text-xs italic leading-relaxed">"{s.strategy}"</p>
              </div>
            </div>

            <div className="mt-6 flex gap-2">
               <button className="flex-1 py-2 bg-blue-600 hover:bg-blue-500 text-white text-[10px] font-bold rounded-lg transition-all uppercase tracking-widest">
                Execute via MCP
              </button>
              <button className="flex-1 py-2 bg-slate-950 border border-slate-800 hover:bg-slate-800 text-slate-400 text-[10px] font-bold rounded-lg transition-all uppercase tracking-widest">
                Compliance Veto
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
