
import React, { useState } from 'react';
import { geminiService } from '../services/geminiService';
import { PortfolioAsset, UserContext } from '../types';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const dummyPortfolio: PortfolioAsset[] = [
  { symbol: 'VTI', name: 'US Total Market', allocation: 40, value: 400000, performance: 12.4 },
  { symbol: 'NIFTY50', name: 'Nifty 50 ETF', allocation: 25, value: 250000, performance: 18.2 },
  { symbol: 'UAE_REIT', name: 'Emirates RE Fund', allocation: 20, value: 200000, performance: 6.5 },
  { symbol: 'BTC', name: 'Bitcoin', allocation: 15, value: 150000, performance: 84.2 },
];

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];

interface AdvisorModeProps {
  context: UserContext;
}

export default function AdvisorMode({ context }: AdvisorModeProps) {
  const [loading, setLoading] = useState(false);
  const [insight, setInsight] = useState('');
  const [stressTest, setStressTest] = useState('');
  const [region, setRegion] = useState('India/UAE');

  const handleGetInsight = async () => {
    setLoading(true);
    try {
      const dataStr = JSON.stringify(dummyPortfolio);
      const res = await geminiService.getWealthAdvisorInsight(dataStr, region);
      setInsight(res);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleRunStressTest = async () => {
    setLoading(true);
    try {
      const dataStr = JSON.stringify(dummyPortfolio);
      const res = await geminiService.performPortfolioStressTest(dataStr);
      setStressTest(res);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 pb-12">
      <div className="flex items-center justify-between bg-slate-900 p-6 rounded-2xl border border-slate-800">
        <div>
          <h2 className="text-xl font-bold text-white">Portfolio Construction Engine</h2>
          <p className="text-xs text-slate-500">Coordinated by Risk Scorer & Optimizer Agents</p>
        </div>
        <div className="flex items-center gap-3">
          <label className="text-xs text-slate-400 font-bold uppercase">Constraint Target:</label>
          <select 
            value={region} 
            onChange={(e) => setRegion(e.target.value)}
            className="bg-slate-950 border border-slate-700 text-xs px-3 py-2 rounded-lg text-white font-mono focus:outline-none focus:border-blue-500"
          >
            <option>Liquidity Priority</option>
            <option>Yield Maximization</option>
            <option>EM Concentration</option>
            <option>ESG / Shariah</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-lg">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Aggregated AUM</span>
            <div className="text-3xl font-bold text-white mt-1 font-mono tracking-tighter">$1,000,000</div>
          </div>
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-lg group hover:border-purple-500/50 transition-all cursor-pointer" onClick={handleRunStressTest}>
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Risk Agent VaR</span>
              <svg className="w-4 h-4 text-purple-500 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            </div>
            <div className="text-3xl font-bold text-white mt-1 font-mono tracking-tighter">7.2%</div>
          </div>
          <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl shadow-lg">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Compliance Status</span>
            <div className="text-3xl font-bold text-green-400 mt-1 font-mono tracking-tighter">CLEARED</div>
          </div>
        </div>

        <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl flex flex-col items-center justify-center shadow-lg">
          <div className="h-28 w-28">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={dummyPortfolio} dataKey="allocation" cx="50%" cy="50%" innerRadius={24} outerRadius={36} stroke="none">
                  {dummyPortfolio.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          </div>
          <span className="text-[10px] text-slate-500 uppercase font-bold mt-2 tracking-widest">Risk Exposure</span>
        </div>
      </div>

      {stressTest && (
        <div className="bg-purple-900/10 border border-purple-500/30 p-6 rounded-2xl animate-in fade-in slide-in-from-top-4 duration-500">
           <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 bg-purple-600 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
              </div>
              <h3 className="text-sm font-bold text-purple-200 uppercase tracking-widest">Stress Agent Simulation Results</h3>
           </div>
           <div className="prose prose-invert max-w-none text-xs text-purple-200/80 font-mono whitespace-pre-wrap leading-relaxed">
             {stressTest}
           </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
          <div className="p-4 border-b border-slate-800 bg-slate-950/30">
            <h3 className="text-sm font-bold text-white uppercase tracking-widest">Factor Exposure Matrix</h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-950 text-slate-600 uppercase font-bold border-b border-slate-800">
                <tr>
                  <th className="px-6 py-3">Asset</th>
                  <th className="px-6 py-3">Country Cap</th>
                  <th className="px-6 py-3">Beta</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50">
                {dummyPortfolio.map((asset, i) => (
                  <tr key={i} className="hover:bg-slate-800/20 transition-colors">
                    <td className="px-6 py-4 font-bold text-slate-200">{asset.symbol}</td>
                    <td className="px-6 py-4 text-slate-400 font-mono">{asset.allocation > 30 ? 'WARN' : 'OK'}</td>
                    <td className="px-6 py-4 font-mono text-blue-400">1.{(i * 2) + 1}x</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-blue-600/5 border border-blue-500/20 p-8 rounded-2xl relative shadow-lg">
            <h3 className="text-sm font-bold text-white tracking-widest mb-6 uppercase">Portfolio Optimizer Suggestions</h3>
            {insight ? (
              <div className="bg-slate-950/50 p-6 rounded-xl border border-blue-500/10 prose prose-invert max-w-none text-xs leading-relaxed text-slate-400 font-light whitespace-pre-wrap">
                {insight}
              </div>
            ) : (
              <div className="text-center py-10">
                <button 
                  onClick={handleGetInsight}
                  disabled={loading}
                  className="bg-blue-600 text-white px-10 py-4 rounded-xl font-bold hover:bg-blue-500 transition-all shadow-xl shadow-blue-900/40 uppercase tracking-widest text-[10px]"
                >
                  {loading ? 'Crunching Optimizer Agents...' : 'Run Optimization Swarm'}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
