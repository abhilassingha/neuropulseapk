import React from 'react';
import { HealthCard } from '../components/HealthCard';
import { TrendChart } from '../components/TrendChart';
import { useSimulatedData, generateHistoricalData } from '../hooks/useSimulatedData';
import { Activity, Battery, Heart, Zap, Wind, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

export const Dashboard: React.FC = () => {
  const { cardiac, perfusion, respiratory } = useSimulatedData();
  const hrHistory = generateHistoricalData(20, 70, 5);

  return (
    <div className="space-y-6 pb-24">
      {/* Header */}
      <header className="flex justify-between items-center px-2">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">NeuroPulse</h1>
          <p className="text-zinc-500 text-sm">System Active • High Fidelity</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 bg-zinc-900/80 px-3 py-1.5 rounded-full border border-white/5">
            <Battery size={14} className="text-teal-400" />
            <span className="text-xs font-medium text-zinc-300">84%</span>
          </div>
          <motion.div 
            whileTap={{ scale: 0.9 }}
            className="w-10 h-10 rounded-full bg-zinc-900 border border-white/5 flex items-center justify-center overflow-hidden"
          >
            <img src="https://picsum.photos/seed/user/100/100" alt="Profile" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
          </motion.div>
        </div>
      </header>

      {/* Primary Metrics Grid */}
      <div className="grid grid-cols-2 gap-4">
        <HealthCard title="Heart Rate" className="relative overflow-hidden">
          <div className="flex items-baseline gap-1 mt-2">
            <span className="text-4xl font-bold text-white tabular-nums">
              {Math.round(cardiac.heartRate)}
            </span>
            <span className="text-zinc-500 text-xs font-medium">BPM</span>
          </div>
          <div className="mt-4">
            <TrendChart data={hrHistory} height={60} />
          </div>
          <div className="absolute top-5 right-5">
            <Heart size={16} className="text-rose-500 animate-pulse" />
          </div>
        </HealthCard>

        <HealthCard title="Recovery" subtitle="Optimal State">
          <div className="flex items-baseline gap-1 mt-2">
            <span className="text-4xl font-bold text-teal-400 tabular-nums">88</span>
            <span className="text-zinc-500 text-xs font-medium">%</span>
          </div>
          <div className="mt-4 flex items-center gap-2">
            <div className="flex-1 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '88%' }}
                className="h-full bg-teal-400"
              />
            </div>
          </div>
          <p className="text-[10px] text-zinc-500 mt-3">Ready for high-intensity load</p>
        </HealthCard>
      </div>

      {/* Secondary Metrics */}
      <div className="grid grid-cols-3 gap-3">
        <HealthCard className="p-4 flex flex-col items-center text-center">
          <Wind size={16} className="text-blue-400 mb-2" />
          <span className="text-lg font-bold text-white">{Math.round(respiratory.rate)}</span>
          <span className="text-[9px] text-zinc-500 uppercase tracking-wider">Resp Rate</span>
        </HealthCard>
        <HealthCard className="p-4 flex flex-col items-center text-center">
          <Zap size={16} className="text-amber-400 mb-2" />
          <span className="text-lg font-bold text-white">{Math.round(respiratory.autonomicBalance)}</span>
          <span className="text-[9px] text-zinc-500 uppercase tracking-wider">Autonomic</span>
        </HealthCard>
        <HealthCard className="p-4 flex flex-col items-center text-center">
          <Activity size={16} className="text-purple-400 mb-2" />
          <span className="text-lg font-bold text-white">{perfusion.oxygenation}%</span>
          <span className="text-[9px] text-zinc-500 uppercase tracking-wider">SpO2</span>
        </HealthCard>
      </div>

      {/* Status Banner */}
      <HealthCard className="bg-teal-500/5 border-teal-500/20">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-teal-500/20 flex items-center justify-center">
            <Activity size={18} className="text-teal-400" />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-white">Cardiac Rhythm: {cardiac.rhythmStatus}</h4>
            <p className="text-xs text-zinc-400">Continuous monitoring active. No deviations detected.</p>
          </div>
        </div>
      </HealthCard>

      {/* Emergency Signal Column (as requested) */}
      <div className="fixed right-4 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-40">
        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-12 h-12 rounded-full bg-rose-500/10 border border-rose-500/30 flex items-center justify-center backdrop-blur-md shadow-lg shadow-rose-500/20"
        >
          <AlertCircle size={24} className="text-rose-500" />
        </motion.button>
      </div>
    </div>
  );
};
