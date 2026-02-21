import React from 'react';
import { HealthCard } from '../components/HealthCard';
import { TrendChart } from '../components/TrendChart';
import { useSimulatedData, generateHistoricalData } from '../hooks/useSimulatedData';
import { Brain, Activity, Zap, RefreshCcw } from 'lucide-react';

export const CerebralMonitoring: React.FC = () => {
  const oxyHistory = generateHistoricalData(20, 98, 1);
  const perfHistory = generateHistoricalData(20, 4.2, 0.5);
  const { perfusion } = useSimulatedData();

  return (
    <div className="space-y-6 pb-24">
      <header className="px-2">
        <h1 className="text-2xl font-bold text-white tracking-tight">Cerebral & Perfusion</h1>
        <p className="text-zinc-500 text-sm">Hemodynamic Stability Index</p>
      </header>

      <HealthCard title="Oxygenation Trend" subtitle="Cerebral SpO2">
        <div className="flex items-baseline gap-2 mt-2">
          <span className="text-4xl font-bold text-white">{perfusion.oxygenation}%</span>
          <span className="text-teal-400 text-xs font-medium">Stable</span>
        </div>
        <div className="mt-6">
          <TrendChart data={oxyHistory} height={150} showGrid color="#0ea5e9" />
        </div>
      </HealthCard>

      <div className="grid grid-cols-2 gap-4">
        <HealthCard title="Perfusion Index" subtitle="Micro-circulation">
          <div className="mt-2">
            <span className="text-3xl font-bold text-white">{perfusion.perfusionIndex.toFixed(1)}</span>
          </div>
          <div className="mt-4">
            <TrendChart data={perfHistory} height={60} color="#f59e0b" />
          </div>
        </HealthCard>

        <HealthCard title="Symmetry" subtitle="Left-Right Balance">
          <div className="mt-2 flex flex-col items-center justify-center py-4">
            <div className="relative w-24 h-24 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="48"
                  cy="48"
                  r="40"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  className="text-zinc-800"
                />
                <circle
                  cx="48"
                  cy="48"
                  r="40"
                  stroke="currentColor"
                  strokeWidth="8"
                  fill="transparent"
                  strokeDasharray={251.2}
                  strokeDashoffset={0}
                  className="text-teal-400"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-xl font-bold text-white">100</span>
                <span className="text-[8px] text-zinc-500 uppercase">Index</span>
              </div>
            </div>
          </div>
        </HealthCard>
      </div>

      <HealthCard title="Hemodynamic Analysis">
        <div className="space-y-4 mt-2">
          <div className="p-4 rounded-2xl bg-zinc-800/30 border border-white/5">
            <div className="flex items-center gap-3 mb-2">
              <Brain size={16} className="text-purple-400" />
              <h4 className="text-sm font-semibold text-white">Cerebral Perfusion</h4>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Current perfusion levels indicate optimal oxygen delivery to the prefrontal cortex. 
              Variability is within normal physiological ranges for resting state.
            </p>
          </div>
          
          <div className="p-4 rounded-2xl bg-zinc-800/30 border border-white/5">
            <div className="flex items-center gap-3 mb-2">
              <RefreshCcw size={16} className="text-blue-400" />
              <h4 className="text-sm font-semibold text-white">Vascular Response</h4>
            </div>
            <p className="text-xs text-zinc-400 leading-relaxed">
              Systemic vascular resistance is stable. No significant shifts in peripheral perfusion detected in the last 4 hours.
            </p>
          </div>
        </div>
      </HealthCard>
    </div>
  );
};
