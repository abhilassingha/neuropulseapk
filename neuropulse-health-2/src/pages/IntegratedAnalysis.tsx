import React, { useState } from 'react';
import { HealthCard } from '../components/HealthCard';
import { ECGWaveform } from '../components/ECGWaveform';
import { TrendChart } from '../components/TrendChart';
import { useSimulatedData, generateHistoricalData } from '../hooks/useSimulatedData';
import { Activity, Wind, Brain, Heart, Shield, AlertTriangle, Info } from 'lucide-react';
import { motion } from 'motion/react';

export const IntegratedAnalysis: React.FC = () => {
  const { ecgWaveform, cardiac, perfusion, respiratory, cerebral } = useSimulatedData();
  const dummyWave = generateHistoricalData(100, 50, 5).map(d => d.value / 100);
  const [visibleSignals, setVisibleSignals] = useState({
    ecg: true,
    nirs: true,
    contraction: true,
    perfusion: true,
    oxygenation: true,
    respiratory: true
  });

  const asymmetry = Math.abs(cerebral.leftRSO2 - cerebral.rightRSO2);
  const isAsymmetryHigh = asymmetry > 8;
  const isHypoperfusion = cerebral.leftRSO2 < 60 || cerebral.rightRSO2 < 60;

  const getRSO2Color = (val: number) => {
    if (val < 55) return 'text-rose-500';
    if (val < 65) return 'text-amber-500';
    return 'text-teal-400';
  };

  return (
    <div className="space-y-6 pb-24">
      <header className="px-2 flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Integrated Analysis</h1>
          <p className="text-zinc-500 text-sm">Multimodal Physiological Intelligence</p>
        </div>
        <div className="flex gap-1">
          {Object.entries(visibleSignals).map(([key, val]) => (
            <button
              key={key}
              onClick={() => setVisibleSignals(prev => ({ ...prev, [key]: !val }))}
              className={`w-6 h-6 rounded flex items-center justify-center transition-colors ${val ? 'bg-teal-500/20 text-teal-400' : 'bg-zinc-900 text-zinc-600'}`}
            >
              <div className="w-1 h-1 rounded-full bg-current" />
            </button>
          ))}
        </div>
      </header>

      {/* Cerebral Oxygenation (NIRS) Panel */}
      {visibleSignals.nirs && (
        <HealthCard 
          className={`relative overflow-hidden border-indigo-500/20 bg-indigo-500/5 transition-all duration-500 ${isHypoperfusion ? 'ring-2 ring-rose-500/50' : ''}`}
          title="Cerebral Oxygenation (NIRS-Based)"
          subtitle="Real-Time Brain Perfusion Monitoring"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 blur-3xl -z-10" />
          
          <div className="grid grid-cols-2 gap-6 mt-4">
            <div className="space-y-4">
              <div className="flex items-baseline gap-4">
                <div className="space-y-1">
                  <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider">Left rSO₂</p>
                  <p className={`text-4xl font-bold tabular-nums ${getRSO2Color(cerebral.leftRSO2)}`}>
                    {Math.round(cerebral.leftRSO2)}%
                  </p>
                </div>
                <div className="space-y-1">
                  <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-wider">Right rSO₂</p>
                  <p className={`text-4xl font-bold tabular-nums ${getRSO2Color(cerebral.rightRSO2)}`}>
                    {Math.round(cerebral.rightRSO2)}%
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-[10px]">
                  <span className="text-zinc-500">Trend: <span className="text-zinc-300 capitalize">{cerebral.trend}</span></span>
                  <span className="text-zinc-500">Perfusion: <span className="text-teal-400">Adequate</span></span>
                </div>
                <div className="flex justify-between text-[10px]">
                  <span className="text-zinc-500">Brain-Heart Synchrony: <span className="text-indigo-400">{cerebral.synchronyIndex.toFixed(2)}</span></span>
                </div>
              </div>
            </div>

            <div className="h-[100px] relative">
              <div className="absolute inset-0 bg-zinc-950/50 rounded-xl border border-white/5 overflow-hidden">
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                  <div className="w-full h-full" style={{ backgroundImage: 'linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)', backgroundSize: '20px 20px' }} />
                </div>
                <TrendChart 
                  data={generateHistoricalData(30, cerebral.leftRSO2, 2)} 
                  height={100} 
                  color="#818cf8" 
                />
                <div className="absolute inset-0 opacity-50">
                  <TrendChart 
                    data={generateHistoricalData(30, cerebral.rightRSO2, 2)} 
                    height={100} 
                    color="#4338ca" 
                  />
                </div>
              </div>
              <p className="absolute -bottom-4 right-0 text-[8px] text-zinc-600 uppercase font-mono">Last 5 Minutes</p>
            </div>
          </div>

          {/* Alerts & Integration Messages */}
          <div className="mt-6 space-y-2">
            {isHypoperfusion && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 p-2 rounded-lg bg-rose-500/10 border border-rose-500/20 text-rose-500 text-[10px] font-bold"
              >
                <AlertTriangle size={14} />
                ⚠ Cerebral Hypoperfusion Alert: Critical rSO₂ Levels Detected
              </motion.div>
            )}
            {isAsymmetryHigh && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex items-center gap-2 p-2 rounded-lg bg-amber-500/10 border border-amber-500/20 text-amber-500 text-[10px] font-bold"
              >
                <AlertTriangle size={14} />
                ⚠ Hemispheric Oxygenation Asymmetry Detected ({asymmetry.toFixed(1)}%)
              </motion.div>
            )}
            
            {(cardiac.heartRate > 100 || cardiac.heartRate < 50) && (
              <div className="flex items-center gap-2 p-2 rounded-lg bg-zinc-900/50 border border-white/5 text-zinc-400 text-[10px]">
                <Info size={14} className="text-indigo-400" />
                Cerebral Perfusion Impact Monitoring Active (HR Instability Detected)
              </div>
            )}

            {perfusion.oxygenation > 95 && (cerebral.leftRSO2 < 65 || cerebral.rightRSO2 < 65) && (
              <div className="flex items-center gap-2 p-2 rounded-lg bg-zinc-900/50 border border-white/5 text-zinc-400 text-[10px]">
                <Shield size={14} className="text-amber-400" />
                Possible Central Perfusion Mismatch (SpO₂ Normal / NIRS Declining)
              </div>
            )}
          </div>

          <div className="mt-4 pt-4 border-t border-white/5 flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <div className={`w-1.5 h-1.5 rounded-full ${cerebral.signalQuality === 'optimal' ? 'bg-teal-400' : cerebral.signalQuality === 'artifact' ? 'bg-amber-400' : 'bg-rose-500'}`} />
                <span className="text-[9px] text-zinc-500 uppercase font-bold">NIRS Signal: {cerebral.signalQuality}</span>
              </div>
            </div>
            <p className="text-[8px] text-zinc-600 italic">
              NIRS-based non-invasive cerebral oxygenation monitoring support. Not a replacement for hospital diagnostic imaging.
            </p>
          </div>
        </HealthCard>
      )}

      <div className="space-y-2 relative">
        {/* Vertical Sync Line */}
        <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-teal-500/20 z-20 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-teal-500/50" />
        </div>

        {visibleSignals.ecg && (
          <div className="relative">
            <div className="absolute top-2 left-4 flex items-center gap-2 z-10">
              <Activity size={10} className="text-teal-400" />
              <span className="text-[7px] font-bold text-zinc-500 uppercase tracking-widest">Live ECG Waveform</span>
            </div>
            <HealthCard className="p-0 bg-black border-zinc-800 h-[80px]">
              <ECGWaveform data={ecgWaveform} height={80} color="#2dd4bf" showGrid={false} />
            </HealthCard>
          </div>
        )}

        {visibleSignals.contraction && (
          <div className="relative">
            <div className="absolute top-2 left-4 flex items-center gap-2 z-10">
              <Heart size={10} className="text-rose-500" />
              <span className="text-[7px] font-bold text-zinc-500 uppercase tracking-widest">Mechanical Contraction</span>
            </div>
            <HealthCard className="p-0 bg-black border-zinc-800 h-[80px]">
              <ECGWaveform data={dummyWave} height={80} color="#f43f5e" showGrid={false} />
            </HealthCard>
          </div>
        )}

        {visibleSignals.perfusion && (
          <div className="relative">
            <div className="absolute top-2 left-4 flex items-center gap-2 z-10">
              <Activity size={10} className="text-amber-500" />
              <span className="text-[7px] font-bold text-zinc-500 uppercase tracking-widest">Perfusion Pulse Wave</span>
            </div>
            <HealthCard className="p-0 bg-black border-zinc-800 h-[80px]">
              <ECGWaveform data={dummyWave.map(v => v * 0.8)} height={80} color="#f59e0b" showGrid={false} />
            </HealthCard>
          </div>
        )}

        {visibleSignals.oxygenation && (
          <div className="relative">
            <div className="absolute top-2 left-4 flex items-center gap-2 z-10">
              <Brain size={10} className="text-blue-500" />
              <span className="text-[7px] font-bold text-zinc-500 uppercase tracking-widest">Oxygenation Trend (SpO2 %)</span>
            </div>
            <HealthCard className="p-0 bg-black border-zinc-800 h-[80px]">
              <TrendChart data={generateHistoricalData(20, 98, 1)} height={80} color="#3b82f6" />
            </HealthCard>
          </div>
        )}

        {visibleSignals.respiratory && (
          <div className="relative">
            <div className="absolute top-2 left-4 flex items-center gap-2 z-10">
              <Wind size={10} className="text-purple-500" />
              <span className="text-[7px] font-bold text-zinc-500 uppercase tracking-widest">Respiratory Waveform</span>
            </div>
            <HealthCard className="p-0 bg-black border-zinc-800 h-[80px]">
              <ECGWaveform data={dummyWave.map(v => Math.sin(v * 5) * 0.5 + 0.5)} height={80} color="#a855f7" showGrid={false} />
            </HealthCard>
          </div>
        )}
      </div>

      <div className="flex justify-center mt-4">
        <div className="flex items-center gap-4 text-[10px] text-zinc-500 font-mono">
          <span>T-5s</span>
          <div className="w-32 h-[1px] bg-zinc-800" />
          <span>T-0s (Live)</span>
        </div>
      </div>
    </div>
  );
};
