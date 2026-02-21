import React, { useState } from 'react';
import { HealthCard } from '../components/HealthCard';
import { FileText, Download, Share2, AlertTriangle, ChevronRight, Calendar, Shield } from 'lucide-react';

export const ECGRecords: React.FC = () => {
  const records = [
    { id: 1, date: 'Feb 21, 2026', time: '08:42 AM', duration: '05:00', flagged: true, type: 'Lead II' },
    { id: 2, date: 'Feb 20, 2026', time: '11:15 PM', duration: '02:30', flagged: false, type: 'Lead II' },
    { id: 3, date: 'Feb 20, 2026', time: '04:20 PM', duration: '10:00', flagged: false, type: 'Derived' },
    { id: 4, date: 'Feb 19, 2026', time: '09:00 AM', duration: '03:00', flagged: true, type: 'Lead II' },
  ];

  return (
    <div className="space-y-6 pb-24">
      <header className="px-2">
        <h1 className="text-2xl font-bold text-white tracking-tight">ECG Records</h1>
        <p className="text-zinc-500 text-sm">Secure Clinical Archive</p>
      </header>

      <div className="space-y-3">
        {records.map((record) => (
          <HealthCard key={record.id} className="p-4 border-l-2 border-l-transparent hover:border-l-teal-500 transition-all">
            <div className="flex justify-between items-start">
              <div className="flex gap-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${record.flagged ? 'bg-rose-500/10 text-rose-500' : 'bg-zinc-800 text-zinc-400'}`}>
                  {record.flagged ? <AlertTriangle size={20} /> : <FileText size={20} />}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-bold text-white">{record.date}</h3>
                    {record.flagged && (
                      <span className="text-[8px] bg-rose-500/20 text-rose-500 border border-rose-500/30 px-1.5 py-0.5 rounded font-bold uppercase">Physiological Deviation</span>
                    )}
                  </div>
                  <p className="text-[10px] text-zinc-500 mt-0.5">{record.time} • {record.type} • {record.duration}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button className="p-2 bg-zinc-800 text-zinc-400 rounded-lg hover:text-white transition-colors group relative">
                  <Download size={16} />
                  <span className="absolute -top-8 left-1/2 -translate-x-1/2 bg-zinc-900 text-[8px] px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">Generate PDF Report</span>
                </button>
                <button className="p-2 bg-zinc-800 text-zinc-400 rounded-lg hover:text-white transition-colors">
                  <Share2 size={16} />
                </button>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-white/5 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Shield size={10} className="text-teal-400" />
                <span className="text-[8px] text-zinc-500 uppercase tracking-widest">Encrypted Transmission Ready</span>
              </div>
              <button className="text-[10px] font-bold text-teal-400 flex items-center gap-1">
                Preview Strip <ChevronRight size={12} />
              </button>
            </div>
          </HealthCard>
        ))}
      </div>

      <HealthCard className="bg-zinc-900/30 border-dashed border-zinc-800">
        <div className="flex flex-col items-center py-6 text-center">
          <Calendar size={32} className="text-zinc-700 mb-3" />
          <h3 className="text-sm font-bold text-zinc-400">Older Records</h3>
          <p className="text-xs text-zinc-600 mt-1">Records older than 30 days are archived in cloud storage.</p>
          <button className="mt-4 text-xs font-bold text-teal-400">Access Cloud Archive</button>
        </div>
      </HealthCard>
    </div>
  );
};
