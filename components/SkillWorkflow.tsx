
import React from 'react';
import { motion } from 'framer-motion';
import { WorkflowStep } from '../types';

interface SkillWorkflowProps {
  steps: WorkflowStep[];
  title: string;
}

export const SkillWorkflow: React.FC<SkillWorkflowProps> = ({ steps, title }) => {
  return (
    <div className="space-y-6">
      <h3 className="text-[10px] font-mono font-bold uppercase tracking-[0.3em] opacity-40">{title}</h3>
      <div className="relative">
        <div className="absolute left-6 top-0 bottom-0 w-px bg-insta-pink/20"></div>
        <div className="space-y-12">
          {steps.map((step, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="flex items-start gap-8 relative z-10"
            >
              <div className="w-12 h-12 rounded-full bg-insta-gradient flex items-center justify-center text-xs font-black shadow-[0_0_20px_rgba(225,48,108,0.4)] text-white">
                0{i + 1}
              </div>
              <div className="flex-grow pt-2">
                <h4 className="text-sm font-black uppercase tracking-widest mb-1">{step.label}</h4>
                <p className="text-xs opacity-50 font-medium leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
