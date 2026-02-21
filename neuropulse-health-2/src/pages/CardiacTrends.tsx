import React from 'react';
import { HealthCard } from '../components/HealthCard';
import { TrendChart } from '../components/TrendChart';
import { useSimulatedData, generateHistoricalData } from '../hooks/useSimulatedData';
import { Activity, Heart, ChevronRight, Clock } from 'lucide-react';

export const CardiacTrends: React.FC = () => {
  const hrHistory = generateHistoricalData(24, 68, 12);
  const hrvHistory = generateHistoricalData(24, 45, 15);
  const { cardiac } = useSimulatedData();

  return (
    <div className="space-y-6 pb-24">
      <header className="px-2">
        <h1 className="text-2xl font-bold text-white tracking-tight">Cardiac Trends</h1>
        <p className="text-zinc-500 text-sm">24-Hour Physiological Analysis</p>
      </header>

      <HealthCard title="Heart Rate (24h)" subtitle="Average: 72 BPM">
        <div className="mt-4">
          <TrendChart data={hrHistory} height={180} showGrid color="#f43f5e" />
        </div>
        <div className="flex justify-between mt-4 text-[10px] text-zinc-500 font-mono">
          <span>00:00</span>
          <span>06:00</span>
          <span>12:00</span>
          <span>18:00</span>
          <span>23:59</span>
        </div>
      </HealthCard>

      <div className="grid grid-cols-2 gap-4">
        <HealthCard title="HRV Trend" subtitle="Autonomic Health">
          <div className="mt-2">
            <span className="text-3xl font-bold text-white">{Math.round(cardiac.hrv)}</span>
            <span className="text-zinc-500 text-xs ml-1">ms</span>
          </div>
          <div className="mt-4">
            <TrendChart data={hrvHistory} height={60} color="#8b5cf6" />
          </div>
        </HealthCard>

        <HealthCard title="Consistency" subtitle="Beat-to-Beat">
          <div className="mt-2">
            <span className="text-3xl font-bold text-white">{cardiac.beatConsistency.toFixed(1)}</span>
            <span className="text-zinc-500 text-xs ml-1">%</span>
          </div>
          <div className="mt-6 flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
            <span className="text-[10px] text-zinc-400 uppercase tracking-wider">High Stability</span>
          </div>
        </HealthCard>
      </div>

      <HealthCard title="Rhythm Log" subtitle="Recent Events">
        <div className="space-y-4 mt-4">
          {[
            { time: '08:42 AM', event: 'Normal Sinus Rhythm', status: 'Optimal' },
            { time: '04:15 AM', event: 'Resting Baseline', status: 'Stable' },
            { time: 'Yesterday', event: 'Elevated Load', status: 'Exercise' },
          ].map((log, i) => (
            <div key={i} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-zinc-800 flex items-center justify-center">
                  <Clock size={14} className="text-zinc-400" />
                </div>
                <div>
                  <p className="text-sm font-medium text-white">{log.event}</p>
                  <p className="text-[10px] text-zinc-500">{log.time}</p>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-[10px] font-medium text-zinc-400">{log.status}</span>
                <ChevronRight size={14} className="text-zinc-600" />
              </div>
            </div>
          ))}
        </div>
      </HealthCard>
    </div>
  );
};
