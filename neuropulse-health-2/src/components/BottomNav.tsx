import React from 'react';
import { 
  Activity, 
  Brain, 
  Wind, 
  Zap, 
  LayoutDashboard,
  Heart,
  FileText,
  Users
} from 'lucide-react';
import { Screen } from '../types';
import { cn } from '../utils';

interface NavProps {
  activeScreen: Screen;
  onScreenChange: (screen: Screen) => void;
}

export const BottomNav: React.FC<NavProps> = ({ activeScreen, onScreenChange }) => {
  const navItems = [
    { id: 'overview', icon: LayoutDashboard, label: 'Overview' },
    { id: 'ecg', icon: Heart, label: 'Live ECG' },
    { id: 'records', icon: FileText, label: 'Records' },
    { id: 'integrated', icon: Activity, label: 'Integrated' },
    { id: 'doctor', icon: Users, label: 'Doctor' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-black/80 backdrop-blur-2xl border-t border-white/5 px-4 pb-8 pt-3 z-50">
      <div className="max-w-md mx-auto flex justify-between items-center">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onScreenChange(item.id as Screen)}
            className={cn(
              "flex flex-col items-center gap-1 transition-all duration-300",
              activeScreen === item.id ? "text-teal-400 scale-110" : "text-zinc-500 hover:text-zinc-300"
            )}
          >
            <item.icon size={20} strokeWidth={activeScreen === item.id ? 2.5 : 2} />
            <span className="text-[10px] font-medium">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};
