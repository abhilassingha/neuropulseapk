/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Screen } from './types';
import { BottomNav } from './components/BottomNav';
import { HealthOverview } from './pages/HealthOverview';
import { LiveECG } from './pages/LiveECG';
import { ECGRecords } from './pages/ECGRecords';
import { IntegratedAnalysis } from './pages/IntegratedAnalysis';
import { DoctorConnect } from './pages/DoctorConnect';
import { PhysiologicalLoad } from './pages/PhysiologicalLoad';
import { DataPrivacy } from './pages/DataPrivacy';
import { Bell, Settings, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [activeScreen, setActiveScreen] = useState<Screen>('overview');

  const renderScreen = () => {
    switch (activeScreen) {
      case 'overview': return <HealthOverview />;
      case 'ecg': return <LiveECG />;
      case 'records': return <ECGRecords />;
      case 'integrated': return <IntegratedAnalysis />;
      case 'doctor': return <DoctorConnect />;
      case 'load': return <PhysiologicalLoad />;
      case 'settings': return <DataPrivacy />;
      default: return <HealthOverview />;
    }
  };

  return (
    <div className="min-h-screen bg-black text-zinc-100 font-sans selection:bg-teal-500/30">
      {/* Top Bar */}
      <div className="fixed top-0 left-0 right-0 h-16 bg-black/50 backdrop-blur-xl z-50 flex items-center justify-between px-6 border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-400">Live Stream</span>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setActiveScreen('load')}
            className={`transition-colors ${activeScreen === 'load' ? 'text-teal-400' : 'text-zinc-400 hover:text-white'}`}
          >
            <Zap size={20} />
          </button>
          <button className="text-zinc-400 hover:text-white transition-colors">
            <Bell size={20} />
          </button>
          <button 
            onClick={() => setActiveScreen('settings')}
            className={`transition-colors ${activeScreen === 'settings' ? 'text-teal-400' : 'text-zinc-400 hover:text-white'}`}
          >
            <Settings size={20} />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-md mx-auto pt-24 px-4 min-h-screen">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeScreen}
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -10 }}
            transition={{ duration: 0.2 }}
          >
            {renderScreen()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Navigation */}
      <BottomNav 
        activeScreen={activeScreen} 
        onScreenChange={setActiveScreen} 
      />
    </div>
  );
}
