import React, { useState } from 'react';
import { HealthCard } from '../components/HealthCard';
import { MonitoringProfile } from '../types';
import { Shield, Cloud, Download, Share2, ToggleLeft, ToggleRight, CheckCircle2 } from 'lucide-react';

export const DataPrivacy: React.FC = () => {
  const [profile, setProfile] = useState<MonitoringProfile>('general');

  return (
    <div className="space-y-6 pb-24">
      <header className="px-2">
        <h1 className="text-2xl font-bold text-white tracking-tight">System Settings</h1>
        <p className="text-zinc-500 text-sm">Monitoring Profile & Privacy</p>
      </header>

      <HealthCard title="Monitoring Profile">
        <div className="mt-4 space-y-3">
          {(['general', 'performance', 'high-risk'] as MonitoringProfile[]).map((p) => (
            <button
              key={p}
              onClick={() => setProfile(p)}
              className={`w-full flex items-center justify-between p-4 rounded-2xl border transition-all ${
                profile === p 
                  ? 'bg-teal-500/10 border-teal-500/50 text-white' 
                  : 'bg-zinc-900 border-white/5 text-zinc-500'
              }`}
            >
              <div className="text-left">
                <p className="text-sm font-bold capitalize">{p.replace('-', ' ')} Monitoring</p>
                <p className="text-[10px] opacity-70">
                  {p === 'high-risk' ? 'Maximum sensitivity & continuous ECG' : 'Standard clinical monitoring'}
                </p>
              </div>
              {profile === p && <CheckCircle2 size={18} className="text-teal-400" />}
            </button>
          ))}
        </div>
      </HealthCard>

      <HealthCard className="bg-teal-500/5 border-teal-500/20">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-teal-500/20 flex items-center justify-center">
            <Shield size={24} className="text-teal-400" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-white">HIPAA-Ready Architecture</h3>
            <p className="text-xs text-zinc-400">AES-256 local encryption active.</p>
          </div>
        </div>
      </HealthCard>

      <HealthCard title="Cloud Synchronization">
        <div className="space-y-6 mt-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Cloud size={18} className="text-zinc-400" />
              <div>
                <p className="text-sm font-medium text-white">Auto-Sync Data</p>
                <p className="text-[10px] text-zinc-500">Last synced: 2 minutes ago</p>
              </div>
            </div>
            <ToggleRight size={32} className="text-teal-400 cursor-pointer" />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Share2 size={18} className="text-zinc-400" />
              <div>
                <p className="text-sm font-medium text-white">Anonymized Research</p>
                <p className="text-[10px] text-zinc-500">Contribute to global health studies</p>
              </div>
            </div>
            <ToggleLeft size={32} className="text-zinc-700 cursor-pointer" />
          </div>
        </div>
      </HealthCard>

      <HealthCard title="Exports & Reports">
        <div className="space-y-3 mt-4">
          <button className="w-full flex items-center justify-between p-4 rounded-2xl bg-zinc-800/50 border border-white/5 hover:bg-zinc-800 transition-colors">
            <div className="flex items-center gap-3">
              <Download size={18} className="text-zinc-400" />
              <span className="text-sm text-white">Export Health Report (PDF)</span>
            </div>
          </button>
          
          <button className="w-full flex items-center justify-between p-4 rounded-2xl bg-zinc-800/50 border border-white/5 hover:bg-zinc-800 transition-colors">
            <div className="flex items-center gap-3">
              <Download size={18} className="text-zinc-400" />
              <span className="text-sm text-white">Raw Data Export (CSV)</span>
            </div>
          </button>
        </div>
      </HealthCard>

      <HealthCard title="User Profile">
        <div className="space-y-4 mt-2">
          <div className="flex justify-between py-2 border-b border-white/5">
            <span className="text-xs text-zinc-500">Age</span>
            <span className="text-xs text-white font-medium">28</span>
          </div>
          <div className="flex justify-between py-2 border-b border-white/5">
            <span className="text-xs text-zinc-500">Weight</span>
            <span className="text-xs text-white font-medium">74 kg</span>
          </div>
          <div className="flex justify-between py-2 border-b border-white/5">
            <span className="text-xs text-zinc-500">Activity Level</span>
            <span className="text-xs text-white font-medium">Athlete</span>
          </div>
        </div>
      </HealthCard>

      <div className="text-center px-8">
        <p className="text-[10px] text-zinc-600 leading-relaxed">
          NeuroPulse complies with GDPR and HIPAA standards for health data protection. 
          Your biometric identity is never shared with third parties without explicit consent.
        </p>
      </div>
    </div>
  );
};
