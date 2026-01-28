
import React from 'react';
import { motion } from 'framer-motion';

interface HUDSectionProps {
  title: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
}

export const HUDSection: React.FC<HUDSectionProps> = ({ title, children, icon, className = "" }) => {
  return (
    <motion.section
      className={`border border-current/10 bg-white dark:bg-black/20 p-6 rounded-md relative group ${className}`}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <div className="flex items-center gap-3 mb-6 border-b border-current/5 pb-3">
        {icon && <span className="opacity-70">{icon}</span>}
        <h2 className="text-[10px] font-bold tracking-[0.2em] uppercase opacity-40 font-mono">
          {title}
        </h2>
        <div className="flex-grow"></div>
        <div className="flex gap-1">
          <div className="w-1 h-1 bg-current opacity-10"></div>
          <div className="w-1 h-1 bg-current opacity-20"></div>
          <div className="w-1 h-1 bg-current opacity-30"></div>
        </div>
      </div>

      <div>
        {children}
      </div>
    </motion.section>
  );
};
