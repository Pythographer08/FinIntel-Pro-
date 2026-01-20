
import React, { useState } from 'react';
import { UserMode, UserContext, SubscriptionTier, SavedItem } from './types';
import Sidebar from './components/Sidebar';
import AnalystMode from './components/AnalystMode';
import TraderMode from './components/TraderMode';
import AdvisorMode from './components/AdvisorMode';
import QuantLab from './components/QuantLab';
import SavedCanvas from './components/SavedCanvas';
import AuditLogs from './components/AuditLogs';
import AgentSwarmMonitor from './components/AgentSwarmMonitor';
import FinOpsWidget from './components/FinOpsWidget';

const INITIAL_CONTEXT: UserContext = {
  riskProfile: 'Moderate',
  baseCurrency: 'USD',
  preferences: ['Tech Growth', 'India Equities', 'Macro Volatility'],
  history: ['NVDA Deep Dive', 'BTC Liquidity Check', 'RBI Policy Review'],
  tier: SubscriptionTier.PRO,
  jurisdiction: 'United States (MiFID II Compliant)'
};

const MOCK_SAVED: SavedItem[] = [
  { id: '1', type: 'Report', title: 'India IT Sector Outlook', date: '2024-03-10', content: 'Long-term secular growth...' },
  { id: '2', type: 'Strategy', title: 'BTC/USD Vol Carry', date: '2024-03-08', content: 'Gamma hedging strategy...' }
];

const App: React.FC = () => {
  const [activeMode, setActiveMode] = useState<UserMode | 'CANVAS' | 'AUDIT'>(UserMode.ANALYST);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [userContext, setUserContext] = useState<UserContext>(INITIAL_CONTEXT);
  const [savedResearch, setSavedResearch] = useState<SavedItem[]>(MOCK_SAVED);

  return (
    <div className="flex h-screen w-full bg-slate-950 text-slate-100 overflow-hidden font-sans">
      {/* Sidebar with Navigation and Tier Indicator */}
      <Sidebar 
        activeMode={activeMode} 
        setActiveMode={(m) => setActiveMode(m as any)} 
        isOpen={isSidebarOpen}
        toggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
        userContext={userContext}
      />

      <main className="flex-1 flex flex-col min-w-0 bg-slate-900/40 relative">
        {/* Main Header */}
        <header className="h-16 border-b border-slate-800 flex items-center justify-between px-6 bg-slate-950/50 backdrop-blur-md sticky top-0 z-20">
          <div className="flex items-center gap-6">
            <h1 className="text-lg font-bold tracking-tighter text-white flex items-center gap-2">
              <span className="text-blue-500">FinIntel</span> PRO
              <span className="text-[10px] font-mono border border-slate-700 px-2 py-0.5 rounded text-slate-500">
                {userContext.tier}
              </span>
            </h1>
            <nav className="hidden md:flex items-center gap-1 bg-slate-900/50 p-1 rounded-lg border border-slate-800">
              <button 
                onClick={() => setActiveMode(UserMode.ANALYST)}
                className={`px-3 py-1.5 text-[11px] font-bold rounded-md transition-all ${activeMode !== 'CANVAS' && activeMode !== 'AUDIT' ? 'bg-slate-800 text-white' : 'text-slate-500 hover:text-slate-300'}`}
              >
                TERMINAL
              </button>
              <button 
                onClick={() => setActiveMode('CANVAS')}
                className={`px-3 py-1.5 text-[11px] font-bold rounded-md transition-all ${activeMode === 'CANVAS' ? 'bg-slate-800 text-white' : 'text-slate-500 hover:text-slate-300'}`}
              >
                CANVAS
              </button>
              <button 
                onClick={() => setActiveMode('AUDIT')}
                className={`px-3 py-1.5 text-[11px] font-bold rounded-md transition-all ${activeMode === 'AUDIT' ? 'bg-slate-800 text-white' : 'text-slate-500 hover:text-slate-300'}`}
              >
                AUDIT
              </button>
            </nav>
          </div>
          
          <div className="flex items-center gap-6">
            <FinOpsWidget />
            <div className="flex items-center gap-4 text-xs font-mono text-slate-600">
              {userContext.jurisdiction}
            </div>
          </div>
        </header>

        {/* Mode-Specific Content Overlay with Safety Disclaimers */}
        <div className="flex-1 overflow-y-auto p-6 scroll-smooth">
          <div className="max-w-7xl mx-auto space-y-8">
            {activeMode === UserMode.ANALYST && <AnalystMode context={userContext} />}
            {activeMode === UserMode.TRADER && <TraderMode context={userContext} />}
            {activeMode === UserMode.ADVISOR && <AdvisorMode context={userContext} />}
            {activeMode === UserMode.QUANT && <QuantLab context={userContext} />}
            {activeMode === 'CANVAS' && <SavedCanvas savedItems={savedResearch} onSelectItem={() => {}} />}
            {activeMode === 'AUDIT' && <AuditLogs />}
            
            <div className="mt-12 p-6 border-t border-slate-800/50 bg-slate-950/20 rounded-b-3xl">
              <p className="text-[10px] text-slate-600 leading-relaxed max-w-2xl">
                <strong>Disclaimer:</strong> This application is for informational purposes only and does not constitute financial, investment, or legal advice. 
                AI-generated outputs should be independently verified. Past performance is not indicative of future results. 
                Executing trades involves significant risk. Authorized for research use in {userContext.jurisdiction}.
              </p>
            </div>
          </div>
        </div>

        {/* Floating Agent Swarm Monitor at the bottom */}
        <AgentSwarmMonitor />
      </main>
    </div>
  );
};

export default App;
