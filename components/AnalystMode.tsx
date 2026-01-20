
import React, { useState } from 'react';
import { geminiService } from '../services/geminiService';
import { AnalysisReport, UserContext } from '../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const dummyData = [
  { time: 'Q1', value: 400 },
  { time: 'Q2', value: 300 },
  { time: 'Q3', value: 600 },
  { time: 'Q4', value: 800 },
  { time: 'Q1 24', value: 950 },
];

interface AnalystModeProps {
  context: UserContext;
}

export default function AnalystMode({ context }: AnalystModeProps) {
  const [ticker, setTicker] = useState('NVDA');
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState<AnalysisReport | null>(null);
  const [quickInsight, setQuickInsight] = useState<string | null>(null);

  const handleGenerateReport = async () => {
    setLoading(true);
    try {
      const res = await geminiService.generateAnalystReport(ticker, context);
      setReport(res);
      setQuickInsight(null);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleExplainMove = async () => {
    setLoading(true);
    const text = await geminiService.explainMove(ticker, "recent 5% gap-up");
    setQuickInsight(text);
    setLoading(false);
  };

  const handleWeeklySummary = async () => {
    setLoading(true);
    const text = await geminiService.summarizeWeek(ticker);
    setQuickInsight(text);
    setLoading(false);
  };

  return (
    <div className="space-y-6">
      {/* Search and Quick Action Ribbon */}
      <div className="flex flex-col md:flex-row gap-4 items-end bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl relative overflow-hidden group">
        <div className="flex-1 space-y-2">
          <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Global Terminal Access</label>
          <div className="flex gap-4">
            <input 
              type="text" 
              value={ticker}
              onChange={(e) => setTicker(e.target.value.toUpperCase())}
              placeholder="Symbol (e.g. RELIANCE, NVDA, ETH)..."
              className="flex-1 bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-blue-500 transition-all font-mono text-lg shadow-inner"
            />
            <div className="flex gap-2">
              <button 
                onClick={handleExplainMove}
                className="px-4 py-2 border border-slate-800 rounded-xl text-[10px] font-bold hover:bg-slate-800 transition-colors uppercase text-slate-400 whitespace-nowrap"
              >
                Explain Move
              </button>
              <button 
                onClick={handleWeeklySummary}
                className="px-4 py-2 border border-slate-800 rounded-xl text-[10px] font-bold hover:bg-slate-800 transition-colors uppercase text-slate-400 whitespace-nowrap"
              >
                Weekly Summary
              </button>
            </div>
          </div>
        </div>
        <button 
          onClick={handleGenerateReport}
          disabled={loading}
          className="bg-blue-600 hover:bg-blue-500 disabled:bg-blue-800 text-white px-8 py-3 rounded-xl font-bold transition-all shadow-lg shadow-blue-900/40 flex items-center gap-2 h-14"
        >
          {loading ? (
            <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
          ) : 'DEEP SCAN'}
        </button>
      </div>

      {quickInsight && (
        <div className="bg-blue-600/5 border border-blue-500/20 p-6 rounded-2xl animate-in slide-in-from-top-4 duration-500">
           <h4 className="text-[10px] font-bold text-blue-400 uppercase tracking-widest mb-2 flex justify-between">
            <span>Instant Swarm Insight</span>
            <button onClick={() => setQuickInsight(null)} className="text-slate-500 hover:text-white">✕</button>
           </h4>
           <p className="text-slate-300 text-sm italic font-light leading-relaxed whitespace-pre-wrap">{quickInsight}</p>
        </div>
      )}

      {report && (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="lg:col-span-3 space-y-6">
            <div className="bg-slate-900/80 border border-blue-500/20 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4 backdrop-blur-sm">
              <div className="flex items-center gap-4 text-[10px] font-mono">
                <div className="flex flex-col">
                  <span className="text-slate-500 font-bold uppercase tracking-tighter">Confidence</span>
                  <span className="text-blue-400 font-bold">{(report.diagnostics.confidence * 100).toFixed(1)}%</span>
                </div>
                <div className="w-px h-8 bg-slate-800"></div>
                <div className="flex flex-col">
                  <span className="text-slate-500 font-bold uppercase tracking-tighter">Lat</span>
                  <span className="text-slate-300">{report.diagnostics.latency}ms</span>
                </div>
              </div>
              <div className="flex gap-2">
                {report.diagnostics.indicesScanned.map((idx, i) => (
                  <span key={i} className="text-[9px] bg-slate-950 border border-slate-800 text-slate-500 px-2 py-1 rounded font-mono">
                    {idx}
                  </span>
                ))}
              </div>
            </div>

            <div className="bg-slate-900 rounded-3xl border border-slate-800 overflow-hidden shadow-2xl">
              <div className="p-6 border-b border-slate-800 bg-slate-950/20 flex justify-between items-center">
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  Swarm Consensus: {report.ticker}
                </h2>
                <div className="flex gap-2">
                   <button className="text-[10px] bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg font-bold transition-colors text-slate-300 uppercase">Save to Canvas</button>
                </div>
              </div>
              <div className="p-8">
                <div className="prose prose-invert max-w-none text-slate-300 leading-relaxed font-light text-sm whitespace-pre-wrap">
                  {report.fullReport}
                </div>
              </div>
            </div>

            <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6">
              <h3 className="text-xs font-bold text-slate-500 mb-4 uppercase tracking-widest">Ground Truth Attribution</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {report.sources.map((src, i) => (
                  <a 
                    key={i} 
                    href={src.uri} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="p-3 bg-slate-950 border border-slate-800 rounded-xl hover:border-blue-500/50 transition-all group flex items-start gap-3"
                  >
                    <div className="w-8 h-8 bg-slate-900 rounded-lg flex items-center justify-center text-blue-500 font-mono text-xs border border-slate-800">
                      #{i+1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-slate-200 text-xs font-bold truncate group-hover:text-blue-400">{src.title || 'Source Doc'}</p>
                      <p className="text-[10px] text-slate-500 truncate mt-1 font-mono tracking-tighter">{src.uri}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-4">EM Macro Sentiment</h3>
              <div className="h-40 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={dummyData}>
                    <CartesianGrid strokeDasharray="2 2" vertical={false} stroke="#1e293b" />
                    <XAxis dataKey="time" hide />
                    <Area type="monotone" dataKey="value" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.1} strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="mt-4 flex justify-between items-center text-[10px] font-bold">
                <span className="text-slate-500">EM CONVICTION</span>
                <span className="text-green-500 font-mono">HIGH BULLISH</span>
              </div>
            </div>

            <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6 space-y-4">
              <h3 className="text-xs font-bold text-slate-500 uppercase tracking-widest">Validated RAG KPIs</h3>
              {report.financialMetrics.map((m, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-slate-400">{m.label}</span>
                    <span className="text-sm font-mono font-bold text-white">{m.value}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[9px] text-slate-600 font-mono uppercase tracking-tighter">Source: {m.sourceId}</span>
                    <div className={`w-1.5 h-1.5 rounded-full ${m.trend === 'up' ? 'bg-green-500' : 'bg-red-500'}`}></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
