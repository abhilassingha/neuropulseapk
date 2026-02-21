import React from 'react';
import { HealthCard } from '../components/HealthCard';
import { TrendChart } from '../components/TrendChart';
import { useSimulatedData, generateHistoricalData } from '../hooks/useSimulatedData';
import { Wind, Zap, Activity, Info } from 'lucide-react';
import { motion } from 'motion/react';

export const AutonomicScreen: React.FC = () => {
  const respHistory = generateHistoricalData(20, 14, 2);
  const stressHistory = generateHistoricalData(20, 22, 10);
  const { respiratory } = useSimulatedData();

  return (
    <div className="space-y-6 pb-24">
      <header className="px-2">
        <h1 className="text-2xl font-bold text-white tracking-tight">Respiratory & Autonomic</h1>
        <p className="text-zinc-500 text-sm">Nervous System Balance</p>
      </header>

      <HealthCard title="Autonomic Balance" subtitle="Sympathetic vs Parasympathetic">
        <div className="mt-6 flex flex-col gap-6">
          <div className="relative h-4 bg-zinc-800 rounded-full overflow-hidden">
            <div className="absolute inset-0 flex">
              <div className="flex-1 bg-blue-500/40" />
              <div className="flex-1 bg-amber-500/40" />
            </div>
            <motion.div 
              initial={{ left: '50%' }}
              animate={{ left: `${respiratory.autonomicBalance}%` }}
              className="absolute top-0 bottom-0 w-1 bg-white shadow-[0_0_10px_rgba(255,255,255,0.5)] z-10"
            />
          </div>
          <div className="flex justify-between text-[10px] font-semibold uppercase tracking-widest">
            <span className="text-blue-400">Parasympathetic</span>
            <span className="text-amber-400">Sympathetic</span>
          </div>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-4">
          <div>
            <p className="text-[10px] text-zinc-500 uppercase mb-1">Stress Index</p>
            <p className="text-2xl font-bold text-white">{Math.round(respiratory.stressIndex)}</p>
          </div>
          <div>
            <p className="text-[10px] text-zinc-500 uppercase mb-1">Recovery State</p>
            <p className="text-2xl font-bold text-teal-400">Optimal</p>
          </div>
        </div>
      </HealthCard>

      <HealthCard title="Respiratory Rate" subtitle="Breaths Per Minute">
        <div className="flex items-baseline gap-2 mt-2">
          <span className="text-4xl font-bold text-white">{Math.round(respiratory.rate)}</span>
          <span className="text-zinc-500 text-xs">BPM</span>
        </div>
        <div className="mt-6">
          <TrendChart data={respHistory} height={120} color="#3b82f6" />
        </div>
      </HealthCard>

      <HealthCard title="Stress Trend (24h)">
        <div className="mt-4">
          <TrendChart data={stressHistory} height={100} color="#f59e0b" />
        </div>
      </HealthCard>

      <div className="p-4 rounded-3xl bg-blue-500/5 border border-blue-500/10 flex gap-4">
        <Info size={20} className="text-blue-400 shrink-0" />
        <p className="text-xs text-zinc-400 leading-relaxed">
          Your autonomic nervous system is currently showing strong parasympathetic dominance, 
          indicating high readiness for physical or cognitive load.
        </p>
      </div>
    </div>
  );
};
