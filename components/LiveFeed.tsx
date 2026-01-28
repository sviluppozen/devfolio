
import React from 'react';
import { Star, GitFork, BookOpen } from 'lucide-react';
import { TranslationStrings } from '../types';

interface LiveFeedProps {
  content: TranslationStrings['projects'];
}

export const LiveFeed: React.FC<LiveFeedProps> = ({ content }) => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold">{content.title}</h2>
        <span className="text-xs opacity-40">{content.subtitle}</span>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {content.items.map((proj) => (
          <div key={proj.id} className="p-4 border border-current/10 rounded-md bg-white dark:bg-black/20 hover:border-sky-500/50 transition-colors flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <BookOpen size={14} className="opacity-40" />
                <h4 className="text-sm font-bold text-sky-500 hover:underline cursor-pointer">
                  {proj.title}
                </h4>
                <span className="text-[10px] px-2 py-0.5 border border-current/10 rounded-full opacity-40">{content.badge}</span>
              </div>
              <p className="text-[11px] opacity-60 leading-tight mb-4">
                {proj.desc}
              </p>
            </div>
            <div className="flex items-center gap-4 text-[10px] opacity-60">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: proj.color }}></div>
                <span>{proj.lang}</span>
              </div>
              <div className="flex items-center gap-1 hover:text-sky-500 cursor-pointer">
                <Star size={12} /> {proj.stars}
              </div>
              <div className="flex items-center gap-1 hover:text-sky-500 cursor-pointer">
                <GitFork size={12} /> {proj.forks}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
