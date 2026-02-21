import React, { useState, useEffect } from 'react';
import { HealthCard } from '../components/HealthCard';
import { ECGWaveform } from '../components/ECGWaveform';
import { useSimulatedData } from '../hooks/useSimulatedData';
import { Play, Square, Save, Activity, Signal, Timer } from 'lucide-react';
import { motion } from 'motion/react';

export const LiveECG: React.FC = () => {
  const { ecgWaveform, cardiac } = useSimulatedData();
  const [isRecording, setIsRecording] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [selectedLead, setSelectedLead] = useState('Lead II');

  useEffect(() => {
    let interval: any;
    if (isRecording) {
      interval = setInterval(() => setSeconds(s => s + 1), 1000);
    } else {
      setSeconds(0);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const formatTime = (s: number) => {
    const mins = Math.floor(s / 60);
    const secs = s % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6 pb-24">
      <header className="px-2 flex justify-between items-end">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Live ECG</h1>
          <p className="text-zinc-500 text-sm">Clinical Telemetry Standard</p>
        </div>
        <div className="flex items-center gap-2 bg-zinc-900 px-3 py-1 rounded-full border border-white/5">
          <div className="w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse" />
          <span className="text-[10px] font-bold text-zinc-300 uppercase">Live Stream</span>
        </div>
      </header>

      <HealthCard className="p-0 overflow-hidden bg-black border-zinc-800">
        <div className="p-4 border-b border-white/5 flex justify-between items-center">
          <div className="flex gap-2">
            {['Lead I', 'Lead II', 'Lead III', 'Derived'].map(lead => (
              <button
                key={lead}
                onClick={() => setSelectedLead(lead)}
                className={`px-3 py-1 rounded-full text-[10px] font-bold transition-colors ${
                  selectedLead === lead ? 'bg-teal-500 text-black' : 'bg-zinc-900 text-zinc-500'
                }`}
              >
                {lead}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-teal-500/10 border border-teal-500/20">
              <div className="w-1.5 h-1.5 rounded-full bg-teal-400" />
              <span className="text-[8px] font-bold text-teal-400 uppercase">Signal: Optimal</span>
            </div>
          </div>
        </div>
        
        <div className="relative h-[240px] bg-zinc-950">
          <ECGWaveform data={ecgWaveform} height={240} color="#2dd4bf" />
          
          {/* Amplitude Scale */}
          <div className="absolute left-2 top-1/2 -translate-y-1/2 flex flex-col items-center gap-1">
            <div className="w-[1px] h-10 bg-zinc-800" />
            <span className="text-[8px] text-zinc-600 font-mono">1mV</span>
            <div className="w-[1px] h-10 bg-zinc-800" />
          </div>

          {/* Beat Markers */}
          <div className="absolute top-4 left-4 flex gap-1 items-center">
            <Activity size={10} className="text-rose-500" />
            <span className="text-[8px] font-bold uppercase tracking-widest text-zinc-500">R-Peak Detection Active</span>
          </div>
          
          <div className="absolute bottom-4 right-4 flex items-center gap-4">
            <div className="text-right">
              <p className="text-[8px] text-zinc-500 uppercase">Heart Rate</p>
              <p className="text-xl font-bold text-white tabular-nums">{Math.round(cardiac.heartRate)} <span className="text-[10px] font-normal text-zinc-500">BPM</span></p>
            </div>
          </div>
        </div>

        <div className="p-4 bg-zinc-900/50 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Timer size={16} className="text-zinc-500" />
            <span className="text-sm font-mono text-white">{formatTime(seconds)}</span>
            {isRecording && (
              <span className="text-[8px] font-bold text-rose-500 uppercase animate-pulse">Recording Snapshot</span>
            )}
          </div>
          <div className="flex gap-3">
            {!isRecording ? (
              <button 
                onClick={() => setIsRecording(true)}
                className="flex items-center gap-2 bg-teal-500 text-black px-4 py-2 rounded-xl text-xs font-bold"
              >
                <Play size={14} fill="currentColor" />
                30s Snapshot
              </button>
            ) : (
              <button 
                onClick={() => setIsRecording(false)}
                className="flex items-center gap-2 bg-rose-500 text-white px-4 py-2 rounded-xl text-xs font-bold"
              >
                <Square size={14} fill="currentColor" />
                Stop
              </button>
            )}
            <button className="p-2 bg-zinc-800 text-zinc-400 rounded-xl hover:text-white transition-colors">
              <Save size={18} />
            </button>
          </div>
        </div>
      </HealthCard>

      <div className="text-center px-8">
        <p className="text-[10px] text-zinc-600 leading-relaxed italic">
          “Continuous monitoring support. Clinical decisions require physician review.”
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <HealthCard title="Signal Quality" subtitle="Lead Placement">
          <div className="mt-2 flex items-center gap-2">
            <div className="flex-1 h-1.5 bg-zinc-800 rounded-full overflow-hidden">
              <div className="h-full bg-teal-400 w-[98%]" />
            </div>
            <span className="text-[10px] text-zinc-400">98%</span>
          </div>
        </HealthCard>
        <HealthCard title="Beat Interval" subtitle="R-R Variability">
          <div className="mt-2 text-xl font-bold text-white">
            842 <span className="text-[10px] font-normal text-zinc-500">ms</span>
          </div>
        </HealthCard>
      </div>
    </div>
  );
};
