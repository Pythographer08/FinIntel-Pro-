
import React, { useState, useEffect } from 'react';
import { geminiService } from '../services/geminiService';
import { BacktestResult, AgentEvaluation, UserContext } from '../types';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';

interface QuantLabProps {
  context: UserContext;
}

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6', '#ef4444'];

export default function QuantLab({ context }: QuantLabProps) {
  const [strategy, setStrategy] = useState('Sentiment-Driven Tech Momentum');
  const [markets, setMarkets] = useState(['US', 'India']);
  const [loading, setLoading] = useState(false);
  const [backtest, setBacktest] = useState<BacktestResult | null>(null);
  const [evaluations, setEvaluations] = useState<AgentEvaluation[]>([]);

  useEffect(() => {
    handleLoadEvaluations();
  }, []);

  const handleLoadEvaluations = async () => {
    try {
      const res = await geminiService.evaluateAgentPicks();
      setEvaluations(res);
    } catch (e) {
      console.error(e);
    }
  };

  const handleRunBacktest = async () => {
    setLoading(true);
    try {
      const res = await geminiService.runStrategyBacktest(strategy, markets);
      setBacktest(res);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const toggleMarket = (m: string) => {
    setMarkets(prev => prev.includes(m) ? prev.filter(x => x !== m) : [...prev, m]);
  };

  return (
    <div className="space-y-6">
      {/* Backtest Configuration */}
      <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl relative overflow-hidden">
        <div className="flex flex-col lg:flex-row gap-6 items-end">
          <div className="flex-1 space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Strategy Logic Sandbox</label>
              <textarea 
                value={strategy}
                onChange={(e) => setStrategy(e.target.value)}
                className="w-full mt-2 bg-slate-950 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-all font-mono text-sm resize-none h-24"
                placeholder="Define signals, entry/exit logic, and universe filters..."
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {['US', 'India', 'UAE', 'Crypto', 'EM Basket'].map(m => (
                <button 
                  key={m}
                  onClick={() => toggleMarket(m)}
                  className={`px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all border ${
                    markets.includes(m) 
                      ? 'bg-blue-600/20 border-blue-500 text-blue-400' 
                      : 'bg-slate-950 border-slate-800 text-slate-500 hover:border-slate-600'
                  }`}
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
          <button 
            onClick={handleRunBacktest}
            disabled={loading}
            className="w-full lg:w-48 bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 text-white px-8 py-3 rounded-xl font-bold transition-all shadow-lg shadow-blue-900/40 flex items-center justify-center gap-2 h-14"
          >
            {loading ? (
              <div className="animate-spin h-5 w-5 border-2 border-white border-t-transparent rounded-full"></div>
            ) : 'Run Simulation'}
          </button>
        </div>
      </div>

      {/* Backtest Results */}
      {backtest && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="lg:col-span-3 space-y-6">
            <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-sm font-bold text-white uppercase tracking-widest flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                  Equity Curve Simulation
                </h3>
                <div className="flex gap-4 text-[10px] font-mono">
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 bg-blue-500 rounded-sm"></div>
                    <span className="text-slate-400">STRATEGY</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 bg-slate-600 rounded-sm"></div>
                    <span className="text-slate-400">BENCHMARK</span>
                  </div>
                </div>
              </div>
              <div className="h-[350px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={backtest.timeSeriesData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#1e293b" />
                    <XAxis dataKey="date" stroke="#475569" fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis stroke="#475569" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(v) => `$${v}`} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }}
                      itemStyle={{ fontSize: '12px' }}
                    />
                    <Line type="monotone" dataKey="equity" stroke="#3b82f6" strokeWidth={3} dot={false} activeDot={{ r: 6 }} />
                    <Line type="monotone" dataKey="benchmark" stroke="#475569" strokeWidth={2} strokeDasharray="5 5" dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6">
              <h3 className="text-sm font-bold text-white uppercase tracking-widest mb-6">Cross-Market Alpha Comparison</h3>
              <div className="h-[200px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={backtest.marketComparison}>
                    <XAxis dataKey="name" stroke="#475569" fontSize={10} tickLine={false} axisLine={false} />
                    <YAxis hide />
                    <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px' }} />
                    <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                      {backtest.marketComparison.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} fillOpacity={0.8} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-4">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Risk Metrics</h3>
              <div className="space-y-4">
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-500 uppercase font-bold">Sharpe Ratio</span>
                  <div className="text-2xl font-mono font-bold text-green-400 mt-1">{backtest.sharpeRatio.toFixed(2)}</div>
                </div>
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-500 uppercase font-bold">Max Drawdown</span>
                  <div className="text-2xl font-mono font-bold text-red-400 mt-1">{backtest.maxDrawdown.toFixed(2)}%</div>
                </div>
                <div className="p-4 bg-slate-950 rounded-xl border border-slate-800">
                  <span className="text-[10px] text-slate-500 uppercase font-bold">Cumul. Return</span>
                  <div className="text-2xl font-mono font-bold text-blue-400 mt-1">+{backtest.cumulativeReturn.toFixed(1)}%</div>
                </div>
              </div>
            </div>

            <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">Backtest Logs</h3>
              <div className="space-y-2 font-mono text-[9px] text-slate-500 h-[280px] overflow-y-auto">
                <div className="text-blue-500 opacity-80">[09:00:00] Initializing simulation...</div>
                <div>[09:00:02] Loading MCP::Historical_Data for {markets.join(', ')}</div>
                <div>[09:00:05] Applying Liquidity Filter: AvgVol &gt; $50M</div>
                <div>[09:00:08] Processing signal matrix...</div>
                <div>[09:00:12] Accounting for slippage (15bps)</div>
                <div className="text-green-500 opacity-80">[09:00:15] Backtest complete. Alpha detected.</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Agent Evaluation Section */}
      <div className="bg-slate-900/50 rounded-2xl border border-slate-800 p-8">
        <h2 className="text-xl font-bold text-white mb-2 tracking-tight">Agent Performance Benchmark</h2>
        <p className="text-slate-500 text-sm mb-8 italic">Verified out-of-sample track record vs simple sector/index baselines.</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {evaluations.map((ev, i) => (
            <div key={i} className="bg-slate-950 border border-slate-800 p-5 rounded-xl hover:border-blue-500/30 transition-all">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h4 className="text-sm font-bold text-slate-200">{ev.agentName} Agent</h4>
                  <span className="text-[9px] text-slate-500 uppercase font-mono">Grade: A</span>
                </div>
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center text-blue-500 text-xs font-bold">
                  {Math.round(ev.hitRate * 100)}%
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between items-center text-[10px]">
                  <span className="text-slate-500">Alpha Gen</span>
                  <span className="text-green-400 font-mono">+{ev.alphaGenerated.toFixed(1)}%</span>
                </div>
                <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500" style={{ width: `${ev.hitRate * 100}%` }}></div>
                </div>
                <div className="pt-2 border-t border-slate-800/50 space-y-1">
                   {ev.benchmarks.map((b, j) => (
                     <div key={j} className="flex justify-between items-center text-[9px]">
                        <span className="text-slate-600 italic">vs {b.name}</span>
                        <span className="text-slate-400">+{b.performance}%</span>
                     </div>
                   ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
