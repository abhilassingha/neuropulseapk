import React from 'react';
import { HealthCard } from '../components/HealthCard';
import { TrendChart } from '../components/TrendChart';
import { useSimulatedData, generateHistoricalData } from '../hooks/useSimulatedData';
import { Activity, Battery, Heart, Shield, Wind, AlertCircle, Signal } from 'lucide-react';
import { motion } from 'motion/react';

export const HealthOverview: React.FC = () => {
  const { cardiac, perfusion, respiratory } = useSimulatedData();
  const hrHistory = generateHistoricalData(20, 70, 5);

  return (
    <div className="space-y-6 pb-24">
      {/* Header */}
      <header className="flex justify-between items-center px-2">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">NeuroPulse</h1>
          <p className="text-zinc-500 text-sm">Clinical Monitoring Active</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-zinc-900/80 px-3 py-1.5 rounded-full border border-white/5">
            <Signal size={12} className="text-teal-400" />
            <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">98% Quality</span>
          </div>
          <div className="flex items-center gap-1.5 bg-zinc-900/80 px-3 py-1.5 rounded-full border border-white/5">
            <Battery size={14} className="text-teal-400" />
            <span className="text-xs font-medium text-zinc-300">84%</span>
          </div>
        </div>
      </header>

      {/* Trust Badge */}
      <div className="flex items-center gap-2 px-2 py-1 bg-teal-500/5 border border-teal-500/10 rounded-lg w-fit">
        <Shield size={12} className="text-teal-400" />
        <span className="text-[10px] text-teal-400 font-medium uppercase tracking-wider">HIPAA-Ready Architecture • Encrypted</span>
      </div>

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

        <HealthCard title="Monitoring Reliability" subtitle="Signal Integrity">
          <div className="flex items-baseline gap-1 mt-2">
            <span className="text-4xl font-bold text-teal-400 tabular-nums">99.2</span>
            <span className="text-zinc-500 text-xs font-medium">%</span>
          </div>
          <div className="mt-4 space-y-3">
            <div className="flex items-center justify-between text-[10px] text-zinc-500">
              <span>Contact Quality</span>
              <span className="text-teal-400 font-bold">Optimal</span>
            </div>
            <div className="h-1 bg-zinc-800 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '99.2%' }}
                className="h-full bg-teal-400"
              />
            </div>
            <div className="flex items-center justify-between text-[10px] text-zinc-500">
              <span>Data Integrity</span>
              <span className="text-teal-400 font-bold">Verified</span>
            </div>
          </div>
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
          <Activity size={16} className="text-purple-400 mb-2" />
          <span className="text-lg font-bold text-white">{Math.round(perfusion.oxygenation)}%</span>
          <span className="text-[9px] text-zinc-500 uppercase tracking-wider">SpO2</span>
        </HealthCard>
        <HealthCard className="p-4 flex flex-col items-center text-center">
          <Shield size={16} className="text-teal-400 mb-2" />
          <span className="text-lg font-bold text-white">Active</span>
          <span className="text-[9px] text-zinc-500 uppercase tracking-wider">ECG Sync</span>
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

      {/* Physiological Deviation Alert */}
      <div className="fixed right-4 top-1/2 -translate-y-1/2 flex flex-col gap-4 z-40">
        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-12 h-12 rounded-full bg-zinc-900 border border-white/10 flex items-center justify-center backdrop-blur-md shadow-lg"
        >
          <AlertCircle size={24} className="text-teal-400" />
        </motion.button>
      </div>
    </div>
  );
};
