
import React from 'react';
import { UserMode, UserContext, SubscriptionTier } from '../types';

interface SidebarProps {
  activeMode: UserMode | 'CANVAS' | 'AUDIT';
  setActiveMode: (mode: UserMode | 'CANVAS' | 'AUDIT') => void;
  isOpen: boolean;
  toggleSidebar: () => void;
  userContext: UserContext;
}

const Sidebar: React.FC<SidebarProps> = ({ activeMode, setActiveMode, isOpen, toggleSidebar, userContext }) => {
  const navItems = [
    { mode: UserMode.ANALYST, label: 'Equity Analyst', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z', description: 'Reports & Consensus' },
    { mode: UserMode.TRADER, label: 'Market Trader', icon: 'M13 7h8m0 0v8m0-8l-8 8-4-4-6 6', description: 'Execution Playbooks' },
    { mode: UserMode.ADVISOR, label: 'Wealth Advisor', icon: 'M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z', description: 'Portfolio Guardrails' },
    { mode: UserMode.QUANT, label: 'Quant Lab', icon: 'M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z', description: 'Backtest Engine' },
  ];

  return (
    <aside className={`${isOpen ? 'w-64' : 'w-20'} flex flex-col bg-slate-950 border-r border-slate-800 transition-all duration-300 ease-in-out z-30`}>
      <div className="p-6 h-16 flex items-center justify-between">
        {isOpen && <span className="font-bold text-[10px] tracking-widest text-slate-500 uppercase">Swarm Control</span>}
        <button onClick={toggleSidebar} className="p-1 hover:bg-slate-800 rounded transition-colors">
          <svg className="w-5 h-5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={isOpen ? "M11 19l-7-7 7-7" : "M13 5l7 7-7 7"} />
          </svg>
        </button>
      </div>

      <nav className="flex-1 px-3 space-y-2 mt-4 overflow-y-auto">
        {navItems.map((item) => (
          <button
            key={item.mode}
            onClick={() => setActiveMode(item.mode)}
            className={`w-full group flex items-center gap-3 p-3 rounded-xl transition-all duration-200 ${
              activeMode === item.mode 
                ? 'bg-blue-600/10 border border-blue-500/20 text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.05)]' 
                : 'text-slate-500 hover:bg-slate-800/50 hover:text-slate-300 border border-transparent'
            }`}
          >
            <div className={`p-2 rounded-lg ${activeMode === item.mode ? 'bg-blue-500/10 text-blue-400' : 'bg-slate-900 group-hover:bg-slate-800'}`}>
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
              </svg>
            </div>
            {isOpen && (
              <div className="flex flex-col items-start text-left">
                <span className="font-bold text-xs whitespace-nowrap">{item.label}</span>
                <span className="text-[9px] text-slate-600 whitespace-nowrap uppercase tracking-tighter">{item.description}</span>
              </div>
            )}
          </button>
        ))}

        {isOpen && (
          <div className="mt-8 px-4 space-y-8 animate-in fade-in duration-500">
            <div className="space-y-3">
              <span className="text-[9px] font-bold text-slate-600 uppercase tracking-widest">Account Status</span>
              <div className="p-4 bg-slate-900/50 border border-slate-800 rounded-2xl relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-16 h-16 bg-blue-500/5 -rotate-45 translate-x-8 -translate-y-8"></div>
                <div className="flex justify-between items-center text-[10px] mb-2">
                  <span className="text-slate-500">Plan</span>
                  <span className="text-blue-400 font-bold uppercase tracking-widest">{userContext.tier}</span>
                </div>
                {userContext.tier !== SubscriptionTier.ENTERPRISE && (
                  <button className="w-full mt-2 py-2 bg-slate-100 hover:bg-white text-slate-900 text-[10px] font-bold rounded-lg transition-all uppercase tracking-widest">
                    Upgrade Tier
                  </button>
                )}
              </div>
            </div>

            <div className="space-y-3">
              <span className="text-[9px] font-bold text-slate-600 uppercase tracking-widest">EM Focus Area</span>
              <div className="flex flex-wrap gap-1.5">
                {userContext.preferences.map(pref => (
                  <span key={pref} className="text-[8px] bg-slate-900 border border-slate-800 text-slate-400 px-2 py-1 rounded font-mono uppercase tracking-tighter">
                    {pref}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </nav>

      <div className="p-4 border-t border-slate-800 mt-auto">
        <div className={`p-4 bg-slate-900/40 border border-slate-800 rounded-2xl ${!isOpen && 'hidden'}`}>
           <div className="flex items-center justify-between text-[9px] font-bold text-slate-500 uppercase tracking-widest mb-3">
            <span>Market Feed</span>
            <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
           </div>
           <div className="space-y-2 font-mono text-[10px]">
             <div className="flex justify-between">
                <span className="text-slate-600">NIFTY 50</span>
                <span className="text-green-500">+0.84%</span>
             </div>
             <div className="flex justify-between">
                <span className="text-slate-600">ADX-GI</span>
                <span className="text-slate-400">0.00%</span>
             </div>
           </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
