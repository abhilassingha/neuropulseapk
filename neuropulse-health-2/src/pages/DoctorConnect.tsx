import React from 'react';
import { HealthCard } from '../components/HealthCard';
import { Mail, Shield, Link as LinkIcon, FileText, ToggleRight, ToggleLeft, AlertCircle } from 'lucide-react';

export const DoctorConnect: React.FC = () => {
  return (
    <div className="space-y-6 pb-24">
      <header className="px-2">
        <h1 className="text-2xl font-bold text-white tracking-tight">Doctor Connect</h1>
        <p className="text-zinc-500 text-sm">Secure Physician Integration</p>
      </header>

      <HealthCard title="Primary Physician">
        <div className="mt-4 space-y-4">
          <div className="p-4 rounded-2xl bg-zinc-950 border border-white/5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-teal-400 font-bold">
                DR
              </div>
              <div>
                <p className="text-sm font-bold text-white">Dr. Sarah Jenkins</p>
                <p className="text-[10px] text-zinc-500">Cardiology Specialist</p>
              </div>
            </div>
            <button className="text-[10px] font-bold text-teal-400 uppercase tracking-widest">Edit</button>
          </div>
          
          <div className="relative">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500" size={16} />
            <input 
              type="email" 
              placeholder="Add secondary physician email"
              className="w-full bg-zinc-950 border border-white/5 rounded-2xl py-3 pl-12 pr-4 text-sm text-white focus:outline-none focus:border-teal-500/50 transition-colors"
            />
          </div>
          <div className="flex gap-3">
            <button className="flex-1 bg-zinc-900 border border-white/5 text-white py-3 rounded-2xl text-xs font-bold hover:bg-zinc-800 transition-colors">
              Send Latest ECG
            </button>
            <button className="flex-1 bg-teal-500 text-black py-3 rounded-2xl text-xs font-bold shadow-lg shadow-teal-500/20">
              Update Physician
            </button>
          </div>
        </div>
      </HealthCard>

      <HealthCard title="Sharing & Reports">
        <div className="space-y-6 mt-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <FileText size={18} className="text-zinc-400" />
              <div>
                <p className="text-sm font-medium text-white">Weekly Auto Summary</p>
                <p className="text-[10px] text-zinc-500">Encrypted transmission to physician</p>
              </div>
            </div>
            <ToggleRight size={32} className="text-teal-400" />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <LinkIcon size={18} className="text-zinc-400" />
              <div>
                <p className="text-sm font-medium text-white">Secure Access Link</p>
                <p className="text-[10px] text-zinc-500">Allow doctor to view live trends</p>
              </div>
            </div>
            <ToggleLeft size={32} className="text-zinc-700" />
          </div>
        </div>
      </HealthCard>

      <button className="w-full flex items-center justify-center gap-2 p-4 rounded-2xl bg-zinc-900 border border-white/5 text-sm font-bold text-white hover:bg-zinc-800 transition-colors">
        <Shield size={18} className="text-teal-400" />
        Generate Encrypted ECG Report
      </button>

      <div className="p-4 rounded-3xl bg-amber-500/5 border border-amber-500/10 flex gap-4">
        <AlertCircle size={20} className="text-amber-500 shrink-0" />
        <p className="text-[10px] text-zinc-500 leading-relaxed italic">
          “This device provides monitoring support. Clinical decisions should be made by licensed medical professionals.”
        </p>
      </div>
    </div>
  );
};
