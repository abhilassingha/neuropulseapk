import React from 'react';
import { HealthCard } from '../components/HealthCard';
import { TrendChart } from '../components/TrendChart';
import { generateHistoricalData } from '../hooks/useSimulatedData';
import { Zap, Target, Timer, TrendingUp } from 'lucide-react';

export const PerformanceMode: React.FC = () => {
  const loadHistory = generateHistoricalData(10, 65, 20);

  return (
    <div className="space-y-6 pb-24">
      <header className="px-2">
        <h1 className="text-2xl font-bold text-white tracking-tight">Performance Mode</h1>
        <p className="text-zinc-500 text-sm">Real-time Athletic Load Analysis</p>
      </header>

      <div className="grid grid-cols-2 gap-4">
        <HealthCard className="bg-amber-500/10 border-amber-500/20">
          <Zap size={20} className="text-amber-400 mb-2" />
          <p className="text-[10px] text-zinc-500 uppercase mb-1">Current Load</p>
          <p className="text-3xl font-bold text-white">742</p>
          <p className="text-[10px] text-amber-400 mt-1">+12% vs Baseline</p>
        </HealthCard>

        <HealthCard className="bg-teal-500/10 border-teal-500/20">
          <Target size={20} className="text-teal-400 mb-2" />
          <p className="text-[10px] text-zinc-500 uppercase mb-1">Efficiency</p>
          <p className="text-3xl font-bold text-white">94%</p>
          <p className="text-[10px] text-teal-400 mt-1">Peak Zone</p>
        </HealthCard>
      </div>

      <HealthCard title="Cardiac Load Analysis">
        <div className="mt-4 space-y-6">
          {[
            { zone: 'Zone 5 (Anaerobic)', value: 5, color: 'bg-rose-500' },
            { zone: 'Zone 4 (Threshold)', value: 25, color: 'bg-orange-500' },
            { zone: 'Zone 3 (Aerobic)', value: 45, color: 'bg-amber-500' },
            { zone: 'Zone 2 (Base)', value: 20, color: 'bg-teal-500' },
            { zone: 'Zone 1 (Recovery)', value: 5, color: 'bg-blue-500' },
          ].map((zone, i) => (
            <div key={i} className="space-y-1.5">
              <div className="flex justify-between text-[10px] font-medium">
                <span className="text-zinc-400">{zone.zone}</span>
                <span className="text-white">{zone.value}%</span>
              </div>
              <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
                <div className={`h-full ${zone.color}`} style={{ width: `${zone.value}%` }} />
              </div>
            </div>
          ))}
        </div>
      </HealthCard>

      <HealthCard title="Recovery Timeline" subtitle="Estimated Readiness">
        <div className="mt-4">
          <TrendChart data={loadHistory} height={120} color="#8b5cf6" />
        </div>
        <div className="mt-6 flex items-center justify-between p-4 rounded-2xl bg-zinc-800/50">
          <div className="flex items-center gap-3">
            <Timer size={18} className="text-zinc-400" />
            <span className="text-sm text-white">Full Recovery In</span>
          </div>
          <span className="text-lg font-bold text-teal-400">14h 22m</span>
        </div>
      </HealthCard>

      <HealthCard title="Session Summary">
        <div className="grid grid-cols-2 gap-4 mt-2">
          <div className="p-3 rounded-xl bg-zinc-800/30">
            <p className="text-[9px] text-zinc-500 uppercase mb-1">Avg Heart Rate</p>
            <p className="text-lg font-bold text-white">142 BPM</p>
          </div>
          <div className="p-3 rounded-xl bg-zinc-800/30">
            <p className="text-[9px] text-zinc-500 uppercase mb-1">Max Heart Rate</p>
            <p className="text-lg font-bold text-white">178 BPM</p>
          </div>
          <div className="p-3 rounded-xl bg-zinc-800/30">
            <p className="text-[9px] text-zinc-500 uppercase mb-1">Calories</p>
            <p className="text-lg font-bold text-white">842 kcal</p>
          </div>
          <div className="p-3 rounded-xl bg-zinc-800/30">
            <p className="text-[9px] text-zinc-500 uppercase mb-1">Strain</p>
            <p className="text-lg font-bold text-white">16.4</p>
          </div>
        </div>
      </HealthCard>
    </div>
  );
};
