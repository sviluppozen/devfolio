
import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TranslationStrings } from '../types';

interface Log {
  id: string;
  time: string;
  module: string;
  msg: string;
  type: 'info' | 'warn' | 'success' | 'danger';
}

interface InteractiveTerminalProps {
  content: TranslationStrings['terminal'];
}

export const InteractiveTerminal: React.FC<InteractiveTerminalProps> = ({ content }) => {
  const [logs, setLogs] = useState<Log[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const addLog = () => {
      const now = new Date();
      const time = now.toTimeString().split(' ')[0];
      const type = Math.random() > 0.9 ? 'danger' : Math.random() > 0.8 ? 'warn' : Math.random() > 0.6 ? 'success' : 'info';
      
      const newLog: Log = {
        id: Math.random().toString(36).substr(2, 9),
        time,
        module: content.modules[Math.floor(Math.random() * content.modules.length)],
        msg: content.messages[Math.floor(Math.random() * content.messages.length)],
        type
      };
      
      setLogs(prev => [...prev.slice(-12), newLog]);
    };

    const timer = setInterval(addLog, 1500 + Math.random() * 2000);
    return () => clearInterval(timer);
  }, [content]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [logs]);

  const getColor = (type: Log['type']) => {
    switch(type) {
      case 'danger': return 'text-red-500';
      case 'warn': return 'text-amber-500';
      case 'success': return 'text-emerald-500';
      default: return 'text-insta-pink';
    }
  };

  return (
    <div className="crt-screen bg-black/90 rounded-[2rem] border border-neutral-800 p-6 shadow-[0_0_50px_rgba(0,0,0,0.5)] h-[300px] flex flex-col">
      <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-2">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
          <div className="w-3 h-3 rounded-full bg-amber-500/20 border border-amber-500/50"></div>
          <div className="w-3 h-3 rounded-full bg-emerald-500/20 border border-emerald-500/50"></div>
        </div>
        <div className="text-[10px] font-mono opacity-40 font-bold uppercase tracking-widest animate-pulse">
          {content.version}
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex-grow overflow-y-auto space-y-1 font-mono text-[11px] scroll-smooth"
      >
        <AnimatePresence initial={false}>
          {logs.map((log) => (
            <motion.div
              key={log.id}
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex gap-3 items-start"
            >
              <span className="opacity-30 whitespace-nowrap">[{log.time}]</span>
              <span className={`font-bold uppercase ${getColor(log.type)} w-20`}>{log.module}</span>
              <span className="text-neutral-400">{log.msg}</span>
            </motion.div>
          ))}
        </AnimatePresence>
        <motion.div 
          animate={{ opacity: [1, 0] }}
          transition={{ repeat: Infinity, duration: 0.8 }}
          className="w-1.5 h-3.5 bg-insta-pink inline-block align-middle ml-1"
        ></motion.div>
      </div>
    </div>
  );
};
