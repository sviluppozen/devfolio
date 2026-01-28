
import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { TranslationStrings } from '../types';

interface SystemLoaderProps {
  content: TranslationStrings['systemLoader'];
  onComplete: () => void;
}

export const SystemLoader: React.FC<SystemLoaderProps> = ({ content, onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        return prev + 5;
      });
    }, 40);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      setTimeout(onComplete, 800);
    }
  }, [progress, onComplete]);

  return (
    <motion.div 
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[2000] bg-white dark:bg-slate-950 flex flex-col items-center justify-center"
    >
      <div className="w-48 space-y-4">
        <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest opacity-40">
          <span>{content.init}</span>
          <span>{progress}%</span>
        </div>
        <div className="h-1 w-full bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-insta-pink"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </motion.div>
  );
};
