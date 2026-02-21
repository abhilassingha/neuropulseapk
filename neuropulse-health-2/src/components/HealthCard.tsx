import React from 'react';
import { cn } from '../utils';
import { motion } from 'motion/react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
  subtitle?: string;
}

export const HealthCard: React.FC<CardProps> = ({ children, className, title, subtitle }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={cn(
        "bg-zinc-900/50 border border-white/5 rounded-3xl p-5 backdrop-blur-xl",
        className
      )}
    >
      {(title || subtitle) && (
        <div className="mb-4">
          {title && <h3 className="text-zinc-400 text-xs font-semibold uppercase tracking-widest">{title}</h3>}
          {subtitle && <p className="text-zinc-500 text-[10px] mt-0.5">{subtitle}</p>}
        </div>
      )}
      {children}
    </motion.div>
  );
};
