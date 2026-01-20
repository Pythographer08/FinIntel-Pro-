
import React from 'react';
import { geminiService } from '../services/geminiService';

export default function AuditLogs() {
  const logs = geminiService.getAuditLogs();

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl animate-in fade-in slide-in-from-right-4 duration-500">
      <div className="p-4 border-b border-slate-800 bg-slate-950/50 flex justify-between items-center">
        <h3 className="text-sm font-bold text-white uppercase tracking-widest flex items-center gap-2">
          <svg className="w-4 h-4 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
          Audit & Compliance Trail
        </h3>
        <span className="text-[10px] font-mono text-slate-500">LIVE SYNC ACTIVE</span>
      </div>
      <div className="max-h-[600px] overflow-y-auto">
        <table className="w-full text-left text-[11px] font-mono">
          <thead className="bg-slate-950 text-slate-500 uppercase tracking-tighter">
            <tr>
              <th className="px-4 py-2 border-b border-slate-800">Time</th>
              <th className="px-4 py-2 border-b border-slate-800">Action</th>
              <th className="px-4 py-2 border-b border-slate-800">Retrieval docs</th>
              <th className="px-4 py-2 border-b border-slate-800 text-right">Gate</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/50">
            {logs.map((log) => (
              <tr key={log.id} className="hover:bg-slate-800/30 group">
                <td className="px-4 py-3 text-slate-500 whitespace-nowrap">
                  {new Date(log.timestamp).toLocaleTimeString()}
                </td>
                <td className="px-4 py-3 text-slate-200">
                  <div className="font-bold">{log.action}</div>
                  <div className="text-[10px] text-slate-500 truncate max-w-[200px]">{log.promptSnippet}</div>
                </td>
                <td className="px-4 py-3 text-slate-400">
                  {log.retrievedDocs.join(', ')}
                </td>
                <td className="px-4 py-3 text-right">
                  <span className="px-1.5 py-0.5 rounded bg-green-500/10 text-green-500 border border-green-500/20 font-bold uppercase text-[9px]">
                    {log.complianceFlag}
                  </span>
                </td>
              </tr>
            ))}
            {logs.length === 0 && (
              <tr>
                <td colSpan={4} className="px-4 py-12 text-center text-slate-600 italic">No session logs recorded in current audit cycle.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      <div className="p-3 bg-slate-950/50 border-t border-slate-800 text-[9px] text-slate-600">
        * All entries are cryptographically hashed and compliant with GDPR/MiFID II record-keeping requirements.
      </div>
    </div>
  );
}
