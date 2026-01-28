
import React from 'react';
import { History, ExternalLink } from 'lucide-react';
import { TranslationStrings } from '../types';

interface BootLogProps {
  content: TranslationStrings['bootLog'];
}

export const BootLog: React.FC<BootLogProps> = ({ content }) => {
  return (
    <div className="space-y-8">
      {content.history.map((item, i) => (
        <div key={i} className="flex gap-4 group">
          <div className="flex flex-col items-center">
            <div className="w-12 h-12 bg-current/5 border border-current/10 flex items-center justify-center font-bold text-sky-500 rounded-md">
              {item.logo}
            </div>
            {i !== content.history.length - 1 && <div className="w-px flex-grow bg-current/10 mt-2"></div>}
          </div>
          <div className="pb-8 flex-grow">
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="text-base font-bold group-hover:text-sky-500 transition-colors flex items-center gap-2">
                  {item.role}
                  <ExternalLink size={12} className="opacity-0 group-hover:opacity-40" />
                </h3>
                <p className="text-sm font-medium opacity-80">{item.company}</p>
              </div>
              <span className="text-[10px] font-mono opacity-40 uppercase">{item.year}</span>
            </div>
            <p className="text-xs opacity-60 leading-relaxed font-light mt-2 max-w-2xl">
              {item.desc}
            </p>
            <div className="flex gap-3 mt-4 text-[10px] font-bold opacity-30 hover:opacity-100 transition-opacity">
              <span className="cursor-pointer hover:underline uppercase">{content.showCredentials}</span>
              <span className="cursor-pointer hover:underline uppercase">{content.viewProjectLog}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};
