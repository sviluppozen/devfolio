
import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Award } from 'lucide-react';
import { TranslationStrings } from '../types';

interface TechArsenalProps {
  content: TranslationStrings['tech'];
}

export const TechArsenal: React.FC<TechArsenalProps> = ({ content }) => {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold">{content.endorsementsTitle}</h2>
        <button className="text-xs font-bold text-sky-500 hover:underline">{content.quizAction}</button>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {content.items.map((item, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="p-4 border border-current/10 rounded-md hover:bg-current/5 transition-colors group"
          >
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <h3 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2">
                  {item.name}
                  <CheckCircle2 size={14} className="text-sky-500" />
                </h3>
                <p className="text-xs opacity-60 leading-relaxed max-w-xl">
                  {item.desc}
                </p>
              </div>
              <div className="flex flex-col items-end">
                <span className="text-[10px] font-bold opacity-30 group-hover:opacity-100 transition-opacity">99+ {content.endorsementsSuffix}</span>
                <div className="flex -space-x-2 mt-2">
                  {[1, 2, 3].map(i => (
                    <div key={i} className="w-6 h-6 rounded-full border-2 border-white dark:border-black bg-neutral-200 dark:bg-neutral-800" />
                  ))}
                </div>
              </div>
            </div>
            
            <div className="mt-4 flex flex-wrap gap-2">
              {item.tags.map((tag, tIdx) => (
                <span key={tIdx} className="text-[10px] px-2 py-0.5 border border-current/10 rounded-full opacity-60">
                  {tag}
                </span>
              ))}
            </div>

            <div className="mt-4 pt-4 border-t border-current/5 flex items-center gap-2 text-[10px] opacity-40 italic">
              <Award size={12} />
              <span>{content.endorsedBy}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
