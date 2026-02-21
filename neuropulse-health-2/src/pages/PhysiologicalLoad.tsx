import React from 'react';
import { HealthCard } from '../components/HealthCard';
import { TrendChart } from '../components/TrendChart';
import { generateHistoricalData } from '../hooks/useSimulatedData';
import { Zap, Target, Timer, TrendingUp } from 'lucide-react';

export const PhysiologicalLoad: React.FC = () => {
  const loadHistory = generateHistoricalData(10, 65, 20);

  return (
    <div className="space-y-6 pb-24">
      <header className="px-2">
        <h1 className="text-2xl font-bold text-white tracking-tight">Physiological Load</h1>
        <p className="text-zinc-500 text-sm">System Stress & Adaptive Analysis</p>
      </header>

      <div className="grid grid-cols-2 gap-4">
        <HealthCard className="bg-amber-500/10 border-amber-500/20">
          <Zap size={20} className="text-amber-400 mb-2" />
          <p className="text-[10px] text-zinc-500 uppercase mb-1">Cardiac Activity Index</p>
          <p className="text-3xl font-bold text-white">742</p>
          <p className="text-[10px] text-amber-400 mt-1">+12% vs Baseline</p>
        </HealthCard>

        <HealthCard className="bg-teal-500/10 border-teal-500/20">
          <Target size={20} className="text-teal-400 mb-2" />
          <p className="text-[10px] text-zinc-500 uppercase mb-1">Cardiac Efficiency Index</p>
          <p className="text-3xl font-bold text-white">94%</p>
          <p className="text-[10px] text-teal-400 mt-1">Optimal Range</p>
        </HealthCard>
      </div>

      <HealthCard title="Cardiac State Analysis">
        <div className="mt-4 space-y-6">
          {[
            { zone: 'High Intensity Cardiac State', value: 5, color: 'bg-rose-500' },
            { zone: 'Threshold Adaptation', value: 25, color: 'bg-orange-500' },
            { zone: 'High Adaptation State', value: 45, color: 'bg-amber-500' },
            { zone: 'Steady State Baseline', value: 20, color: 'bg-teal-500' },
            { zone: 'Restorative State', value: 5, color: 'bg-blue-500' },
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
    </div>
  );
};
