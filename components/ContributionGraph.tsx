
import React from 'react';
import { motion } from 'framer-motion';
import { TranslationStrings } from '../types';

interface ContributionGraphProps {
  content: TranslationStrings['activity'];
}

export const ContributionGraph: React.FC<ContributionGraphProps> = ({ content }) => {
  const weeks = 52;
  const days = 7;
  
  return (
    <div className="border border-current/10 p-4 bg-white dark:bg-black/20 rounded-md overflow-x-auto">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-[10px] font-bold uppercase tracking-widest opacity-60">{content.title}</h3>
        <span className="text-[10px] opacity-40">{content.subtitle}</span>
      </div>
      <div className="flex gap-[3px]">
        {Array.from({ length: weeks }).map((_, w) => (
          <div key={w} className="flex flex-col gap-[3px]">
            {Array.from({ length: days }).map((_, d) => {
              const level = Math.floor(Math.random() * 5);
              const opacities = [0.05, 0.2, 0.4, 0.7, 1];
              return (
                <motion.div
                  key={d}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: (w * 7 + d) * 0.001 }}
                  className="contribution-box bg-sky-500"
                  style={{ opacity: opacities[level] }}
                />
              );
            })}
          </div>
        ))}
      </div>
      <div className="flex justify-end items-center gap-2 mt-2 text-[8px] opacity-40 uppercase font-mono">
        <span>{content.less}</span>
        <div className="flex gap-[2px]">
          {[0.1, 0.3, 0.6, 0.8, 1].map(o => (
            <div key={o} className="contribution-box bg-sky-500" style={{ opacity: o }} />
          ))}
        </div>
        <span>{content.more}</span>
      </div>
    </div>
  );
};
